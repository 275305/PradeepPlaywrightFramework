import { World as CucumberWorld } from '@cucumber/cucumber';
import { ApiFixture } from '../fixtures/apiFixture';

export interface ApiWorld extends CucumberWorld {
    apiFixture?: ApiFixture;
    pickle?: { name?: string; tags?: Array<{ name: string }> };
    result?: { status?: string; message?: string };
}
