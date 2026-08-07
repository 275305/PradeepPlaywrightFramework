import { faker } from '@faker-js/faker';

export class RandomUtils {
    public static uuid(): string {
        return faker.string.uuid();
    }

    public static firstName(): string {
        return faker.person.firstName();
    }

    public static lastName(): string {
        return faker.person.lastName();
    }

    public static fullName(): string {
        return `${faker.person.firstName()} ${faker.person.lastName()}`;
    }

    public static email(): string {
        return faker.internet.email();
    }

    public static phoneNumber(): string {
        return faker.phone.number();
    }

    public static address(): string {
        return faker.location.streetAddress();
    }

    public static company(): string {
        return faker.company.name();
    }

    public static randomText(words = 3): string {
        return faker.lorem.words(words);
    }

    public static randomNumber(min = 1, max = 1000): number {
        return faker.number.int({ min, max });
    }
}
