export class StringUtils {
    public static isNullOrEmpty(value?: string): boolean {
        return value === undefined || value === null || value.trim().length === 0;
    }

    public static format(message: string, ...args: Array<string | number>): string {
        return args.reduce<string>((result, arg, index) => {
            return result.replace(new RegExp(`{${index}}`, 'g'), String(arg));
        }, message);
    }
}
