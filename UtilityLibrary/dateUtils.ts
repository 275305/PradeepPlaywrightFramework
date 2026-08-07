export class DateUtils {
    public static format(date: Date, formatString = 'yyyy-MM-dd HH:mm:ss'): string {
        const pad = (value: number): string => value.toString().padStart(2, '0');
        const replacements: Record<string, string> = {
            yyyy: date.getFullYear().toString(),
            MM: pad(date.getMonth() + 1),
            dd: pad(date.getDate()),
            HH: pad(date.getHours()),
            mm: pad(date.getMinutes()),
            ss: pad(date.getSeconds())
        };

        return formatString.replace(/yyyy|MM|dd|HH|mm|ss/g, (match) => replacements[match] ?? match);
    }

    public static addDays(date: Date, days: number): Date {
        const copy = new Date(date.getTime());
        copy.setDate(copy.getDate() + days);
        return copy;
    }

    public static now(): string {
        return new Date().toISOString();
    }
}
