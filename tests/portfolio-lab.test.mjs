import assert from "node:assert/strict"
import { existsSync, readFileSync, statSync } from "node:fs"
import test from "node:test"
import { PERSON } from "../lib/explore/content.ts"
import { LAB_BUILDS, LAB_FEATURED_PER_PRINCIPLE, LAB_PRINCIPLES, LAB_STUDIES, labHash, labMedia, studyFromHash } from "../lib/portfolio/lab.ts"

const file = path => new URL(`../public${path}`, import.meta.url)

test("the Lab's columns are the Approach principles, each with its featured four first", () => {
  assert.deepEqual([...LAB_PRINCIPLES], PERSON.principles.map(item => item.label))
  for (const principle of LAB_PRINCIPLES) {
    const column = LAB_STUDIES.filter(study => study.principle === principle)
    assert.equal(column.filter(study => study.featured).length, LAB_FEATURED_PER_PRINCIPLE, `${principle} needs ${LAB_FEATURED_PER_PRINCIPLE} featured studies`)
    assert.ok(column.every((study, index) => study.featured === index < LAB_FEATURED_PER_PRINCIPLE), `${principle}: featured studies come first, so Previous and Next follow the wall`)
  }
  // Study order is column order, so the dialog's Previous and Next walk the wall.
  const order = LAB_STUDIES.map(study => LAB_PRINCIPLES.indexOf(study.principle))
  assert.deepEqual(order, [...order].sort((a, b) => a - b))
  assert.equal(new Set(LAB_STUDIES.map(study => study.slug)).size, LAB_STUDIES.length, "Study slugs must be unique")
})

test("every study ships its wall loop, full loop and poster, light enough for the home page", () => {
  for (const study of LAB_STUDIES) {
    const media = labMedia(study.slug)
    for (const [kind, path, limit] of [["wall", media.wall, 400_000], ["full", media.full, 1_000_000], ["poster", media.poster, 120_000]]) {
      assert.ok(existsSync(file(path)), `${study.slug}: missing ${kind} ${path}`)
      assert.ok(statSync(file(path)).size < limit, `${study.slug}: ${kind} is over ${limit} bytes`)
    }
    // Fast start: the MP4 index sits before the media data.
    const head = readFileSync(file(media.wall)).subarray(0, 64 * 1024).toString("latin1")
    assert.ok(head.includes("moov"), `${study.slug}: wall loop is not fast-start`)
  }
})

test("loops with sample figures that read as real results are never published", () => {
  for (const slug of ["counting-impact", "live-number-ticker"]) {
    assert.ok(!LAB_STUDIES.some(study => study.slug === slug), `${slug} shows made-up results`)
    assert.ok(!existsSync(file(`/lab/${slug}.mp4`)), `${slug} media must not ship`)
  }
})

test("a study's link opens that study, and nothing else does", () => {
  LAB_STUDIES.forEach((study, index) => assert.equal(studyFromHash(labHash(study.slug)), index))
  for (const hash of ["", "#lab", "#work-agents", "#lab-unknown"]) assert.equal(studyFromHash(hash), -1)
})

test("Lab copy is plain and every build links to something that runs or reads", () => {
  for (const study of LAB_STUDIES) {
    assert.ok(study.line.length <= 70, `${study.slug}: the tile line should fit two lines`)
    assert.ok(!/[—–]/.test(`${study.line} ${study.idea}`), `${study.slug}: no dashes in Lab copy`)
  }
  for (const build of LAB_BUILDS) assert.match(build.href, /^https:\/\//, `${build.name} needs a public link`)
})

test("the header indexes Lab between Work and About", () => {
  const source = readFileSync(new URL("../components/portfolio/Navigation.tsx", import.meta.url), "utf8")
  const order = ["\"work\"", "\"lab\"", "\"about\""].map(id => source.indexOf(`id: ${id}`))
  assert.ok(order.every(position => position > 0) && order[0] < order[1] && order[1] < order[2])
})
