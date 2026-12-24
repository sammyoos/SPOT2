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
