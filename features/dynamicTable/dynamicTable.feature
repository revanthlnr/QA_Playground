Feature: Identify dynamic table elements

  Scenario: Locate a table element that changes position after each page refresh
    Given the user lands on the QA Playground application
    When user clicks on mini web apps link
    Then user clicks on dynamic table application
    Then user verifies that super hero table is visible
    Then user verifies if spider man is present in the table
