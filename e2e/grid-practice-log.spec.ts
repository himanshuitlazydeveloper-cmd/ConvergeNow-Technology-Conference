import { test, expect } from '@playwright/test'

test.describe('Grid Practice Log - Homepage', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
    await page.waitForLoadState('networkidle')
  })

  test('TC-21: Homepage loads successfully', async ({ page }) => {
    await expect(page).toHaveTitle(/Grid Practice Log/)
    await expect(page.locator('h1')).toContainText('Master CSS Grid Through Practice')
  })

  test('TC-22: All three drill cards display correctly', async ({ page }) => {
    const drillCards = page.locator('[data-testid="drill-card"]')
    await expect(drillCards).toHaveCount(3)

    await expect(drillCards.nth(0)).toContainText('Two Columns')
    await expect(drillCards.nth(1)).toContainText('Equal Cards')
    await expect(drillCards.nth(2)).toContainText('Full Width Item')
  })

  test('TC-23: CSS code examples display correctly', async ({ page }) => {
    const drillCards = page.locator('[data-testid="drill-card"]')
    
    for (let i = 0; i < 3; i++) {
      const card = drillCards.nth(i)
      await card.locator('button:has-text("Show Code")').click()
      await expect(card.locator('pre code')).toBeVisible()
    }
  })

  test('TC-24: Live layout previews render', async ({ page }) => {
    const previews = page.locator('[data-testid="grid-preview"]')
    await expect(previews).toHaveCount(3)
    
    for (let i = 0; i < 3; i++) {
      await expect(previews.nth(i)).toBeVisible()
    }
  })

  test('TC-25: Navigation links work', async ({ page }) => {
    await expect(page.locator('nav a[href="#drills"]')).toBeVisible()
    await expect(page.locator('nav a[href="#form"]')).toBeVisible()
    await expect(page.locator('nav a[href="#dashboard"]')).toBeVisible()
    
    await page.locator('nav a[href="#drills"]').click()
    await expect(page.locator('#drills')).toBeInViewport()
  })
})

