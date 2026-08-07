export class CollectionUtils {
    public static isEmpty<T>(collection: T[] | null | undefined): boolean {
        return !collection || collection.length === 0;
    }

    public static map<T, U>(collection: T[] | undefined, callback: (item: T, index: number) => U): U[] {
        return (collection || []).map(callback);
    }

    public static filter<T>(collection: T[] | undefined, callback: (item: T, index: number) => boolean): T[] {
        return (collection || []).filter(callback);
    }

    public static first<T>(collection: T[] | undefined): T | undefined {
        return collection && collection.length > 0 ? collection[0] : undefined;
    }

    public static last<T>(collection: T[] | undefined): T | undefined {
        return collection && collection.length > 0 ? collection[collection.length - 1] : undefined;
    }

    public static contains<T>(collection: T[] | undefined, predicate: (item: T) => boolean): boolean {
        return (collection || []).some(predicate);
    }
}
