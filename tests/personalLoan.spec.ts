import { test } from '@playwright/test';
import { EmiPage } from '../pages/EmiPage';

test('Validate Personal Loan Calculation', { tag: '@functional' }, async ({ page }) => {
    const emiPage = new EmiPage(page);
    await emiPage.navigate();
    await emiPage.personalLoanTab.click();
    
    await emiPage.fillDetails('1000000', '8', '15');
    const results = await emiPage.getCalculatedValues();
    
    const intPer = ((results.totalInterest / results.totalAmount) * 100).toFixed(1);
    console.log(`Personal Loan Interest %: ${intPer}%`);
});