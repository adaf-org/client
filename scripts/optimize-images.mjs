// Builds small WebP copies of the site's own photos (public/images) at every
// width next/image asks for, in public/images-opt (generated, not in git).
// lib/cloudinary-loader.ts points local images there. Runs before `dev` and
// `build`; copies newer than their source are kept, so later runs are quick.
import { readFile, readdir, mkdir, stat, rm } from "node:fs/promises"
import path from "node:path"
import sharp from "sharp"

const ROOT = path.resolve(import.meta.dirname, "..")
const SOURCE = path.join(ROOT, "public", "images")
const OUTPUT = path.join(ROOT, "public", "images-opt")
const QUALITY = 70
const SOURCE_EXTENSIONS = new Set([".jpg", ".jpeg", ".png"])

const config = JSON.parse(await readFile(path.join(ROOT, "lib", "image-widths.json"), "utf8"))
const widths = [...config.imageSizes, ...config.deviceSizes]

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) yield* walk(full)
    else if (SOURCE_EXTENSIONS.has(path.extname(entry.name).toLowerCase())) yield full
  }
}

async function mtime(file) {
  try {
    return (await stat(file)).mtimeMs
  } catch {
    return 0
  }
}

const expected = new Set()
let written = 0

for await (const file of walk(SOURCE)) {
  const relative = path.relative(SOURCE, file)
  const base = relative.slice(0, -path.extname(relative).length)
  const sourceTime = await mtime(file)

  for (const width of widths) {
    const target = path.join(OUTPUT, `${base}-${width}.webp`)
    expected.add(target)
    if ((await mtime(target)) > sourceTime) continue

    await mkdir(path.dirname(target), { recursive: true })
    // A source narrower than `width` is kept at its own size, never enlarged.
    await sharp(file).rotate().resize({ width, withoutEnlargement: true }).webp({ quality: QUALITY }).toFile(target)
    written++
  }
}

// Copies of photos that were removed or renamed.
let removed = 0
async function prune(dir) {
  let entries
  try {
    entries = await readdir(dir, { withFileTypes: true })
  } catch {
    return
  }
  for (const entry of entries) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) await prune(full)
    else if (!expected.has(full)) {
      await rm(full)
      removed++
    }
  }
}
await prune(OUTPUT)

console.log(`images: ${written} written, ${removed} removed, ${expected.size} in public/images-opt`)
