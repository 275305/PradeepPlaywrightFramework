import http from 'node:http';
import path from 'node:path';
import { After, AfterAll, Before, setDefaultTimeout } from '@cucumber/cucumber';
import { ApiFixture } from '../../../fixtures/apiFixture';
import { ApiWorld } from '../../../support/apiWorld';
import { LoggerManager } from '../../../src/framework/logging/LoggerManager';
import { ExecutionLogger } from '../../../src/framework/logging/ExecutionLogger';
import { ExecutionReporter } from '../../../src/framework/reporting/ExecutionReporter';
import { AttachmentManager } from '../../../src/framework/reporting/AttachmentManager';
import { ReportManager } from '../../../src/framework/reporting/ReportManager';
import { FileUtils } from '../../../UtilityLibrary/fileUtils';

type StoredUser = { id: string; name: string; email: string; role: string };

let reportManager: ReportManager;
let apiFixture: ApiFixture;
let server: http.Server | undefined;
let users: StoredUser[] = [];
let apiExecutionStartedAt = Date.now();
let passedScenarios = 0;
let failedScenarios = 0;
let skippedScenarios = 0;

const apiPort = 3001;
const apiBaseUrl = `http://localhost:${apiPort}`;

const jsonResponse = (res: http.ServerResponse, status: number, body: unknown): void => {
    res.writeHead(status, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(body));
};

const parseBody = async (req: http.IncomingMessage): Promise<Record<string, unknown>> => {
    const chunks: Buffer[] = [];
    for await (const chunk of req) {
        chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
    }
    const raw = Buffer.concat(chunks).toString('utf8');
    return raw ? JSON.parse(raw) as Record<string, unknown> : {};
};

const getStringValue = (value: unknown, fallback = ''): string => {
    if (typeof value === 'string') {
        return value.trim();
    }

    return fallback;
};

const buildUser = (body: Record<string, unknown>, fallback: StoredUser): StoredUser => ({
    id: fallback.id,
    name: getStringValue(body.name, fallback.name),
    email: getStringValue(body.email, fallback.email),
    role: getStringValue(body.role, fallback.role) || fallback.role
});

const handleStaticRoutes = (url: string, method: string, authHeader: string, res: http.ServerResponse): boolean => {
    if (url === '/health' && method === 'GET') {
        jsonResponse(res, 200, { status: 'ok', service: 'enterprise-api', uptime: 'healthy' });
        return true;
    }

    if (url === '/secure/profile' && method === 'GET') {
        if (!authHeader.startsWith('Bearer ')) {
            jsonResponse(res, 401, { error: 'unauthorized', message: 'Bearer token required', status: 401 });
            return true;
        }

        jsonResponse(res, 200, { id: 'profile-1', name: 'Secure Profile', email: 'profile@example.com', role: 'admin' });
        return true;
    }

    if (url === '/forbidden' && method === 'GET') {
        jsonResponse(res, 403, { error: 'forbidden', message: 'Access denied', status: 403 });
        return true;
    }

    if (url === '/rate-limit' && method === 'GET') {
        jsonResponse(res, 429, { error: 'rate_limit', message: 'Too many requests', status: 429 });
        return true;
    }

    return false;
};

const handleUsersCollection = async (req: http.IncomingMessage, res: http.ServerResponse, method: string, url: string): Promise<boolean> => {
    if (url !== '/users') {
        return false;
    }

    if (method === 'GET') {
        jsonResponse(res, 200, users);
        return true;
    }

    if (method === 'POST') {
        const body = await parseBody(req);
        const name = getStringValue(body.name);
        const email = getStringValue(body.email);
        const role = getStringValue(body.role, 'user') || 'user';

        if (!name || !email) {
            jsonResponse(res, 400, { error: 'validation_error', message: 'name and email are required', status: 400 });
            return true;
        }

        if (users.some((user) => user.email === email)) {
            jsonResponse(res, 409, { error: 'conflict', message: 'Email already exists', status: 409 });
            return true;
        }

        const created: StoredUser = { id: String(Date.now()), name, email, role };
        users = [created, ...users];
        jsonResponse(res, 201, created);
        return true;
    }

    return false;
};

