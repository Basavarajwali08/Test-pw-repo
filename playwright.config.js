// @ts-check
import { chromium, defineConfig, devices } from '@playwright/test';

const config = ({
  testDir: './tests',
  timeout : 40 * 1000,
  reporter : 'html',

  use: {
    
    browserName : 'chromium'
    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    
  },

});

module.exports = config;
