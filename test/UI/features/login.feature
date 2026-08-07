@smoke @regression
Feature: User authentication

  Background:
    Given the user navigates to the login page

  @smoke
  Scenario: Valid Login
    When the user enters valid credentials
    And the user submits the login form
    Then the user should be redirected to the dashboard

  @regression
  Scenario: Invalid Login
    When the user enters invalid credentials
    And the user submits the login form
    Then an authentication error is displayed
