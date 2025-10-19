module.exports = {
  default: [
    '--require ./features/support/*.js',
    '--require ./features/**/*.step.js',
    '--format progress-bar',
    '--format json:./reports/cucumber.json'
  ].join(' ')
};
