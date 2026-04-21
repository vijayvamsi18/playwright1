import { test } from '@playwright/test';
import { EmiPage } from '../pages/EmiPage';

test('Validate Car Loan and Download', { tag: '@functional' }, async ({ page }) => {
    const emiPage = new EmiPage(page);
    await emiPage.navigate();
    await emiPage.carLoanTab.click();
    await emiPage.fillDetails('1000000', '8', '15');

    const [download] = await Promise.all([
        page.waitForEvent('download'),
        emiPage.downloadExcelBtn.click()
    ]);

    const filePath = './downloads/' + download.suggestedFilename();
    await download.saveAs(filePath);
    console.log(`Car Loan Excel saved to: ${filePath}`);
});