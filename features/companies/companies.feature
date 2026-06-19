@companies
Feature: YC Startup Directory - Company Search and Filtering

  Background:
    Given the user is on the YC companies directory

  @smoke
  Scenario: User searches for a company by name
    When the user searches for "Stripe"
    Then the results should contain companies matching "Stripe"

  @smoke
  Scenario: User opens the first company from the listing
    When the user opens the first company in the list
    Then the company detail page should be displayed


  @regression
  Scenario: User applies a single top filter
    When the user selects top filters:
      | filter        |
      | Top Companies |
    Then the company list should be updated

  @regression
  Scenario: User applies a single batch filter
    When the user selects batch filters:
      | batch       |
      | Winter 2024 |
    Then the company list should be updated

  @regression
  Scenario: User applies a single industry filter
    When the user selects flat industry filters:
      | industry |
      | Fintech  |
    Then the company list should be updated

  @regression
  Scenario: User applies a single HQ region filter
    When the user selects flat HQ region filters:
      | region |
      | Europe |
    Then the company list should be updated

  @regression
  Scenario: User sorts companies by Launch Date
    When the user sorts by "Launch Date"
    Then the company list should be updated

  @regression
  Scenario: User applies multiple filters simultaneously
    When the user selects top filters:
      | filter        |
      | Top Companies |
      | Is Hiring     |
    And the user selects batch filters:
      | batch       |
      | Winter 2024 |
    And the user selects flat industry filters:
      | industry |
      | Fintech  |
    Then the company list should be updated


  @regression
  Scenario: User applies nested industry filters with sub-categories
    When the user selects nested industry filters:
      | parent  | children                 |
      | B2B     | Analytics,Infrastructure |
      | Fintech |                          |
    Then the company list should be updated

  @regression
  Scenario: User applies nested HQ region filters with sub-categories
    When the user selects nested HQ region filters:
      | parent           | children                        |
      | America / Canada | United States of America,Canada |
      | Europe           |                                 |
    Then the company list should be updated


  @regression
  Scenario Outline: User searches for multiple well-known companies
    When the user searches for "<company>"
    Then the results should contain companies matching "<company>"

    Examples:
      | company |
      | Airbnb  |
      | Stripe  |
      | Dropbox |

  @negative
  Scenario: Search returns empty state for a non-existent company
    When the user searches for "xyznonexistentcompany999"
    Then no company results should be displayed

 