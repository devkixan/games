import assert from 'node:assert/strict'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import test from 'node:test'

// The limits the games apply (WhatsNew in sheru-bhai-underworld); they drop anything beyond them.
const publicDir = new URL('../public/', import.meta.url)
const apiDir = new URL('api/whats-new/', publicDir)
const site = 'https://devkixan.com/'

for (const file of readdirSync(apiDir).filter((name) => name.endsWith('.json'))) {
  test(`what's new: ${file}`, () => {
    const text = readFileSync(new URL(file, apiDir), 'utf8')
    assert.ok(Buffer.byteLength(text) <= 64 * 1024)
    const data = JSON.parse(text)
    assert.equal(`${data.game}.json`, file)
    assert.ok(data.releases.length > 0)
    assert.equal(new Set(data.releases.map((release) => release.version)).size, data.releases.length)
    for (const release of data.releases) {
      assert.match(release.version, /^\d+(\.\d+)+$/)
      assert.ok(release.title && release.title.length <= 60)
      assert.ok(release.content && release.content.length <= 4000)
      const lines = release.content.split('\n')
      assert.ok(lines.length <= 80)
      for (const line of lines.filter((line) => line.includes('!['))) {
        const url = line.match(/^!\[[^\]]+\]\((https:\/\/[^\s)]+)\)$/)?.[1]
        assert.ok(url?.startsWith(site), `a picture on a line of its own, from ${site}: ${line}`)
        assert.ok(statSync(new URL(url.slice(site.length), publicDir)).size <= 512 * 1024)
      }
    }
  })
}
