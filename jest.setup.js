// Polyfill for TextEncoder/TextDecoder
const { TextEncoder, TextDecoder } = require('util')

global.TextEncoder = TextEncoder
global.TextDecoder = TextDecoder

// Mock URL completely for jsdom environment
const { URL, URLSearchParams } = require('url')
global.URL = URL
global.URLSearchParams = URLSearchParams

// Mock fetch if not available
if (!global.fetch) {
  global.fetch = jest.fn()
}