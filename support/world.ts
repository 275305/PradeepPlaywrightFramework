import { World as CucumberWorld } from '@cucumber/cucumber';
import { PageFixture } from '../fixtures/pageFixture';

export interface FrameworkWorld extends CucumberWorld {
  pageFixture?: PageFixture;
  pickle?: { name?: string };
  result?: { status?: string };
}