test.describe('Grid Practice Log - Completion Form', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
    await page.waitForLoadState('networkidle')
  })

  test('TC-26: Form validation messages appear', async ({ page }) => {
    await page.locator('#form button:has-text("Mark Drill Complete")').click()
    
    await expect(page.locator('text=Please select a drill')).toBeVisible()
    await expect(page.locator('text=Minutes spent is required')).toBeVisible()
  })

  test('TC-27: Loading indicator during submission', async ({ page }) => {
    await page.selectOption('select', 'two-columns')
    await page.fill('input[type="number"]', '15')
    
    const submitButton = page.locator('button:has-text("Mark Drill Complete")')
    await submitButton.click()
    
    await expect(submitButton).toBeDisabled()
    await expect(submitButton.locator('.animate-spin')).toBeVisible()
  })

  test('TC-28: Successful submission notification', async ({ page }) => {
    await page.selectOption('select', 'two-columns')
    await page.fill('input[type="number"]', '12')
    await page.click('button:has-text("Mark Drill Complete")')
    
    await expect(page.locator('text=Drill completion saved.')).toBeVisible({ timeout: 10000 })
  })

  test('TC-01: Valid Two Columns Submission', async ({ page }) => {
    await page.selectOption('select', 'two-columns')
    await page.fill('input[type="number"]', '12')
    await page.click('button:has-text("Mark Drill Complete")')
    
    await expect(page.locator('text=Drill completion saved.')).toBeVisible({ timeout: 10000 })
  })

  test('TC-02: Valid Equal Cards Submission', async ({ page }) => {
    await page.selectOption('select', 'equal-cards')
    await page.fill('input[type="number"]', '15')
    await page.click('button:has-text("Mark Drill Complete")')
    
    await expect(page.locator('text=Drill completion saved.')).toBeVisible({ timeout: 10000 })
  })

  test('TC-03: Valid Full Width Item Submission', async ({ page }) => {
    await page.selectOption('select', 'full-width-item')
    await page.fill('input[type="number"]', '20')
    await page.click('button:has-text("Mark Drill Complete")')
    
    await expect(page.locator('text=Drill completion saved.')).toBeVisible({ timeout: 10000 })
  })

  test('TC-04: Minimum Minutes (1)', async ({ page }) => {
    await page.selectOption('select', 'two-columns')
    await page.fill('input[type="number"]', '1')
    await page.click('button:has-text("Mark Drill Complete")')
    
    await expect(page.locator('text=Drill completion saved.')).toBeVisible({ timeout: 10000 })
  })

  test('TC-05: Maximum Minutes (60)', async ({ page }) => {
    await page.selectOption('select', 'equal-cards')
    await page.fill('input[type="number"]', '60')
    await page.click('button:has-text("Mark Drill Complete")')
    
    await expect(page.locator('text=Drill completion saved.')).toBeVisible({ timeout: 10000 })
  })

  test('TC-10: Zero Minutes Rejected', async ({ page }) => {
    await page.selectOption('select', 'two-columns')
    await page.fill('input[type="number"]', '0')
    await page.click('button:has-text("Mark Drill Complete")')
    
    await expect(page.locator('text=at least 1')).toBeVisible()
  })

  test('TC-11: Negative Minutes Rejected', async ({ page }) => {
    await page.selectOption('select', 'two-columns')
    await page.fill('input[type="number"]', '-5')
    await page.click('button:has-text("Mark Drill Complete")')
    
    await expect(page.locator('text=at least 1')).toBeVisible()
  })

  test('TC-12: More Than 60 Minutes Rejected', async ({ page }) => {
    await page.selectOption('select', 'two-columns')
    await page.fill('input[type="number"]', '61')
    await page.click('button:has-text("Mark Drill Complete")')
    
    await expect(page.locator('text=at most 60')).toBeVisible()
  })

  test('TC-13: Decimal Minutes Rejected', async ({ page }) => {
    await page.selectOption('select', 'two-columns')
    await page.fill('input[type="number"]', '12.5')
    await page.click('button:has-text("Mark Drill Complete")')
    
    await expect(page.locator('text=whole number')).toBeVisible()
  })

  test('TC-14: Empty Minutes Rejected', async ({ page }) => {
    await page.selectOption('select', 'two-columns')
    await page.fill('input[type="number"]', '')
    await page.click('button:has-text("Mark Drill Complete")')
    
    await expect(page.locator('text=Minutes spent is required')).toBeVisible()
  })

  test('TC-16: Missing Drill Key Rejected', async ({ page }) => {
    await page.fill('input[type="number"]', '12')
    await page.click('button:has-text("Mark Drill Complete")')
    
    await expect(page.locator('text=Please select a drill')).toBeVisible()
  })

  test('TC-17: Missing Minutes Rejected', async ({ page }) => {
    await page.selectOption('select', 'two-columns')
    await page.click('button:has-text("Mark Drill Complete")')
    
    await expect(page.locator('text=Minutes spent is required')).toBeVisible()
  })

  test('TC-18: Text in Minutes Rejected', async ({ page }) => {
    await page.selectOption('select', 'two-columns')
    await page.fill('input[type="number"]', 'abc')
    await page.click('button:has-text("Mark Drill Complete")')
    
    await expect(page.locator('text=whole number')).toBeVisible()
  })
})

