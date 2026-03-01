#!/usr/bin/env node

/**
 * UI Revamp Audit Script
 *
 * Scans CSS/TSX/JSX files for common UI violations.
 *
 * Usage: node audit.js [path]
 * Example: node audit.js ./src
 */

const fs = require("fs");
const path = require("path");

// Configuration
const EXTENSIONS = [".css", ".scss", ".tsx", ".jsx", ".ts", ".js"];
const IGNORE_DIRS = ["node_modules", ".git", "dist", "build", ".next", "out"];

// Violation patterns
const PATTERNS = {
  // Animation violations
  linearEasing: {
    pattern: /transition.*linear|animation.*linear|ease:\s*["']?linear/gi,
    message: "Linear easing detected - feels robotic",
    severity: "critical",
    rule: "Rule 1: Never use linear easing",
  },
  scaleZero: {
    pattern: /scale\s*\(\s*0\s*\)|scale:\s*0[,\s}]|scaleX?\s*:\s*0[,\s}]/gi,
    message: "scale(0) detected - use 0.93+ minimum",
    severity: "critical",
    rule: "Rule 2: Never scale from 0",
  },
  transitionAll: {
    pattern: /transition\s*:\s*all/gi,
    message: "transition: all detected - specify properties",
    severity: "major",
    rule: "Performance: Only animate specific properties",
  },

  // Typography violations
  smallInputFont: {
    pattern:
      /input[^}]*font-size\s*:\s*(\d+)px/gi,
    check: (match) => {
      const size = parseInt(match.match(/(\d+)px/)?.[1] || "16");
      return size < 16;
    },
    message: "Input font-size < 16px - causes iOS zoom",
    severity: "critical",
    rule: "Rule 22: Input font-size must be ≥16px",
  },

  // Accessibility violations
  hoverWithoutMediaQuery: {
    pattern: /(?<!@media[^{]*\(hover:\s*hover\)[^{]*)\:hover\s*\{/gi,
    message: "Hover state without @media (hover: hover)",
    severity: "major",
    rule: "Rule 23: Hover states only on hover-capable devices",
  },

  // Animation timing
  longDuration: {
    pattern: /duration[:\s]*(\d+)ms|transition[^;]*(\d+)ms/gi,
    check: (match) => {
      const duration = parseInt(
        match.match(/(\d+)ms/)?.[1] || "0"
      );
      return duration > 300;
    },
    message: "Animation duration > 300ms for functional UI",
    severity: "major",
    rule: "Rule 6: Never exceed 300ms for functional UI",
  },

  // Visual consistency
  multipleRadiusValues: {
    pattern: /border-radius\s*:\s*(\d+)px/g,
    collect: true,
    message: "Multiple border-radius values found",
    severity: "minor",
    rule: "Rule 31: Consistent border-radius (1-2 values max)",
  },
};

// Statistics
const stats = {
  filesScanned: 0,
  violations: {
    critical: [],
    major: [],
    minor: [],
  },
  radiusValues: new Set(),
};

/**
 * Recursively get all files in directory
 */
function getAllFiles(dirPath, arrayOfFiles = []) {
  const files = fs.readdirSync(dirPath);

  files.forEach((file) => {
    const fullPath = path.join(dirPath, file);

    if (IGNORE_DIRS.includes(file)) {
      return;
    }

    if (fs.statSync(fullPath).isDirectory()) {
      getAllFiles(fullPath, arrayOfFiles);
    } else if (EXTENSIONS.includes(path.extname(file))) {
      arrayOfFiles.push(fullPath);
    }
  });

  return arrayOfFiles;
}

/**
 * Scan a file for violations
 */
function scanFile(filePath) {
  const content = fs.readFileSync(filePath, "utf8");
  const lines = content.split("\n");
  const violations = [];

  Object.entries(PATTERNS).forEach(([name, config]) => {
    let match;
    const regex = new RegExp(config.pattern.source, config.pattern.flags);

    while ((match = regex.exec(content)) !== null) {
      // Check if pattern has additional validation
      if (config.check && !config.check(match[0])) {
        continue;
      }

      // Collect values (e.g., for border-radius)
      if (config.collect && name === "multipleRadiusValues") {
        const value = match[0].match(/(\d+)px/)?.[1];
        if (value) stats.radiusValues.add(value);
        continue;
      }

      // Find line number
      const beforeMatch = content.substring(0, match.index);
      const lineNumber = beforeMatch.split("\n").length;

      violations.push({
        file: filePath,
        line: lineNumber,
        match: match[0].trim().substring(0, 50),
        message: config.message,
        severity: config.severity,
        rule: config.rule,
      });
    }
  });

  return violations;
}

/**
 * Main function
 */
function main() {
  const targetPath = process.argv[2] || "./src";

  if (!fs.existsSync(targetPath)) {
    console.error(`Path not found: ${targetPath}`);
    process.exit(1);
  }

  console.log("UI Revamp Audit");
  console.log("===============\n");
  console.log(`Scanning: ${targetPath}\n`);

  // Get all files
  const files = fs.statSync(targetPath).isDirectory()
    ? getAllFiles(targetPath)
    : [targetPath];

  stats.filesScanned = files.length;

  // Scan each file
  files.forEach((file) => {
    const violations = scanFile(file);
    violations.forEach((v) => {
      stats.violations[v.severity].push(v);
    });
  });

  // Check border-radius consistency
  if (stats.radiusValues.size > 2) {
    stats.violations.minor.push({
      file: "Multiple files",
      line: "-",
      match: `Values: ${Array.from(stats.radiusValues).join("px, ")}px`,
      message: PATTERNS.multipleRadiusValues.message,
      severity: "minor",
      rule: PATTERNS.multipleRadiusValues.rule,
    });
  }

  // Output results
  console.log(`Files scanned: ${stats.filesScanned}\n`);

  const totalViolations =
    stats.violations.critical.length +
    stats.violations.major.length +
    stats.violations.minor.length;

  if (totalViolations === 0) {
    console.log("No violations found!\n");
    process.exit(0);
  }

  console.log(`Violations found: ${totalViolations}`);
  console.log(`  Critical: ${stats.violations.critical.length}`);
  console.log(`  Major: ${stats.violations.major.length}`);
  console.log(`  Minor: ${stats.violations.minor.length}\n`);

  // Print violations by severity
  ["critical", "major", "minor"].forEach((severity) => {
    if (stats.violations[severity].length > 0) {
      console.log(`\n${severity.toUpperCase()} VIOLATIONS:`);
      console.log("-".repeat(50));

      stats.violations[severity].forEach((v) => {
        console.log(`\n${v.file}:${v.line}`);
        console.log(`  Match: ${v.match}`);
        console.log(`  Issue: ${v.message}`);
        console.log(`  Rule: ${v.rule}`);
      });
    }
  });

  console.log("\n");

  // Exit with error code if critical violations
  if (stats.violations.critical.length > 0) {
    process.exit(1);
  }
}

main();
