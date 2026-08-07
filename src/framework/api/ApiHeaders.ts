export class ApiHeaders {
    public static json(): Record<string, string> {
        return {
            Accept: 'application/json',
            'Content-Type': 'application/json'
        };
    }

    public static text(): Record<string, string> {
        return {
            Accept: 'text/plain'
        };
    }
}
