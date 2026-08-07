import { VerificationManager } from '../src/framework/assertions/VerificationManager';
import { LoggerManager } from '../src/framework/logging/LoggerManager';
import { AttachmentManager } from '../src/framework/reporting/AttachmentManager';

export class Assertion {
    private static reportFailure(message: string): void {
        LoggerManager.error(message, 'Assertion');
        AttachmentManager.attachText('assertion_failure', message);
    }

    private static handle<T>(operation: () => T, message: string): T {
        try {
            return operation();
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : String(error);
            Assertion.reportFailure(`${message}: ${errorMessage}`);
            throw error;
        }
    }

    public static verifyEquals(actual: unknown, expected: unknown, message?: string): void {
        Assertion.handle(() => VerificationManager.hard().assertEquals(actual, expected, message ?? `Expected [${actual}] to equal [${expected}]`), 'verifyEquals');
    }

    public static verifyContains(actual: string, expected: string, message?: string): void {
        Assertion.handle(() => VerificationManager.hard().assertContains(actual, expected, message ?? `Expected [${actual}] to contain [${expected}]`), 'verifyContains');
    }

    public static verifyVisible(actual: boolean, message?: string): void {
        Assertion.handle(() => VerificationManager.hard().assertTrue(actual, message ?? 'Expected element to be visible'), 'verifyVisible');
    }

    public static verifyHidden(actual: boolean, message?: string): void {
        Assertion.handle(() => VerificationManager.hard().assertFalse(actual, message ?? 'Expected element to be hidden'), 'verifyHidden');
    }

    public static verifyTrue(value: boolean, message?: string): void {
        Assertion.handle(() => VerificationManager.hard().assertTrue(value, message ?? 'Expected value to be true'), 'verifyTrue');
    }

    public static verifyFalse(value: boolean, message?: string): void {
        Assertion.handle(() => VerificationManager.hard().assertFalse(value, message ?? 'Expected value to be false'), 'verifyFalse');
    }

    public static softAssert(collection: Error[], fn: () => void): void {
        try {
            fn();
        } catch (error) {
            if (error instanceof Error) {
                collection.push(error);
            } else {
                collection.push(new Error('Soft assert failed with non-error value'));
            }
        }
    }

    public static hardAssert(collection: Error[]): void {
        if (collection.length > 0) {
            const combined = collection.map((error) => error.message).join('; ');
            throw new Error(`Hard assert failures: ${combined}`);
        }
    }
}
