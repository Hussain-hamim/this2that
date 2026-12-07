import { test, expect } from '@playwright/test'

test('html to pdf does not request the fetch-page API', async ({ page }) => {
  const hits: string[] = []
  page.on('request', (req) => {
    const url = req.url()
    if (/api\/fetch-page|api\/meta|frankfurter|dns\.google|cloudflare-dns/.test(url)) hits.push(url)
  })
  await page.goto('/html-to-pdf')
  await expect(page.getByText(/Fetching a web address is turned off/)).toBeVisible()
  expect(hits).toEqual([])
})

test('disabled network tools are not offered', async ({ page }) => {
  const response = await page.goto('/currency-converter')
  expect(response?.ok()).toBeTruthy()
  await expect(page.getByRole('heading', { name: /404|wandered off/i })).toBeVisible()
})
