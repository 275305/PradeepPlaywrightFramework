@api @regression
Feature: Enterprise API automation
  As an enterprise automation framework
  I want reusable API coverage for common success and failure paths
  So that UI and API layers can share the same enterprise reporting and validation model

  Background:
    Given the API service is available

  @smoke
  Scenario: Health check returns service status
    When I request the health endpoint
    Then the response status should be 200
    And the response should contain header "Content-Type" with value "application/json"
    And the response should match schema "health"

  @smoke
  Scenario Outline: Get users and user details
    When I request "<method>" "<endpoint>"
    Then the response status should be <status>
    And the response should match schema "<schema>"

    Examples:
      | method | endpoint   | status | schema |
      | GET    | /users     |    200 | users  |
      | GET    | /users/101 |    200 | user   |

  @regression
  Scenario: Create, update, and delete a user
    When I create a user from payload "create-user.json"
    Then the response status should be 201
    And the response should match schema "user"
    And the response body should contain property "id"
    When I update the created user from payload "update-user.json"
    Then the response status should be 200
    And the response body should contain property "email"
    When I delete the created user
    Then the response status should be 204

  @regression
  Scenario: Unauthorized access is rejected
    When I request the secure profile without credentials
    Then the response status should be 401
    And the response should match schema "error"

  @regression
  Scenario: Forbidden access is rejected
    When I request the forbidden endpoint
    Then the response status should be 403
    And the response should match schema "error"

  @regression
  Scenario: Conflict is returned for duplicate email
    When I create a user from payload "create-user.json"
    Then the response status should be 201
    When I create the same user again
    Then the response status should be 409
    And the response should match schema "error"

  @regression
  Scenario: Validation error is returned for incomplete payload
    When I create a user with an invalid payload
    Then the response status should be 400
    And the response should match schema "error"

  @regression
  Scenario: Rate limit endpoint returns too many requests
    When I request the rate limit endpoint
    Then the response status should be 429
    And the response should match schema "error"
