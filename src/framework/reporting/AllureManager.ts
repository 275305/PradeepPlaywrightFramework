import { allure } from 'allure-playwright';

export class AllureManager {
    private static safeInvoke(fn: () => void | Promise<unknown>): void {
        void Promise.resolve()
            .then(fn)
            .catch(() => {
                // No-op when allure runtime is unavailable (for example in non-Playwright test contexts).
            });
    }

    public static feature(name: string): void {
        this.safeInvoke(() => allure.feature(name));
    }

    public static story(name: string): void {
        this.safeInvoke(() => allure.story(name));
    }

    public static epic(name: string): void {
        this.safeInvoke(() => allure.epic(name));
    }

    public static severity(level: string): void {
        this.safeInvoke(() => allure.severity(level));
    }

    public static owner(name: string): void {
        this.safeInvoke(() => allure.owner(name));
    }

    public static issue(id: string): void {
        this.safeInvoke(() => {
            void allure.issue(id, '');
        });
    }

    public static tms(id: string): void {
        this.safeInvoke(() => {
            void allure.tms(id, '');
        });
    }

    public static description(value: string): void {
        this.safeInvoke(() => allure.description(value));
    }

    public static tag(name: string): void {
        this.safeInvoke(() => allure.tag(name));
    }

    public static link(name: string, url: string): void {
        this.safeInvoke(() => allure.link(url, name));
    }

    public static attachment(name: string, content: string | Buffer, type: string): void {
        this.safeInvoke(() => allure.attachment(name, content, type));
    }

    public static async step(name: string, body: () => Promise<void> | void): Promise<void> {
        try {
            await allure.step(name, async () => {
                await Promise.resolve(body());
            });
        } catch {
            await Promise.resolve(body());
        }
    }
}
