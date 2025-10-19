import report from 'multiple-cucumber-html-reporter';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const jsonReportPath = path.join(__dirname, '../reports/cucumber.json');
const htmlReportPath = path.join(__dirname, '../reports/html');

if (!fs.existsSync(jsonReportPath)) {
  console.error('❌ Cucumber JSON report not found. Run tests first.');
  process.exit(1);
}

report.generate({
  jsonDir: path.join(__dirname, '../reports'),
  reportPath: htmlReportPath,
  metadata: {
    browser: {
      name: 'chromium',
      version: 'latest',
    },
    device: 'MacBook Air',
    platform: {
      name: 'macOS',
      version: '14.0+',
    },
  },
  customData: {
    title: 'QA Playground Report',
    data: [
      { label: 'Project', value: 'QA Automation Framework' },
      { label: 'Execution Date', value: new Date().toLocaleString() },
      { label: 'Executed By', value: 'Revanth Reddy' },
    ],
  },
});
