import Ajv, { type Options } from 'ajv';

export class SchemaValidator {
    private readonly ajv: InstanceType<typeof Ajv>;

    constructor() {
        const options: Options = { allErrors: true };
        this.ajv = new Ajv(options);
    }

    public validate(schema: Record<string, unknown>, data: unknown): boolean {
        const validate = this.ajv.compile(schema);
        const result = validate(data);
        return typeof result === 'boolean' ? result : false;
    }

    public validateOrThrow(schema: Record<string, unknown>, data: unknown): void {
        if (!this.validate(schema, data)) {
            throw new Error('Schema validation failed');
        }
    }
}
