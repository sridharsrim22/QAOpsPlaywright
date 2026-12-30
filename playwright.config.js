// @ts-check
import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config=({
  testDir: './tests',
  timeout:30*1000,
  //retries:1,
  expect:
  {
   timeout:30*1000,
  },
  reporter:
  [
    ['html'],
  ['list'],
  ['allure-playwright']
],
  fullyParallel:true,
  projects:[
    {
    name:"chrome",
    use: {
    browserName:'chromium',
    channel:'chrome',
    headless:false,
    actionTimeout:20*1000,
    navigationTimeout:20*1000,
    screenshot:'only-on-failure',
    trace:'on',
    ignoreHTTPSErrors:true,
  }

    }
  ]
});

module.exports=config

