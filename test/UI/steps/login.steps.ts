import { Given, When, Then } from '@cucumber/cucumber';
import { ConfigReader } from '../../../config/configReader';
import { FrameworkWorld } from '../../../support/world';
import { Logger } from '../../../UtilityLibrary/logger';
import { LoggerManager } from '../../../src/framework/logging/LoggerManager';

Given('the user navigates to the login page', async function (this: FrameworkWorld) {
  LoggerManager.step('Given the user navigates to the login page', 'login.steps');
  const pageFixture = this.pageFixture;
  if (!pageFixture) {
    throw new Error('Page fixture not initialized');
  }
  await pageFixture.loginActions.navigateToLogin();
  Logger.info('login.steps.ts', 'Navigated to login page');
});

When('the user enters valid credentials', async function (this: FrameworkWorld) {
  LoggerManager.step('When the user enters valid credentials', 'login.steps');
  const pageFixture = this.pageFixture;
  if (!pageFixture) {
    throw new Error('Page fixture not initialized');
  }
  const username = ConfigReader.config.username || ConfigReader.loadEnvironmentData<{ username: string; password: string }>().username;
  const password = ConfigReader.config.password || ConfigReader.loadEnvironmentData<{ username: string; password: string }>().password;
  await pageFixture.loginActions.enterUsername(username);
  await pageFixture.loginActions.enterPassword(password);
  Logger.info('login.steps.ts', 'Valid credentials entered');
});

When('the user submits the login form', async function (this: FrameworkWorld) {
  LoggerManager.step('When the user submits the login form', 'login.steps');
  const pageFixture = this.pageFixture;
  if (!pageFixture) {
    throw new Error('Page fixture not initialized');
  }
  await pageFixture.loginActions.clickLogin();
});

Then('the user should be redirected to the dashboard', async function (this: FrameworkWorld) {
  LoggerManager.step('Then the user should be redirected to the dashboard', 'login.steps');
  const pageFixture = this.pageFixture;
  if (!pageFixture) {
    throw new Error('Page fixture not initialized');
  }
  await pageFixture.loginActions.verifyLoginSuccess();
});

When('the user enters invalid credentials', async function (this: FrameworkWorld) {
  LoggerManager.step('When the user enters invalid credentials', 'login.steps');
  const pageFixture = this.pageFixture;
  if (!pageFixture) {
    throw new Error('Page fixture not initialized');
  }
  await pageFixture.loginActions.enterUsername('invalid@example.com');
  await pageFixture.loginActions.enterPassword('incorrect');
});

Then('an authentication error is displayed', async function (this: FrameworkWorld) {
  LoggerManager.step('Then an authentication error is displayed', 'login.steps');
  const pageFixture = this.pageFixture;
  if (!pageFixture) {
    throw new Error('Page fixture not initialized');
  }
  await pageFixture.loginActions.errorMessageLocator.waitFor({ state: 'visible', timeout: 10000 });
});