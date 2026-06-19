@profile
Feature: Work at a Startup - Profile Setup

  Background:
    Given the user is authenticated on Work at a Startup

  @negative
  Scenario: Personal Information section blocks save when first name is missing
    Given the user is on the Personal Information page
    When the user clears the first name field
    And the user saves and continues
    Then a validation error should be visible
    
  @smoke
  Scenario: User completes the Personal Information section
    Given the user is on the Personal Information page
    When the user fills in the following personal details:
      | firstName | lastName | phone      | linkedin                          |
      | UrmilUpdated234     | SakariyaUpdated2 | 9876543210 | https://linkedin.com/in/urmiltestUpdated3 |
    And the user selects job search status "actively"
    And the user selects YC affiliation "noAffiliation"
    And the user saves and continues
    Then the user should land on the "Location" page

  @regression
  Scenario: User completes the Location section
    Given the user is on the Location page
    When the user sets city to "Ahmedabad"
    And the user sets US work authorization to "no"
    And the user sets visa sponsorship to "no"
    And the user sets remote work preference to "openToRemote"
    And the user sets relocation preference to "yes"
    And the user saves and continues
    Then the user should land on the "Role" page

  @regression
  Scenario: User completes the Role section
    Given the user is on the Role page
    When the user selects job function "eng"
    And the user selects the following engineering roles:
      | role       |
      | Android    | 
    And the user sets GitHub URL to "https://github.com/urmil3727"
    And the user sets in-school status to "no"
    And the user selects job type "fulltime"
    And the user sets years of experience to "3"
    And the user saves and continues
    Then the user should land on the "Experience" page

  @regression
  Scenario: User completes the Skills section
    Given the user is on the Skills page
    When the user adds the following skills:
      | skill      | level        |
      | Automator | advanced     |
      | TypeScript | intermediate |
      | Python     | beginner     |
    And the user saves and continues
    Then the user should land on the "Career" page

  @regression
  Scenario: User completes the Career section
    Given the user is on the Career page
    When the user selects equity preference "someEquity"
    And the user selects salary requirement "flexible"
    And the user saves and continues
    Then the user should land on the "Share" page

  @regression
  Scenario: User completes the Share section
    Given the user is on the Share page
    When the user fills in short phrase "QA Automation Engineer"
    And the user fills in what they are looking for "Seeking QA roles at early-stage startups"
    And the user fills in their proud project "Built a Playwright BDD framework from scratch"
    And the user saves the share section
    Then the profile setup should be marked complete

