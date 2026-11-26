
import 'dotenv/config'
import fs from 'node:fs/promises'
import path from 'node:path'
import { google } from 'googleapis'
import { authenticate } from '@google-cloud/local-auth'
import ImageKit, { toFile } from '@imagekit/nodejs'

const SCOPES = [
  'https://www.googleapis.com/auth/drive.readonly'
]

const ROOT_FOLDER_ID = process.env.DRIVE_FOLDER_ID

const OUTPUT_FILE = path.resolve(
  process.cwd(),
  '../src/data/images.json'
)

const imagekit = new ImageKit({
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY
})

function slugify(value) {
  return value
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'folder'
}

async function loadManifest() {
  try {
    const content = await fs.readFile(OUTPUT_FILE, 'utf8')
    return JSON.parse(content)
  } catch {
    return []
  }
}

async function saveManifest(images) {
  await fs.mkdir(path.dirname(OUTPUT_FILE), {
    recursive: true
  })

  await fs.writeFile(
    OUTPUT_FILE,
    JSON.stringify(images, null, 2),
    'utf8'
  )
}

async function listChildren(drive, folderId) {
  const files = []
  let pageToken

  do {
    const response = await drive.files.list({
      q: `'${folderId}' in parents and trashed = false`,
      pageSize: 1000,
      pageToken,
      fields: 'nextPageToken, files(id, name, mimeType)',
      orderBy: 'name'
    })

    files.push(...(response.data.files || []))
    pageToken = response.data.nextPageToken
  } while (pageToken)

  return files
}

async function downloadImage(drive, fileId) {
  const response = await drive.files.get(
    {
      fileId,
      alt: 'media'
    },
    {
      responseType: 'arraybuffer'
    }
  )

  return Buffer.from(response.data)
}

async function migrateFolder(
  drive,
  folderId,
  folderNames,
  manifest
) {
  const children = await listChildren(drive, folderId)

  for (const item of children) {
    if (item.mimeType === 'application/vnd.google-apps.folder') {
      await migrateFolder(
        drive,
        item.id,
        [...folderNames, item.name],
        manifest
      )

      continue
    }

    if (!item.mimeType?.startsWith('image/')) {
      continue
    }

    // Jangan upload ulang file yang sudah berhasil.
    if (manifest.some(image => image.driveId === item.id)) {
      console.log(`SKIP: ${item.name}`)
      continue
    }

    try {
      console.log(`UPLOAD: ${item.name}`)

      const buffer = await downloadImage(drive, item.id)

      const folderPath = [
        'myhome',
        ...folderNames.map(slugify)
      ].join('/')

      const file = await toFile(buffer, item.name)

      const uploaded = await imagekit.files.upload({
        file,
        fileName: item.name,
        folder: `/${folderPath}`,
        useUniqueFileName: true
      })

      manifest.push({
        driveId: item.id,
        name: item.name,
        folder: folderNames.join('/'),
        url: uploaded.url,
        filePath: uploaded.filePath
      })

      // Simpan setiap keberhasilan agar bisa dilanjutkan.
      await saveManifest(manifest)

      console.log(`SUCCESS: ${item.name}`)
    } catch (error) {
      console.error(`FAILED: ${item.name}`, error.message)
    }
  }
}

async function main() {
  if (!ROOT_FOLDER_ID || !process.env.IMAGEKIT_PRIVATE_KEY) {
    throw new Error('DRIVE_FOLDER_ID atau IMAGEKIT_PRIVATE_KEY belum diisi')
  }

  const auth = await authenticate({
    scopes: SCOPES,
    keyfilePath: path.resolve('credentials.json')
  })

  const drive = google.drive({
    version: 'v3',
    auth
  })

  const manifest = await loadManifest()

  console.log('Memulai migrasi Google Drive...')

  await migrateFolder(
    drive,
    ROOT_FOLDER_ID,
    [],
    manifest
  )

  console.log('==========================')
  console.log('MIGRASI SELESAI')
  console.log(`Total gambar: ${manifest.length}`)
  console.log(`JSON: ${OUTPUT_FILE}`)
}

main().catch(console.error)
