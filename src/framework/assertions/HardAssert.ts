import assert from 'node:assert';
import { ValidationUtils } from '../../../UtilityLibrary/validationUtils';

export class HardAssert {
    public static assert(condition: boolean, message: string): void {
        assert.ok(condition, message);
    }

    public static assertEquals(actual: unknown, expected: unknown, message?: string): void {
        ValidationUtils.assertEquals(actual, expected, message);
    }

    public static assertNotEquals(actual: unknown, expected: unknown, message?: string): void {
        ValidationUtils.assertNotEquals(actual, expected, message);
    }

    public static assertContains(actual: string, expected: string, message?: string): void {
        ValidationUtils.assertContains(actual, expected, message);
    }

    public static assertNotContains(actual: string, expected: string, message?: string): void {
        assert.ok(!actual.includes(expected), message ?? `Expected [${actual}] not to contain [${expected}]`);
    }

    public static assertTrue(value: boolean, message?: string): void {
        assert.strictEqual(value, true, message ?? 'Expected value to be true');
    }

    public static assertFalse(value: boolean, message?: string): void {
        assert.strictEqual(value, false, message ?? 'Expected value to be false');
    }

    public static assertNull(value: unknown, message?: string): void {
        assert.strictEqual(value, null, message ?? 'Expected value to be null');
    }

    public static assertNotNull(value: unknown, message?: string): void {
        assert.notStrictEqual(value, null, message ?? 'Expected value to be not null');
    }

    public static assertEmpty(value: string | unknown[], message?: string): void {
        assert.strictEqual(Array.isArray(value) ? value.length : value?.toString().length, 0, message);
    }

    public static assertNotEmpty(value: string | unknown[], message?: string): void {
        assert.ok((Array.isArray(value) ? value.length : value?.toString().length ?? 0) > 0, message ?? 'Expected value to be non-empty');
    }

    public static assertGreaterThan(actual: number, expected: number, message?: string): void {
        assert.ok(actual > expected, message ?? `Expected [${actual}] to be greater than [${expected}]`);
    }

    public static assertLessThan(actual: number, expected: number, message?: string): void {
        assert.ok(actual < expected, message ?? `Expected [${actual}] to be less than [${expected}]`);
    }

    public static assertBetween(actual: number, min: number, max: number, message?: string): void {
        assert.ok(actual >= min && actual <= max, message ?? `Expected [${actual}] to be between [${min}] and [${max}]`);
    }

    public static assertMatchesRegex(actual: string, regex: RegExp, message?: string): void {
        assert.ok(regex.test(actual), message ?? `Expected [${actual}] to match regular expression [${regex}]`);
    }

    public static assertStartsWith(actual: string, expected: string, message?: string): void {
        assert.ok(actual.startsWith(expected), message ?? `Expected [${actual}] to start with [${expected}]`);
    }

    public static assertEndsWith(actual: string, expected: string, message?: string): void {
        assert.ok(actual.endsWith(expected), message ?? `Expected [${actual}] to end with [${expected}]`);
    }

    public static assertJsonEquals(actual: unknown, expected: unknown, message?: string): void {
        assert.strictEqual(JSON.stringify(actual), JSON.stringify(expected), message ?? 'Expected JSON payloads to be equal');
    }

    public static assertCollectionContains<T>(collection: T[], expected: T, message?: string): void {
        assert.ok(collection.includes(expected), message ?? `Expected collection to contain [${expected}]`);
    }

    public static assertCollectionSize<T>(collection: T[], expected: number, message?: string): void {
        assert.strictEqual(collection.length, expected, message ?? `Expected collection size to be [${expected}]`);
    }
}
