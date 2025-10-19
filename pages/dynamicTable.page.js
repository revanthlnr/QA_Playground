import { expect } from '@playwright/test';
/** @typedef {import('playwright').Page} Page */

export class dynamicTablePage {
  constructor(page) {
    this.page = page;
  }

  async verifyLandingText() {

      try{
         const landingText = this.page.getByText('QA Playground')
         await expect(landingText).toBeVisible()
         console.log('text located')
      }
      catch(error){
        console.log('text not found')
        console.log(error.message)
      }
    }
  

  async webApps_click(){
    try {
        const button = this.page.getByRole('button',{name: 'Mini Web Apps'})
        await expect(button).toBeVisible()
        await button.click()
        console.log('Button located and clicked')

    } catch (error) {
        console.error('Failed to click "Mini Web Apps" button.')
        console.error('error details' + error.message)
    }
  }

  async dynamicTable_app_click(){
    try {

        const dynamicTableApp = this.page.getByText('Dynamic Table')
        await expect(dynamicTableApp).toBeVisible()
        await dynamicTableApp.click()
        console.log('clicked on dynamic table app')
        
    } catch (error) {
        console.error('Failed to click on dynamic table app')
        console.error("error detials : " + error)
    }
  }

async verify_superHero_Table(){
    try {
        const superHeroTable = this.page.locator('table.mx-auto')
        await expect(superHeroTable).toBeVisible()
        console.log("spotted super hero table")
    } catch (error) {
        console.error("super hero table not found")
        console.error("error details: " + error.message)
    }
}

async verify_spiderMan() {
 try {
    const heroCells = this.page.locator('tbody tr td:first-child div:first-child')
    const heroNames = heroCells.allInnerText()
    console.log('Hero names found: ' , heroNames)
    if(heroNames.includes('Spider-Man')){
        console.log('spider-man is present')
    }
    else{
        throw new Error('spider-man not found in table')
    }
    
 } catch (error) {
    console.error('verification failed', error.message)
 }


}
}
//  try {
//     const heroCells = this.page.locator('tbody tr td:first-child div:first-child');
//     const heroNames = await heroCells.allInnerTexts();

//     console.log('🦸‍♂️ Hero names found:', heroNames);

//     if (heroNames.some(name => /spider[- ]?man/i.test(name))) {
//       console.log('✅ Spider-Man is present in the table');
//     } else {
//       throw new Error('❌ Spider-Man not found in the table');
//     }
//   } catch (error) {
//     console.error('⚠️ Verification failed:', error.message);
//     throw error;
//   }
