import { describe, expect, it } from 'vitest'
import { stripBasePath } from './pagesPath'

/*
Scenario: GitHub Pages project path redirects to the business path
Given: the app is built with base path /yuexiangcha-jumpboard/
When: a user opens /yuexiangcha-jumpboard/queryReport?linkId=abc
Then: the redirect target path is /queryReport
Test mapping: strips the GitHub Pages base path before redirecting

Scenario: Root deployments keep the original path
Given: the app is built with root base path /
When: a user opens /queryReport?linkId=abc
Then: the redirect target path remains /queryReport
Test mapping: keeps root-deployed paths unchanged
*/
describe('stripBasePath', () => {
  it('strips the GitHub Pages base path before redirecting', () => {
    expect(stripBasePath('/yuexiangcha-jumpboard/queryReport', '/yuexiangcha-jumpboard/')).toBe('/queryReport')
  })

  it('keeps root-deployed paths unchanged', () => {
    expect(stripBasePath('/queryReport', '/')).toBe('/queryReport')
  })
})
