import { Given, When, Then } from '@cucumber/cucumber';
import { dynamicTablePage } from '../../../pages/dynamicTable.page.js';

let dynamicTable;

Given('the user lands on the QA Playground application', async function () {
  dynamicTable = new dynamicTablePage(this.page);
  await dynamicTable.verifyLandingText();
});

When('user clicks on mini web apps link', async function () {
    dynamicTable = new dynamicTablePage(this.page);
    await dynamicTable.webApps_click()
})

Then('user clicks on dynamic table application', async function(){
    dynamicTable = new dynamicTablePage(this.page)
    dynamicTable.dynamicTable_app_click()
})

Then('user verifies that super hero table is visible', async function () {
    dynamicTable = new dynamicTablePage(this.page)
    dynamicTable.verify_superHero_Table()
})

Then('user verifies if spider man is present in the table', async function () {
    dynamicTable = new dynamicTablePage(this.page)
    dynamicTable.verify_spiderMan()
    
})