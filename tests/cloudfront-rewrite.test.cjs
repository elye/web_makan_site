const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const test = require('node:test')
const vm = require('node:vm')

const source = fs.readFileSync(path.join(__dirname, '../scripts/cloudfront-rewrite.js'), 'utf8')
const context = vm.createContext({})
vm.runInContext(source, context)

test('rewrites page URLs to exported index files', () => {
  for (const [uri, expected] of [
    ['/', '/index.html'],
    ['/restaurants', '/restaurants/index.html'],
    ['/restaurants/mamak/', '/restaurants/mamak/index.html'],
    ['/dishes/nasi-lemak', '/dishes/nasi-lemak/index.html'],
  ]) {
    const request = { uri, querystring: { q: { value: 'laksa' } } }
    const result = context.handler({ request })
    assert.equal(result.uri, expected)
    assert.equal(result.querystring.q.value, 'laksa')
  }
})

test('leaves static assets and exported data files unchanged', () => {
  for (const uri of ['/_next/static/chunks/app.js', '/restaurants/mamak.txt', '/restaurants/mamak.jpg']) {
    assert.equal(context.handler({ request: { uri } }).uri, uri)
  }
})
