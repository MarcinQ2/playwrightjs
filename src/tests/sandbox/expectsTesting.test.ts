import { test, expect } from '@playwright/test';

test('expects Testing', async ({ page }) => {
  expect([1, 2, 3]).toEqual(expect.arrayContaining([3, 1]));
  expect([1, 2, 3]).not.toEqual(expect.arrayContaining([1, 4]));


  // Assert some of the properties.
  expect({ foo: 1, bar: 2 }).toEqual(expect.objectContaining({ foo: 1 }));

  // Matchers can be used on the properties as well.
  expect({ foo: 1, bar: 2 }).toEqual(expect.objectContaining({ bar: expect.any(Number) }));

  // Match any string.
  expect(["a", "b", "c"]).toEqual(expect.arrayOf(String));
});