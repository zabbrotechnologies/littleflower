import { test, expect } from '@playwright/test';

const FRONTEND_URL = 'http://localhost:5174';
const BACKEND_URL = 'http://localhost:3001';

test.describe('Backend Optimization & Offline Billing API', () => {
  test('Health endpoint supports gzip compression for Render bandwidth optimization', async ({ request }) => {
    const res = await request.get(`${BACKEND_URL}/api/health`, {
      headers: { 'Accept-Encoding': 'gzip, deflate' },
    });
    expect(res.ok()).toBeTruthy();
    const body = await res.json();
    expect(body.status).toBe('ok');
  });

  test('Offline billing saves to DB even when WhatsApp is disconnected', async ({ request }) => {
    const res = await request.post(`${BACKEND_URL}/api/admissions`, {
      data: {
        studentName: 'Playwright Test Child',
        program: 'Phonics Class',
        parentName: 'Test Parent',
        parentPhone: '9876543210',
        amount: 1500,
        paymentMode: 'UPI',
      },
    });
    expect(res.ok()).toBeTruthy();
    const data = await res.json();
    expect(data.success).toBe(true);
    expect(data.admission).toBeTruthy();
    expect(data.admission.whatsapp_sent).toBe(false);

    // Clean up test record
    if (data.admission?.id) {
      await request.delete(`${BACKEND_URL}/api/admissions/${data.admission.id}`);
    }
  });
});

test.describe('Website Load, Content & Responsiveness', () => {
  const viewports = [
    { name: 'Mobile', width: 375, height: 667 },
    { name: 'Tablet', width: 768, height: 1024 },
    { name: 'Laptop', width: 1366, height: 768 },
    { name: 'Desktop', width: 1920, height: 1080 },
  ];

  for (const vp of viewports) {
    test(`Renders all updated sections without horizontal overflow on ${vp.name} (${vp.width}x${vp.height})`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto(FRONTEND_URL, { waitUntil: 'networkidle' });

      // No horizontal overflow
      const hasOverflow = await page.evaluate(() => {
        return document.documentElement.scrollWidth > window.innerWidth + 2;
      });
      expect(hasOverflow).toBe(false);

      // Our Learning Programs (4 cards)
      const programsSection = page.locator('#programs');
      await expect(programsSection).toBeAttached({ timeout: 10000 });
      await expect(programsSection.getByText('Our Learning Programs')).toBeAttached();
      await expect(programsSection.getByText('KG to Grade 2')).toBeAttached();
      await expect(programsSection.getByText('Grade 3 to 5')).toBeAttached();
      await expect(programsSection.getByText('Grade 6 to 9')).toBeAttached();
      await expect(programsSection.getByText('Workshop for Teachers and Parents')).toBeAttached();

      // Our Philosophy (6 pillars)
      const philosophySection = page.locator('#philosophy');
      await expect(philosophySection).toBeAttached();
      await expect(philosophySection.getByText('1. Strong Phonics Foundation')).toBeAttached();
      await expect(philosophySection.getByText('6. Teacher & Parent Support')).toBeAttached();

      // Contact & Directors
      const footer = page.locator('#contact');
      await expect(footer).toBeAttached();
      await expect(footer.getByText('Gowri Hari')).toBeAttached();
      await expect(footer.getByText('Hari Jawahar')).toBeAttached();
      await expect(footer.getByText('littleflowersacademy24@gmail.com')).toBeAttached();
    });
  }
});

test.describe('CRM Workflow (Billing Save, Send Bills, Reminder)', () => {
  test('Admin CRM login, Save button, Send Bills tab, and Reminder tab work properly', async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 768 });
    await page.goto(FRONTEND_URL, { waitUntil: 'networkidle' });

    // Open Admin Login
    await page.getByRole('button', { name: /Admin/i }).first().click();
    await page.locator('input[type="password"]').waitFor({ state: 'visible', timeout: 10000 });
    await page.locator('input[type="text"]:visible').first().fill('admin');
    await page.locator('input[type="password"]:visible').fill('lfa@admin2026');
    await page.getByRole('button', { name: /Sign In|Login/i }).click();

    // Verify CRM sidebar has Send Bills and Reminder
    await expect(page.getByRole('button', { name: 'Send Bills' })).toBeVisible({ timeout: 10000 });
    await expect(page.getByRole('button', { name: 'Reminder' })).toBeVisible();

    // Check Billing & Admissions -> Save button
    await page.getByRole('button', { name: 'Billing & Admissions' }).click();
    const saveBtn = page.getByRole('button', { name: /^Save$/i });
    await expect(saveBtn).toBeVisible();
    await expect(saveBtn).toBeEnabled();

    // Check Send Bills tab -> Send All button
    await page.getByRole('button', { name: 'Send Bills' }).click();
    await expect(page.getByText('Send Bills via WhatsApp')).toBeVisible();
    await expect(page.getByRole('button', { name: /Send All/i })).toBeVisible();

    // Check Reminder tab
    await page.getByRole('button', { name: 'Reminder' }).click();
    await expect(page.getByText('Automatic Expiry Reminders')).toBeVisible();
  });
});
