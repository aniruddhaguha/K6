# K6 Load Test Project

This folder contains a simple K6 load testing setup and a custom Node.js report generator.

## Files

- `loadTest.js` - K6 test script that sends requests to `https://www.daraz.com.bd` and validates a `200` response status.
- `generate-report.js` - Node.js script that reads `summary.json` and creates an HTML report at `report.html`.
- `summary.json` - K6 JSON summary output with metrics from the last test run.
- `report.html` - Generated HTML report showing key metrics and check results.

## Requirements

- [k6](https://k6.io/) installed
- Node.js installed

## Usage

1. Run the K6 load test:

```bash
k6 run --summary-export=summary.json loadTest.js
```

2. Generate the HTML report:

```bash
node generate-report.js
```

3. Open the report in a browser:

```bash
open report.html
```

## Notes

- `loadTest.js` is configured for 10 virtual users (`vus`) and a duration of 10 seconds.
- The report generator reads `summary.json` and writes a styled summary page to `report.html`.
