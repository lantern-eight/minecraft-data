/* eslint-env mocha */

// Since 26.3 a recipe without a shape can ask twice for one of a tag: a mushroom stew takes any two mushrooms. The
// lists of recipes.json have no tags, so each pair is a recipe of its own there.

const assert = require('node:assert')
const path = require('node:path')

const data = path.join(__dirname, '../../../data')
const paths = require(path.join(data, 'dataPaths.json')).pc
const vanilla = require(path.join(data, 'pc/26.4/vanillaRecipes.json')) // the game's own, the same in 26.3 for these

const TAGS = { '#minecraft:mushrooms': ['brown_mushroom', 'red_mushroom', 'shelf_mushroom'] }

const pairs = names => names.flatMap((a, i) => names.slice(i).map(b => [a, b]))
const sorted = list => [...list].sort((a, b) => a - b)

for (const version of ['26.3', '26.4']) {
  describe(`${version}: a recipe that asks twice for one of a tag`, () => {
    const ids = Object.fromEntries(require(path.join(data, paths[version].items, 'items.json')).map(item => [item.name, item.id]))
    const recipes = require(path.join(data, paths[version].recipes, 'recipes.json'))
    const id = name => ids[name.replace('minecraft:', '')]

    const twice = Object.entries(vanilla).filter(([, recipe]) => recipe.type === 'minecraft:crafting_shapeless' &&
      recipe.ingredients.some((ingredient, i) => String(ingredient).startsWith('#') && recipe.ingredients.indexOf(ingredient) !== i))

    it('is there to check', () => assert.ok(twice.length >= 18, `${twice.length} recipes`))

    for (const [name, recipe] of twice) {
      it(`${name} has each pair, once`, () => {
        const tag = recipe.ingredients.find((ingredient, i) => recipe.ingredients.indexOf(ingredient) !== i)
        const rest = recipe.ingredients.filter(ingredient => ingredient !== tag).map(id)
        const listed = recipes[id(recipe.result.id)].map(({ ingredients }) => sorted(ingredients).join())
          .filter(key => rest.every(item => key.split(',').includes(String(item))))
        const wanted = pairs(TAGS[tag]).map(pair => sorted([...rest, ...pair.map(id)]).join())
        assert.deepStrictEqual(listed.sort(), wanted.sort())
      })
    }
  })
}
