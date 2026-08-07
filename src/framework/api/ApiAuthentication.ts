export class ApiAuthentication {
    public static bearer(token: string): { type: 'bearer'; token: string } {
        return { type: 'bearer', token };
    }

    public static oauth(token: string): { type: 'oauth'; token: string } {
        return { type: 'oauth', token };
    }

    public static basic(username: string, password: string): { type: 'basic'; username: string; password: string } {
        return { type: 'basic', username, password };
    }

    public static apiKey(key: string, value: string): { type: 'apikey'; key: string; value: string } {
        return { type: 'apikey', key, value };
    }

    public static jwt(token: string): { type: 'jwt'; token: string } {
        return { type: 'jwt', token };
    }
}
