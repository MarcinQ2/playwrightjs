import { test } from '@playwright/test';
import { SearchPage } from '../pages/SearchPage';

test.describe('Search tests', () => {

  let searchPage: SearchPage;

  test.beforeEach(async ({ page }) => {
    searchPage = new SearchPage(page);
    await searchPage.openSearchPage();
  });

  test('Search testing phrase "Testing"', async () => {
    await searchPage.searchPhrase("Testing");
    await searchPage.emptySearchResult();
  });

  test('Search testing phrase "T"', async () => {
    await searchPage.searchPhrase("T");
    await searchPage.searchResultExists();
  });

});