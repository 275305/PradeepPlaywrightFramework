import { DateUtils } from './dateUtils';

export class TimeUtils {
    public static nowEpoch(): number {
        return Date.now();
    }

    public static timestamp(formatString = 'yyyyMMddHHmmss'): string {
        return DateUtils.format(new Date(), formatString);
    }

    public static secondsToMilliseconds(seconds: number): number {
        return seconds * 1000;
    }

    public static minutesToMilliseconds(minutes: number): number {
        return minutes * 60 * 1000;
    }
}
