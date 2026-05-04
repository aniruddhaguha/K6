const fs = require("fs");

// Load k6 summary file
const summary = JSON.parse(fs.readFileSync("summary.json", "utf8"));

// Helper functions (safe access)
const get = (path, fallback = 0) => {
  return (
    path.split(".").reduce((obj, key) => obj?.[key], summary) ?? fallback
  );
};

// Extract key metrics
const httpReqs = get("metrics.http_reqs.values.count");
const httpDurationAvg = get("metrics.http_req_duration.values.avg");
const httpDurationMin = get("metrics.http_req_duration.values.min");
const httpDurationMax = get("metrics.http_req_duration.values.max");
const failureRate = get("metrics.http_req_failed.values.rate");

// Checks (if exists)
const checks = summary.metrics?.checks?.values || {};
const checksPass = checks.passes ?? 0;
const checksFail = checks.fails ?? 0;
const checksRate =
  checksPass + checksFail > 0
    ? ((checksPass / (checksPass + checksFail)) * 100).toFixed(2)
    : "100.00";

// HTML Report
const html = `
<!DOCTYPE html>
<html>
<head>
  <title>K6 Summary Report</title>
  <meta charset="UTF-8">
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.0.0-beta2/dist/css/bootstrap.min.css" rel="stylesheet">

  <style>
    body { background: #f5f5f5; }
    .container { margin-top: 30px; }
    .card { margin-bottom: 15px; }
  </style>
</head>

<body>

<div class="container">

  <h1 class="text-center mb-4">📊 K6 Summary Report</h1>

  <p class="text-center text-muted">
    Generated at: ${new Date().toLocaleString()}
  </p>

  <!-- CHECKS -->
  <div class="card">
    <div class="card-header bg-primary text-white">Checks</div>
    <div class="card-body">
      <table class="table table-sm">
        <thead>
          <tr>
            <th>Check</th>
            <th>Passes</th>
            <th>Fails</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>status is 200</td>
            <td>${checksPass}</td>
            <td>${checksFail}</td>
          </tr>
        </tbody>
      </table>

      <p>Pass Rate: <b>${checksRate}%</b></p>
    </div>
  </div>

  <!-- METRICS -->
  <div class="card">
    <div class="card-header bg-success text-white">Metrics</div>
    <div class="card-body">

      <table class="table table-bordered table-sm">
        <tr>
          <th>Total Requests</th>
          <td>${httpReqs}</td>
        </tr>
        <tr>
          <th>Avg Response Time</th>
          <td>${httpDurationAvg.toFixed(2)} ms</td>
        </tr>
        <tr>
          <th>Min Response Time</th>
          <td>${httpDurationMin.toFixed(2)} ms</td>
        </tr>
        <tr>
          <th>Max Response Time</th>
          <td>${httpDurationMax.toFixed(2)} ms</td>
        </tr>
        <tr>
          <th>Failure Rate</th>
          <td>${(failureRate * 100).toFixed(2)}%</td>
        </tr>
      </table>

    </div>
  </div>

  <footer class="text-center text-muted mt-4">
    Built with custom k6 report generator
  </footer>

</div>

</body>
</html>
`;

// Write file
fs.writeFileSync("report.html", html);

console.log("✅ Report generated: report.html");