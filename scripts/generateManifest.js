import { promises as fs } from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.join(__dirname, '..')
const PUBLIC_PHOTOS = path.join(ROOT, 'public', 'photos')
const OUT = path.join(ROOT, 'public', 'media-manifest.json')

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]
const IMAGE_EXTS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.heic'])
const VIDEO_EXTS = new Set(['.mp4', '.mov'])

function isImage(f) { return IMAGE_EXTS.has(path.extname(f).toLowerCase()) }
function isVideo(f) { return VIDEO_EXTS.has(path.extname(f).toLowerCase()) }

function getSpecialType(name) {
  const l = name.toLowerCase()
  if (l.includes('amrita') && l.includes('birthday')) return 'birthday-hers'
  if ((l.includes('bharat') || l.includes('beb')) && l.includes('birthday')) return 'birthday-mine'
  if (l.includes('pundich') || l.includes('pondy') || l.includes('pondich')) return 'pondicherry'
  if (l.includes('diwali')) return 'diwali'
  if (l.includes('holi')) return 'holi'
  return null
}

// Build a URL-safe path: encode each segment, join with /
function toUrl(relParts) {
  return 'photos/' + relParts.map(p => encodeURIComponent(p)).join('/')
}

async function copyFile(src, destDir, filename) {
  await fs.mkdir(destDir, { recursive: true })
  const dest = path.join(destDir, filename)
  try { await fs.copyFile(src, dest) } catch {}
}

async function scanDir(dirPath, month, monthNumber, collection, relParts) {
  const media = [], subDirs = []
  let entries
  try { entries = await fs.readdir(dirPath, { withFileTypes: true }) } catch { return { media, subDirs } }

  for (const e of entries) {
    if (e.name.startsWith('.')) continue
    const fp = path.join(dirPath, e.name)

    if (e.isDirectory()) {
      subDirs.push({ name: e.name, path: fp, relParts: [...relParts, e.name] })
      continue
    }
    if (!e.isFile()) continue

    const type = isImage(e.name) ? 'image' : isVideo(e.name) ? 'video' : null
    if (!type) continue

    const fileRelParts = [...relParts, e.name]
    const url = toUrl(fileRelParts)
    const rel = fileRelParts.join('/')

    // Copy file to public/photos/[same relative path]
    const destDir = path.join(PUBLIC_PHOTOS, ...relParts)
    await copyFile(fp, destDir, e.name)

    media.push({
      id: Buffer.from(rel).toString('base64').replace(/[^a-zA-Z0-9]/g, '').slice(0, 16),
      filename: e.name,
      path: rel,
      url,
      thumbnailUrl: url,
      type,
      month,
      monthNumber,
      collection: collection || null,
      alt: e.name.replace(/\.[^.]+$/, '').replace(/[-_]/g, ' '),
    })
  }
  return { media, subDirs }
}

async function build() {
  // Clean and recreate public/photos
  await fs.rm(PUBLIC_PHOTOS, { recursive: true, force: true })
  await fs.mkdir(PUBLIC_PHOTOS, { recursive: true })

  const months = []
  for (const month of MONTHS) {
    const dir = path.join(ROOT, month)
    const num = MONTHS.indexOf(month) + 1
    const entry = { name: month, number: num, collections: [], media: [], hasMedia: false }

    let exists = false
    try { await fs.access(dir); exists = true } catch {}
    if (!exists) { months.push(entry); continue }

    const { media: rm, subDirs } = await scanDir(dir, month, num, null, [month])
    entry.media = rm

    for (const sub of subDirs) {
      const { media: sm, subDirs: ss } = await scanDir(sub.path, month, num, sub.name, sub.relParts)
      const col = { name: sub.name, media: [...sm], specialType: getSpecialType(sub.name) }
      for (const s of ss) {
        const { media: ssm } = await scanDir(s.path, month, num, sub.name + '/' + s.name, s.relParts)
        col.media.push(...ssm)
      }
      entry.collections.push(col)
    }

    entry.hasMedia = entry.media.length > 0 || entry.collections.some(c => c.media.length > 0)
    months.push(entry)
  }

  const all = months.flatMap(m => [...m.media, ...m.collections.flatMap(c => c.media)])
  const manifest = {
    generated: new Date().toISOString(),
    months,
    totalImages: all.filter(f => f.type === 'image').length,
    totalVideos: all.filter(f => f.type === 'video').length,
  }

  await fs.writeFile(OUT, JSON.stringify(manifest, null, 2))
  console.log(`✅  Manifest → ${OUT}`)
  console.log(`   ${manifest.totalImages} images, ${manifest.totalVideos} videos`)
  console.log(`   Photos copied → ${PUBLIC_PHOTOS}`)
}

build().catch(err => { console.error(err); process.exit(1) })
