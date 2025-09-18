// scripts/ingest.js
/**
 * Usage: node scripts/ingest.js
 * Reads files in /content and inserts them into Supabase embeddings table.
 *
 * Requires:
 *   - HF_API_KEY in env
 *   - SUPABASE_SERVICE_ROLE_KEY in env
 *   - NEXT_PUBLIC_SUPABASE_URL in env
 */

const fs = require('fs')
const path = require('path')
const fetch = require('node-fetch')

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL
const SUPABASE_SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY
const HF_API_KEY = process.env.HF_API_KEY
const EMBED_MODEL = process.env.HF_EMBED_MODEL || 'sentence-transformers/all-MiniLM-L6-v2'

if (!SUPABASE_URL || !SUPABASE_SERVICE_KEY || !HF_API_KEY) {
  console.error('Missing env vars. Set NEXT_PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, HF_API_KEY')
  process.exit(1)
}

async function embed(text) {
  const url = `https://api-inference.huggingface.co/models/${EMBED_MODEL}`
  const res = await fetch(url, {
    method: 'POST',
    headers: { Authorization: `Bearer ${HF_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ inputs: text })
  })
  if (!res.ok) {
    const t = await res.text()
    throw new Error('Embedding API error: ' + res.status + ' ' + t)
  }
  const json = await res.json()
  // many HF embedding models return {embedding: [...] } or direct array; handle both
  return Array.isArray(json) && typeof json[0] === 'number' ? json : (json.embedding || json[0].embedding || json)
}

async function upsertEmbedding(item) {
  const insertUrl = `${SUPABASE_URL}/rest/v1/embeddings`
  const res = await fetch(insertUrl, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${SUPABASE_SERVICE_KEY}`,
      apikey: SUPABASE_SERVICE_KEY,
      'Content-Type': 'application/json',
      Prefer: 'return=representation'
    },
    body: JSON.stringify(item)
  })
  const json = await res.json()
  if (!res.ok) {
    throw new Error('Supabase insert error: ' + JSON.stringify(json))
  }
  return json
}

async function main() {
  const contentDir = path.join(__dirname, '..', 'content')
  const files = fs.readdirSync(contentDir).filter(f => /\.(md|txt|json)$/i.test(f))

  for (const file of files) {
    const text = fs.readFileSync(path.join(contentDir, file), 'utf8').slice(0, 5000)
    console.log(`Embedding ${file}... (trunc to 5000 chars)`)
    const embedding = await embed(text)
    // stringify embedding as array for Supabase REST insertion (pgvector accepts array json)
    const row = {
      source: file,
      text: text,
      embedding: embedding,
      metadata: { filename: file }
    }
    const inserted = await upsertEmbedding(row)
    console.log('Inserted', inserted[0].id)
  }
}

main().catch(err => {
  console.error(err)
  process.exit(1)
})
