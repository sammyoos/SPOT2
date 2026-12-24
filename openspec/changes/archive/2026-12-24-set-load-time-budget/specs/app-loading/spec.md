## ADDED Requirements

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
