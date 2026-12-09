# Functionality being tested
Feature: Login

  # Runs before every scenario
  Background:
    Given I am on the login page

  # One test case
  @smoke
  Scenario: Login with valid details
    # Action
    When I login as "standard_user" with password "secret_sauce"
    # Expected result
    Then I should see the products page 

  # Same test, run once per row in Examples
  @negative
  Scenario Outline: Login with wrong details
    When I login as "<username>" with password "<password>"
    Then I should see a login error containing "<message>"

    # Each row is one test
    Examples:
      | username        | password     | message            |
      | standard_user   | wrong        | do not match       |
      | locked_out_user | secret_sauce | has been locked out |