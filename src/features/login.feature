Feature: Automation Test store Login verification
Scenario: Incorrect user and password
Given I open login page
When I Login as "tester1" with "pass1"
Then I Check Search Error Page