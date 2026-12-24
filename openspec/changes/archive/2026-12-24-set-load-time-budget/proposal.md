## Why
Pages must load in 0.9 seconds or less on average. Nothing checks this today, so a larger dataset could break it unnoticed. It also covers open issue #1, "Speed loading of the web page".

## What Changes
- Define load time as opening the page to the first recipes being visible, with an empty cache.
- Limit how long the results take to update after a filter or selection changes.
- Add a repeatable local check that fails when either limit is exceeded.

## Capabilities
### New Capabilities
None.
### Modified Capabilities
- `app-loading`: adds load time and search update limits.

## Impact
- Measured on the live site on 2026-12-24, 10 loads each in headless Chrome with an empty cache: 0.11 s average on an unthrottled desktop, and 1.55 s with a phone-like profile (1.6 Mbps, 150 ms latency, 4x CPU slowdown).

## Decisions
- The limit applies to a desktop on broadband. Phones on slow connections are out of scope.
- The check may run against a local build. The main concern is slow-running JavaScript, so search updates get their own limit.