const handleUsersItem = async (req: http.IncomingMessage, res: http.ServerResponse, method: string, url: string): Promise<boolean> => {
    if (!url.startsWith('/users/')) {
        return false;
    }

    const id = url.split('/')[2];

    if (method === 'GET') {
        const user = users.find((entry) => entry.id === id);
        if (!user) {
            jsonResponse(res, 404, { error: 'not_found', message: `User ${id} not found`, status: 404 });
            return true;
        }

        jsonResponse(res, 200, user);
        return true;
    }

    if (method === 'PUT' || method === 'PATCH') {
        const body = await parseBody(req);
        const userIndex = users.findIndex((entry) => entry.id === id);
        if (userIndex < 0) {
            jsonResponse(res, 404, { error: 'not_found', message: `User ${id} not found`, status: 404 });
            return true;
        }

        const updated = buildUser(body, users[userIndex]);
        users[userIndex] = updated;
        jsonResponse(res, 200, updated);
        return true;
    }

    if (method === 'DELETE') {
        users = users.filter((entry) => entry.id !== id);
        res.writeHead(204);
        res.end();
        return true;
    }

    return false;
};

const routeRequest = async (req: http.IncomingMessage, res: http.ServerResponse): Promise<void> => {
    const url = req.url || '/';
    const method = (req.method || 'GET').toUpperCase();
    const authHeader = req.headers.authorization || '';

    if (handleStaticRoutes(url, method, authHeader, res)) {
        return;
    }

    if (await handleUsersCollection(req, res, method, url)) {
        return;
    }

    if (await handleUsersItem(req, res, method, url)) {
        return;
    }

    jsonResponse(res, 404, { error: 'not_found', message: `Route ${method} ${url} not found`, status: 404 });
};

const startApiServer = async (): Promise<void> => {
    if (server) {
        return;
    }

    server = http.createServer((req, res) => {
        void routeRequest(req, res);
    });

    await new Promise<void>((resolve, reject) => {
        server!.once('error', (error: NodeJS.ErrnoException) => {
            if (error.code === 'EADDRINUSE') {
                LoggerManager.info('Reusing existing API mock server', 'ApiHooks');
                resolve();
                return;
            }

            reject(error);
        });

        server!.listen(apiPort, () => {
            LoggerManager.info(`Started API mock server at ${apiBaseUrl}`, 'ApiHooks');
            resolve();
        });
    });
};

const ensureApiDirectories = (): void => {
    const directories = ['reports', 'execution-summary', 'logs', 'test/API/testdata', 'test/API/schema', 'test/API/payloads'];
    for (const directory of directories) {
        FileUtils.ensureDirectory(path.resolve(process.cwd(), directory));
    }
};

setDefaultTimeout(120000);

Before(async function (this: ApiWorld) {
    ensureApiDirectories();
    reportManager = reportManager || new ReportManager();
    apiExecutionStartedAt = Date.now();
    await startApiServer();
    users = [
        { id: '101', name: 'Alice Johnson', email: 'alice@example.com', role: 'admin' },
        { id: '102', name: 'Bob Smith', email: 'bob@example.com', role: 'user' }
    ];
    apiFixture = new ApiFixture(apiBaseUrl);
    this.apiFixture = apiFixture;
    LoggerManager.start('API scenario started', 'ApiHooks');
    AttachmentManager.attachJson('api_environment', {
        baseUrl: apiBaseUrl,
        environment: process.env.ENV || 'local'
    });
});

After(async function (this: ApiWorld) {
    const status = this.result?.status?.toUpperCase() || 'UNKNOWN';
    if (status === 'PASSED') {
        passedScenarios += 1;
    } else if (status === 'FAILED') {
        failedScenarios += 1;
    } else {
        skippedScenarios += 1;
    }

    reportManager.updateScenarioCounts(passedScenarios, failedScenarios, skippedScenarios);
    reportManager.updateExecutionDetails({
        scenarioCount: passedScenarios + failedScenarios + skippedScenarios,
        featureCount: 1,
        durationMs: Date.now() - apiExecutionStartedAt
    });
    LoggerManager.end(`API scenario finished: ${this.pickle?.name ?? 'unknown'}`, 'ApiHooks');
});

AfterAll(async () => {
    ExecutionReporter.generateFromReportManager(reportManager, 'execution-summary', 'reports');
    if (server) {
        server.close();
    }
    ExecutionLogger.logExecutionEnd('API execution');
});
