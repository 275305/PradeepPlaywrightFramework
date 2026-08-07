export class FrameworkException extends Error {
    constructor(message: string) {
        super(message);
        this.name = 'FrameworkException';
    }
}

export class PageException extends Error {
    constructor(message: string) {
        super(message);
        this.name = 'PageException';
    }
}

export class ActionException extends Error {
    constructor(message: string) {
        super(message);
        this.name = 'ActionException';
    }
}

export class ConfigException extends Error {
    constructor(message: string) {
        super(message);
        this.name = 'ConfigException';
    }
}

export class ValidationException extends Error {
    constructor(message: string) {
        super(message);
        this.name = 'ValidationException';
    }
}
