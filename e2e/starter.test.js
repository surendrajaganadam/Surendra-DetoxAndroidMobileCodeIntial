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

  // ============== Counter Tests ==============
  it('should display counter with initial value 0', async () => {
    console.log('Test: Display counter with initial value');
    await expect(element(by.id('counterValue'))).toBeVisible();
    await expect(element(by.id('counterValue'))).toHaveText('0');
    console.log('SUCCESS: Counter shows initial value 0');
  });

  it('should increment counter when increment button is tapped', async () => {
    console.log('Test: Increment counter');
    // Tap increment button
    await element(by.id('incrementButton')).tap();
    console.log('Tapped increment button');
    
    // Verify counter increased to 1
    await expect(element(by.id('counterValue'))).toHaveText('1');
    console.log('SUCCESS: Counter incremented to 1');
  });

  it('should increment counter multiple times', async () => {
    console.log('Test: Increment counter multiple times');
    // Reset first
    await element(by.id('resetButton')).tap();
    await expect(element(by.id('counterValue'))).toHaveText('0');
    console.log('Reset counter to 0');
    
    // Increment 3 times
    for (let i = 0; i < 3; i++) {
      await element(by.id('incrementButton')).tap();
      await new Promise(r => setTimeout(r, 100));
      console.log(`  Increment ${i + 1}/3`);
    }
    
    await expect(element(by.id('counterValue'))).toHaveText('3');
    console.log('SUCCESS: Counter incremented to 3');
  });

  it('should decrement counter when decrement button is tapped', async () => {
    console.log('Test: Decrement counter');
    // Start fresh
    await element(by.id('resetButton')).tap();
    await new Promise(r => setTimeout(r, 300));
    console.log('Reset counter to 0');
    
    // Increment to 5
    for (let i = 0; i < 5; i++) {
      await element(by.id('incrementButton')).tap();
      await new Promise(r => setTimeout(r, 100));
    }
    
    await expect(element(by.id('counterValue'))).toHaveText('5');
    console.log('Counter set to 5');
    
    // Now decrement
    await element(by.id('decrementButton')).tap();
    console.log('Tapped decrement button');
    await expect(element(by.id('counterValue'))).toHaveText('4');
    console.log('SUCCESS: Counter decremented to 4');
  });

  it('should reset counter to 0', async () => {
    console.log('Test: Reset counter');
    // Increment to some value
    await element(by.id('incrementButton')).multiTap(3);
    await new Promise(r => setTimeout(r, 300));
    console.log('Incremented counter to 3');
    
    // Reset
    await element(by.id('resetButton')).tap();
    console.log('Tapped reset button');
    
    // Verify it's back to 0
    await expect(element(by.id('counterValue'))).toHaveText('0');
    console.log('SUCCESS: Counter reset to 0');
  });

  // ============== Todo List Tests ==============
  it('should display empty list message initially', async () => {
    console.log('Test: Display empty list message');
    // Scroll down to see todo section
    await waitFor(element(by.id('emptyList')))
      .toBeVisible()
      .withTimeout(5000);
    
    await expect(element(by.id('emptyList'))).toBeVisible();
    console.log('SUCCESS: Empty list message is visible');
  });

  it('should add a todo item', async () => {
    console.log('Test: Add a todo item');
    // Scroll to todo section
    await waitFor(element(by.id('todoInput')))
      .toBeVisible()
      .withTimeout(5000);
    console.log('Todo input field visible');
    
    // Type in the input
    await element(by.id('todoInput')).typeText('Buy groceries');
    console.log('Typed "Buy groceries"');
    
    // Tap add button
    await element(by.id('addButton')).tap();
    console.log('Tapped add button');
    
    // Verify item appears
    await waitFor(element(by.id('item-0')))
      .toBeVisible()
      .withTimeout(5000);
    
    await expect(element(by.id('item-0'))).toHaveText('Buy groceries');
    console.log('SUCCESS: Todo item "Buy groceries" added');
  });

  it('should add multiple todo items', async () => {
    console.log('Test: Add multiple todo items');
    // Add second item
    await element(by.id('todoInput')).typeText('Walk the dog');
    console.log('Typed "Walk the dog"');
    
    await element(by.id('addButton')).tap();
    console.log('Tapped add button');
    
    // Verify both items exist
    await waitFor(element(by.id('item-0'))).toBeVisible().withTimeout(5000);
    await waitFor(element(by.id('item-1'))).toBeVisible().withTimeout(5000);
    
    await expect(element(by.id('item-0'))).toHaveText('Buy groceries');
    await expect(element(by.id('item-1'))).toHaveText('Walk the dog');
    console.log('SUCCESS: Both todo items added');
  });

  it('should delete a todo item', async () => {
    console.log('Test: Delete a todo item');
    // Delete the second item
    await element(by.id('deleteButton-1')).tap();
    console.log('Tapped delete button for item 1');
    
    // Verify only one item remains
    await expect(element(by.id('item-0'))).toBeVisible();
    
    // Item-1 should not exist anymore
    await expect(element(by.id('item-1'))).not.toBeVisible();
    console.log('SUCCESS: Todo item deleted');
  });

  it('should clear all items and show empty message', async () => {
    console.log('Test: Clear all items');
    // Delete remaining items
    await element(by.id('deleteButton-0')).tap();
    console.log('Tapped delete button for remaining item');
    await new Promise(r => setTimeout(r, 500));
    
    // Empty list message should appear
    await waitFor(element(by.id('emptyList')))
      .toBeVisible()
      .withTimeout(5000);
    
    await expect(element(by.id('emptyList'))).toBeVisible();
    console.log('SUCCESS: All items deleted, empty message shown');
  });

  it('should handle adding item with empty input gracefully', async () => {
    console.log('Test: Add item with empty input');
    // Try to add without typing anything
    await element(by.id('addButton')).tap();
    console.log('Tapped add button with empty input');
    
    // App should not crash, empty list message should still be visible
    await expect(element(by.id('emptyList'))).toBeVisible();
    console.log('SUCCESS: App handled empty input gracefully');
  });

  // ============== Integration Tests ==============
  it('should maintain counter state while using todo list', async () => {
    console.log('Test: Counter state during todo operations');
    // Set counter to a value
    for (let i = 0; i < 3; i++) {
      await element(by.id('incrementButton')).tap();
      await new Promise(r => setTimeout(r, 100));
    }
    
    await expect(element(by.id('counterValue'))).toHaveText('3');
    console.log('Counter set to 3');
    
    // Add a todo item
    await element(by.id('todoInput')).typeText('Test item');
    await element(by.id('addButton')).tap();
    console.log('Added todo item');
    
    // Counter should still be 3
    await expect(element(by.id('counterValue'))).toHaveText('3');
    console.log('SUCCESS: Counter maintained state');
    
    // Clean up
    await element(by.id('deleteButton-0')).tap();
    await element(by.id('resetButton')).tap();
  });

  it('should handle rapid interactions', async () => {
    console.log('Test: Rapid interactions');
    // Rapid increments
    await element(by.id('incrementButton')).multiTap(5);
    console.log('Rapid tapped increment 5 times');
    await new Promise(r => setTimeout(r, 500));
    
    await expect(element(by.id('counterValue'))).toHaveText('5');
    console.log('SUCCESS: Counter reached 5 with rapid taps');
    
    // Reset
    await element(by.id('resetButton')).tap();
    await expect(element(by.id('counterValue'))).toHaveText('0');
    console.log('SUCCESS: Counter reset to 0');
  });

  it('should survive app backgrounding and return to app', async () => {
    console.log('Test: App backgrounding');
    // Set initial state
    await element(by.id('incrementButton')).tap();
    await expect(element(by.id('counterValue'))).toHaveText('1');
    console.log('Counter set to 1');
    
    // Send app to background
    await device.sendUserActivity({state: 'background'});
    console.log('Sent app to background');
    await new Promise(r => setTimeout(r, 1000));
    
    // Bring app back to foreground
    await device.sendUserActivity({state: 'active'});
    console.log('Brought app to foreground');
    await new Promise(r => setTimeout(r, 1000));
    
    // State should be preserved
    await expect(element(by.id('counterValue'))).toHaveText('1');
    console.log('SUCCESS: App state preserved after backgrounding');
    
    // Clean up
    await element(by.id('resetButton')).tap();
  });
});
