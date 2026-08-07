export class RandomData {
    public static uuid(): string {
        return crypto.randomUUID();
    }

    public static randomString(length = 8): string {
        const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        return Array.from({ length }, () => characters[Math.floor(Math.random() * characters.length)]).join('');
    }

    public static randomNumber(min = 1, max = 1000): number {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }
}
