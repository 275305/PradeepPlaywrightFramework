export class LogFormatter {
    public static format(message: string): string {
        return `[${new Date().toISOString()}] ${message}`;
    }
}
