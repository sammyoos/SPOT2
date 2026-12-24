# tablet-interface Specification

## Purpose

Defines how the tool behaves on a tablet used beside the game, in either orientation, and keeps it readable and easy to touch.

## Requirements

### Requirement: Adapts to orientation
The tool SHALL show choices and recipes side by side on a wide screen, and choices above recipes on a narrow one, without sideways scrolling.

#### Scenario: Tablet held sideways
- **WHEN** the screen is 1180 pixels wide
- **THEN** choices are on the left page and recipes on the right page

#### Scenario: Tablet held upright
- **WHEN** the screen is 820 pixels wide
- **THEN** recipes follow the choices on a single page

#### Scenario: Phone
- **WHEN** the screen is 400 pixels wide
- **THEN** everything fits the width of the screen

### Requirement: Touch targets
Every button and selectable choice SHALL be at least 44 pixels high.

#### Scenario: Measure controls
- **WHEN** visible buttons are measured on a tablet
- **THEN** none is less than 44 pixels high

### Requirement: Readable effects
Beneficial and harmful effects SHALL be distinguishable without relying on color, and text SHALL have a contrast ratio of at least 4.5 to 1 against the page.

#### Scenario: Color not perceived
- **WHEN** a potion has a beneficial and a harmful effect
- **THEN** each has a different icon and text style
