@jobs
Feature: Job Filters Functionality
  
  Background:
    Given User navigates to the startup jobs page
    And User views the jobs feed

  @smoke
  Scenario: Filter jobs by commitment type
    When User applies commitment filter with "Internship"
    Then Job listings should be filtered by commitment "Internship"

  @job-filters
  Scenario: Filter jobs by role
    When User applies role filter with "Sales"
    Then Job listings should be filtered by role "Sales"

  @smoke
  Scenario: Filter jobs by job type
    When User applies job type filter with "Android"
    Then Job listings should be filtered by job type "Android"

  @job-filters
  Scenario: Filter jobs by company size
    When User applies company size filter with "5"
    Then Job listings should be filtered by company size "5"

  @job-filters
  Scenario: Filter jobs by industry
    When User applies industry filter with "Education"
    Then Job listings should be filtered by industry "Education"
    
  @job-filters
  Scenario: Filter jobs by experience level
    When User applies experience filter with "3"
    Then Job listings should be filtered by experience level "3"

  @job-filters
  Scenario: Filter jobs by location
    When User applies location filter with "India"
    Then Job listings should be filtered by location "India"

  @job-filters
  Scenario: Filter jobs by remote option
    When User applies remote filter with "Remote"
    Then Job listings should be filtered by remote option "Remote"

  @smoke @job-filters
  Scenario: Filter jobs by company stage
    When User applies company stage filter with "Seed"
    Then Job listings should be filtered by company stage "Seed"

  @smoke @job-filters
  Scenario: Enable interview process filter
    When User enables interview process filter
    Then Job listings should show only jobs with interview process

  @job-filters
  Scenario: Filter jobs with multiple criteria
    When User applies commitment filter with "Full-time"
    And User applies role filter with "Product Manager"
    And User applies company size filter with "11-50"
    Then Job listings should be filtered by all applied criteria

  @job-filters
  Scenario: Filter jobs by commitment and location
    When User applies commitment filter with "Contract"
    And User applies location filter with "New York"
    Then Job listings should be filtered by commitment "Contract" and location "New York"

  @job-filters
  Scenario: Filter jobs by experience and industry
    When User applies experience filter with "Mid Level"
    And User applies industry filter with "Finance"
    Then Job listings should be filtered by experience "Mid Level" and industry "Finance"

  @job-filters
  Scenario: Filter jobs by remote and company stage
    When User applies remote filter with "Hybrid"
    And User applies company stage filter with "Series A"
    Then Job listings should be filtered by remote "Hybrid" and company stage "Series A"

  @job-filters
  Scenario: Clear all filters
    When User applies commitment filter with "Full-time"
    And User applies role filter with "Data Scientist"
    And User clears all filters
    Then Job listings should show all jobs without any filters

  @job-filters
  Scenario: Filter jobs with no results
    When User applies location filter with "Antarctica"
    Then User should see "No matching jobs found" message
    And No job listings should be displayed

  @job-filters
  Scenario: Apply filter and verify results count
    When User applies commitment filter with "Full-time"
    Then Job listings count should be greater than zero

  @job-filters
  Scenario: Filter by multiple job types
    When User applies job type filter with "Hybrid"
    And User applies commitment filter with "Part-time"
    Then Job listings should display jobs matching both criteria
