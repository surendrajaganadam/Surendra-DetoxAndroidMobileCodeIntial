/**
 * Detox E2E Tests for Counter and Todo App
 * Tests actual app launch and UI interactions
 */

describe('Counter and Todo App - Full E2E Tests', () => {
  beforeAll(async () => {
    // Launch the app with fresh instance
    console.log('Starting app...');
    await device.launchApp({
      newInstance: true,
      permissions: { notifications: 'YES' },
      launchArgs: {
        detoxPrintBusyIdleResources: 'YES'
      }
    });
    
    console.log('Waiting for app to initialize...');
    await new Promise(r => setTimeout(r, 2000));
    
    // Increase test timeout for app interactions
    jest.setTimeout(30000);
    console.log('App launched and ready for testing!');
  });

  afterAll(async () => {
    console.log('Closing app...');
    // Close the app gracefully
    await device.sendUserActivity({state: 'background'});
    await new Promise(r => setTimeout(r, 500));
  });

  beforeEach(async () => {
    // Brief wait between tests
    await new Promise(r => setTimeout(r, 300));
  });

  // ============== Header Tests ==============
  it('should display the Detox Test App header', async () => {
    console.log('Test: Display app header');
    await expect(element(by.text('Detox Test App'))).toBeVisible();
    console.log('SUCCESS: App header is visible');
  });

 
});
