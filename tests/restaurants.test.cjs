const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const test = require('node:test')
const vm = require('node:vm')
const ts = require('typescript')

function loadData(filename) {
  const source = fs.readFileSync(path.join(__dirname, '../src/data', filename), 'utf8')
  const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText
  const sandbox = { exports: {} }
  vm.runInNewContext(compiled, sandbox)
  return sandbox.exports
}

const { restaurants, suburbLabels } = loadData('restaurants.ts')
const { dishes } = loadData('dishes.ts')

test('all restaurants have unique IDs and at least two description paragraphs', () => {
  assert.equal(new Set(restaurants.map(restaurant => restaurant.id)).size, restaurants.length)
  for (const restaurant of restaurants) {
    const paragraphs = restaurant.description.split(/\n\s*\n/).filter(paragraph => paragraph.trim())
    assert.ok(paragraphs.length >= 2, `${restaurant.name} needs at least two description paragraphs`)
  }
})

test('restaurant listings have valid locations, images, and dish references', () => {
  const dishIds = new Set(dishes.map(dish => dish.id))
  for (const restaurant of restaurants) {
    assert.ok(restaurant.address && suburbLabels[restaurant.suburb], `${restaurant.name} needs an address and suburb label`)
    assert.ok(Number.isFinite(restaurant.coords.lat) && Number.isFinite(restaurant.coords.lng), `${restaurant.name} needs valid coordinates`)
    assert.ok(restaurant.heroImage, `${restaurant.name} needs a hero image`)
    for (const image of [restaurant.heroImage, ...restaurant.galleryImages]) {
      if (image.startsWith('/')) {
        assert.ok(fs.existsSync(path.join(__dirname, '../public', image)), `${restaurant.name} references a missing image: ${image}`)
      } else {
        assert.equal(new URL(image).hostname, 'images.unsplash.com', `${restaurant.name} references an unsupported remote image host`)
      }
    }
    for (const id of restaurant.dishIds) assert.ok(dishIds.has(id), `${restaurant.name} references an unknown dish: ${id}`)
  }
})

test('the requested restaurants are present with their correct suburbs', () => {
  const expected = {
    'penang-island-kopitiam-vermont': 'vermont',
    'ho-liao-melbourne': 'cbd',
    'pappa-laksa-burwood': 'burwood',
    'selera-malay-hawker-food-forest-hill': 'forest-hill',
    'ho-jiak-melbourne-jundas-playground': 'cbd',
    'malay-kitchen-box-hill': 'box-hill',
    'penang-butterworth-house-knoxfield': 'knoxfield',
  }
  for (const [id, suburb] of Object.entries(expected)) {
    const restaurant = restaurants.find(item => item.id === id)
    assert.ok(restaurant, `Missing restaurant: ${id}`)
    assert.equal(restaurant.suburb, suburb, `${restaurant.name} has the wrong suburb`)
  }
  const selera = restaurants.find(item => item.id === 'selera-malay-hawker-food-forest-hill')
  assert.ok(selera.isHalal && selera.tags.includes('halal'))
})
