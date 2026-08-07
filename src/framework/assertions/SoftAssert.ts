export class SoftAssert {
    private readonly failures: string[] = [];

    public assert(condition: boolean, message: string): void {
        if (!condition) {
            this.failures.push(message);
        }
    }

    public assertEquals(actual: unknown, expected: unknown, message: string): void {
        if (actual !== expected) {
            this.failures.push(`${message} (expected: ${expected}, actual: ${actual})`);
        }
    }

    public assertContains(actual: string, expected: string, message: string): void {
        if (!actual.includes(expected)) {
            this.failures.push(`${message} (expected to contain: ${expected}, actual: ${actual})`);
        }
    }

    public getFailures(): string[] {
        return [...this.failures];
    }

    public hasFailures(): boolean {
        return this.failures.length > 0;
    }

    public throwIfAny(): void {
        if (this.hasFailures()) {
            throw new Error(this.failures.join('\n'));
        }
    }
}
