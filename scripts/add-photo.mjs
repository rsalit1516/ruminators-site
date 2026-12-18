// Prepares a photo for the site: fixes rotation, caps the size, converts to WebP and drops the
// metadata (phone photos carry GPS coordinates, and this repo is public). See docs/content.md.
//
//   npm run add-photo -- <source> <name> [--square left,top,size]
//
// --square crops in source pixels, for member portraits.
import { existsSync, mkdirSync } from 'node:fs'
import path from 'node:path'
import { parseArgs } from 'node:util'
import sharp from 'sharp'

const { positionals, values } = parseArgs({
  allowPositionals: true,
  options: { square: { type: 'string' } },
})
const [source, name] = positionals

function fail(message) {
  console.error(message)
  process.exit(1)
}

if (!source || !name) fail('Usage: npm run add-photo -- <source> <name> [--square left,top,size]')
if (!existsSync(source)) fail(`No such file: ${source}`)
if (!/^[a-z0-9-]+(\/[a-z0-9-]+)*$/.test(name)) {
  fail('Name: lowercase letters, digits and dashes, optionally in a folder, e.g. gallery/jon-keys')
}

// Rotate first, so crop coordinates match the photo as you see it.
let image = sharp(await sharp(source).rotate().toBuffer())
if (values.square) {
  const [left, top, size] = values.square.split(',').map(Number)
  if (![left, top, size].every(Number.isInteger)) fail('--square takes left,top,size in pixels')
  image = image.extract({ left, top, width: size, height: size })
}

const output = path.join('public', 'images', `${name}.webp`)
mkdirSync(path.dirname(output), { recursive: true })
const info = await image
  .resize({ width: 1600, height: 1600, fit: 'inside', withoutEnlargement: true })
  .webp({ quality: 80 })
  .toFile(output)

console.log(`${output}  ${info.width}x${info.height}  ${Math.round(info.size / 1024)} KB`)
console.log(`For content/: "src": "/images/${name}.webp", "width": ${info.width}, "height": ${info.height}`)
console.log('(width and height are for content/photos.json only)')
