# app-loading Specification

## Purpose
Defines what players see while recipe data loads and what happens when it cannot be loaded, so that the tool never leaves them with a blank page.

## Requirements

### Requirement: Loading feedback
The tool SHALL show its title and a loading message before recipe data is available.

#### Scenario: Data still loading
- **WHEN** the page has opened and recipe data has not arrived
- **THEN** the title and a loading message are visible

### Requirement: Load failure recovery
If recipe data cannot be fetched or is not valid, the tool SHALL explain that loading failed and let the player retry without reloading the page.

#### Scenario: Request fails
- **WHEN** the recipe data request fails
- **THEN** an error and a retry action are displayed

#### Scenario: Invalid data
- **WHEN** the recipe data has an unsupported or invalid format
- **THEN** an error is displayed instead of partial results

### Requirement: Load time limit
Every page SHALL load in 0.9 seconds or less on average, measured from opening the page to the first recipes being visible, on a desktop browser with a broadband connection and an empty cache.

#### Scenario: Average load time
- **WHEN** a page is loaded 10 times with an empty cache
- **THEN** the mean load time is 0.9 seconds or less

### Requirement: Search update time limit
After the player changes a filter or selection, the tool SHALL show the updated results in 100 milliseconds or less on average on a desktop browser.

#### Scenario: Average update time
- **WHEN** filters and selections are changed repeatedly
- **THEN** the mean time from each change to updated results is 100 milliseconds or less
