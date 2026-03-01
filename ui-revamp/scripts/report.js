#!/usr/bin/env node

/**
 * UI Revamp Report Generator
 *
 * Generates a markdown report from audit results.
 *
 * Usage: node audit.js ./src | node report.js > audit-report.md
 * Or:    node report.js --from-audit ./src
 */

const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

// Get audit results
function getAuditResults(targetPath) {
  const auditScript = path.join(__dirname, "audit.js");

  try {
    const output = execSync(`node "${auditScript}" "${targetPath}"`, {
      encoding: "utf8",
      stdio: ["pipe", "pipe", "pipe"],
    });
    return { success: true, output };
  } catch (error) {
    return { success: false, output: error.stdout || "" };
  }
}

// Parse audit output
function parseAuditOutput(output) {
  const lines = output.split("\n");
  const violations = {
    critical: [],
    major: [],
    minor: [],
  };

  let currentSeverity = null;
  let currentViolation = {};

  lines.forEach((line) => {
    if (line.includes("CRITICAL VIOLATIONS:")) {
      currentSeverity = "critical";
    } else if (line.includes("MAJOR VIOLATIONS:")) {
      currentSeverity = "major";
    } else if (line.includes("MINOR VIOLATIONS:")) {
      currentSeverity = "minor";
    } else if (currentSeverity && line.match(/\.tsx?:|\.jsx?:|\.css:/)) {
      if (currentViolation.file) {
        violations[currentSeverity].push({ ...currentViolation });
      }
      const [file, lineNum] = line.trim().split(":");
      currentViolation = { file, line: lineNum };
    } else if (line.includes("Match:")) {
      currentViolation.match = line.replace("Match:", "").trim();
    } else if (line.includes("Issue:")) {
      currentViolation.issue = line.replace("Issue:", "").trim();
    } else if (line.includes("Rule:")) {
      currentViolation.rule = line.replace("Rule:", "").trim();
    }
  });

  // Don't forget the last one
  if (currentViolation.file && currentSeverity) {
    violations[currentSeverity].push(currentViolation);
  }

  return violations;
}

// Generate markdown report
function generateReport(violations, targetPath) {
  const date = new Date().toISOString().split("T")[0];
  const total =
    violations.critical.length +
    violations.major.length +
    violations.minor.length;

  let report = `# UI Audit Report

**Date**: ${date}
**Target**: ${targetPath}

---

## Summary

| Severity | Count |
|----------|-------|
| Critical | ${violations.critical.length} |
| Major | ${violations.major.length} |
| Minor | ${violations.minor.length} |
| **Total** | **${total}** |

`;

  if (total === 0) {
    report += `
## Result

No violations found! The codebase passes the automated UI audit.
`;
    return report;
  }

  // Critical violations
  if (violations.critical.length > 0) {
    report += `
---

## Critical Violations (Must Fix)

`;
    violations.critical.forEach((v, i) => {
      report += `
### ${i + 1}. ${v.issue}

- **File**: \`${v.file}:${v.line}\`
- **Match**: \`${v.match}\`
- **Rule**: ${v.rule}
`;
    });
  }

  // Major violations
  if (violations.major.length > 0) {
    report += `
---

## Major Violations (Should Fix)

`;
    violations.major.forEach((v, i) => {
      report += `
### ${i + 1}. ${v.issue}

- **File**: \`${v.file}:${v.line}\`
- **Match**: \`${v.match}\`
- **Rule**: ${v.rule}
`;
    });
  }

  // Minor violations
  if (violations.minor.length > 0) {
    report += `
---

## Minor Violations (Consider Fixing)

`;
    violations.minor.forEach((v, i) => {
      report += `
### ${i + 1}. ${v.issue}

- **File**: \`${v.file}:${v.line}\`
- **Match**: \`${v.match}\`
- **Rule**: ${v.rule}
`;
    });
  }

  report += `
---

## Next Steps

1. Fix all **Critical** violations first
2. Address **Major** violations before shipping
3. Review **Minor** violations for consistency

## Resources

See the UI Revamp skill reference files for fix patterns:
- \`reference/01-hard-rules.md\` - Rules being violated
- \`reference/08-code-snippets.md\` - Fix patterns
- \`reference/09-tailwind-patterns.md\` - Tailwind fixes
`;

  return report;
}

// Main
function main() {
  const args = process.argv.slice(2);
  let targetPath = "./src";

  if (args.includes("--from-audit")) {
    const pathIndex = args.indexOf("--from-audit") + 1;
    if (args[pathIndex]) {
      targetPath = args[pathIndex];
    }
  } else if (args[0]) {
    targetPath = args[0];
  }

  const { success, output } = getAuditResults(targetPath);
  const violations = parseAuditOutput(output);
  const report = generateReport(violations, targetPath);

  console.log(report);
}

main();
