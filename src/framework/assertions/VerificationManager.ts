import { SoftAssert } from './SoftAssert';
import { HardAssert } from './HardAssert';

export class VerificationManager {
    public static soft(): SoftAssert {
        return new SoftAssert();
    }

    public static hard(): typeof HardAssert {
        return HardAssert;
    }
}
