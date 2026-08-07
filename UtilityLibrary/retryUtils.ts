export class RetryUtils {
    public static async retry<T>(callback: () => Promise<T>, retries = 3, delayMs = 250): Promise<T> {
        let lastError: unknown;
        for (let attempt = 1; attempt <= retries; attempt++) {
            try {
                return await callback();
            } catch (error) {
                lastError = error;
                if (attempt === retries) {
                    throw error;
                }
                await RetryUtils.wait(delayMs * attempt);
            }
        }
        throw lastError;
    }

    private static wait(ms: number): Promise<void> {
        return new Promise((resolve) => setTimeout(resolve, ms));
    }
}
