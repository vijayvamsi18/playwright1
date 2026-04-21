import { test } from '@playwright/test';
import { EmiPage } from '../pages/EmiPage';
import { calcEMI } from '../utils/mathUtils';

test('Validate Home Loan Calculation', { tag: '@functional' }, async ({ page }) => {
    const emiPage = new EmiPage(page);
    await emiPage.navigate();
    await emiPage.homeLoanTab.click();

    const amount = 1000000;
    const rate = 8;
    const tenure = 15;

    await emiPage.fillDetails(amount.toString(), rate.toString(), tenure.toString());
    const results = await emiPage.getCalculatedValues();
    
    console.log(`UI EMI: ${results.emi}, Expected: ${calcEMI(amount, rate, tenure)}`);
});