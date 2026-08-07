import assert from 'assert';

export class ValidationUtils {
    public static assertEquals(actual: unknown, expected: unknown, message?: string): void {
        assert.strictEqual(actual, expected, message);
    }

    public static assertNotEquals(actual: unknown, expected: unknown, message?: string): void {
        assert.notStrictEqual(actual, expected, message);
    }

    public static assertContains(actual: string, expected: string, message?: string): void {
        assert.ok(actual.includes(expected), message ?? `Expected [${actual}] to contain [${expected}]`);
    }

    public static assertVisible(actual: boolean, message?: string): void {
        assert.ok(actual, message ?? 'Expected element to be visible');
    }

    public static assertEnabled(actual: boolean, message?: string): void {
        assert.ok(actual, message ?? 'Expected element to be enabled');
    }

    public static assertUrl(actual: string, expected: string | RegExp, message?: string): void {
        if (expected instanceof RegExp) {
            assert.ok(expected.test(actual), message ?? `Expected URL [${actual}] to match [${expected}]`);
        } else {
            assert.strictEqual(actual, expected, message);
        }
    }

    public static assertTitle(actual: string, expected: string, message?: string): void {
        assert.strictEqual(actual, expected, message);
    }
}
