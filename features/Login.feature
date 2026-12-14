
Feature: Hybrid framework - User authentication

  Scenario Outline: Login with different users
    Given I open the SauceDemo application
    When I login as "<username>" with password "<password>"
    Then the login result should be "<expectedResult>"

    Examples:
      | username        | password     | expectedResult |
      | standard_user   | secret_sauce | success        |
      | locked_out_user | secret_sauce | error          |