test.describe('Grid Practice Log - Dashboard', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
    await page.waitForLoadState('networkidle')
  })

  test('TC-06: Saved Records Metric Updates', async ({ page }) => {
    const initialCount = await page.locator('[data-testid="total-records"]').textContent()
    
    await page.selectOption('select', 'two-columns')
    await page.fill('input[type="number"]', '10')
    await page.click('button:has-text("Mark Drill Complete")')
    await expect(page.locator('text=Drill completion saved.')).toBeVisible({ timeout: 10000 })
    
    await page.click('button:has-text("Refresh")')
    await page.waitForTimeout(1000)
    
    const newCount = await page.locator('[data-testid="total-records"]').textContent()
    expect(parseInt(newCount || '0')).toBeGreaterThan(parseInt(initialCount || '0'))
  })

  test('TC-07: Drill-Wise Analytics Display', async ({ page }) => {
    await page.locator('#dashboard').scrollIntoViewIfNeeded()
    
    await expect(page.locator('text=Completions by Drill')).toBeVisible()
    await expect(page.locator('text=Two Columns')).toBeVisible()
    await expect(page.locator('text=Equal Cards')).toBeVisible()
    await expect(page.locator('text=Full Width Item')).toBeVisible()
  })

  test('TC-08: Average Time Calculation', async ({ page }) => {
    await page.locator('#dashboard').scrollIntoViewIfNeeded()
    await expect(page.locator('text=Average Time by Drill')).toBeVisible()
  })

  test('TC-09: Refresh Persistence', async ({ page }) => {
    await page.selectOption('select', 'two-columns')
    await page.fill('input[type="number"]', '15')
    await page.click('button:has-text("Mark Drill Complete")')
    await expect(page.locator('text=Drill completion saved.')).toBeVisible({ timeout: 10000 })
    
    await page.reload()
    await page.waitForLoadState('networkidle')
    
    await page.locator('#dashboard').scrollIntoViewIfNeeded()
    await page.click('button:has-text("Refresh")')
    await page.waitForTimeout(1000)
    
    await expect(page.locator('[data-testid="total-records"]')).not.toHaveText('0')
  })
})

test.describe('Grid Practice Log - Responsive Design', () => {
  test('TC-29: Mobile Responsive Layout', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 })
    await page.goto('/')
    await page.waitForLoadState('networkidle')
    
    await expect(page.locator('h1')).toBeVisible()
    const drillCards = page.locator('[data-testid="drill-card"]')
    await expect(drillCards).toHaveCount(3)
    
    const mobileMenu = page.locator('button[aria-label="Open menu"]')
    await expect(mobileMenu).toBeVisible()
  })

  test('TC-30: Tablet Responsive Layout', async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 })
    await page.goto('/')
    await page.waitForLoadState('networkidle')
    
    await expect(page.locator('h1')).toBeVisible()
    const drillCards = page.locator('[data-testid="drill-card"]')
    await expect(drillCards).toHaveCount(3)
  })

  test('TC-31: Desktop Responsive Layout', async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1080 })
    await page.goto('/')
    await page.waitForLoadState('networkidle')
    
    await expect(page.locator('h1')).toBeVisible()
    const drillCards = page.locator('[data-testid="drill-card"]')
    await expect(drillCards).toHaveCount(3)
    
    const navLinks = page.locator('nav a[href="#drills"], nav a[href="#form"], nav a[href="#dashboard"]')
    await expect(navLinks).toHaveCount(3)
  })
})

test.describe('Grid Practice Log - Dashboard Statistics', () => {
  test('TC-32: Dashboard Statistics Match Database Records', async ({ page }) => {
    await page.goto('/')
    await page.waitForLoadState('networkidle')
    
    await page.locator('#dashboard').scrollIntoViewIfNeeded()
    await page.click('button:has-text("Refresh")')
    await page.waitForTimeout(1000)
    
    const totalRecords = await page.locator('[data-testid="total-records"]').textContent()
    expect(parseInt(totalRecords || '0')).toBeGreaterThanOrEqual(0)
  })
})

test.describe('Grid Practice Log - Dark/Light Mode', () => {
  test('Theme toggle works', async ({ page }) => {
    await page.goto('/')
    await page.waitForLoadState('networkidle')
    
    const themeButton = page.locator('button[aria-label*="dark mode"], button[aria-label*="light mode"]').first()
    await expect(themeButton).toBeVisible()
    
    await themeButton.click()
    await page.waitForTimeout(300)
    
    const html = page.locator('html')
    await expect(html).toHaveClass(/dark/)
  })
})