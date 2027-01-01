import { describe, expect, it } from "vitest"
import { fileSignals, lockfileSignals, markMerged, numberedLines } from "./signals.mjs"

const pr = (over = {}) => ({
  title: "feat: x",
  body: null,
  changed_files: 1,
  author_association: "NONE",
  user: { login: "stranger" },
  ...over,
})
const file = (over = {}) => ({
  filename: "src/a.ts",
  status: "modified",
  changes: 1,
  patch: "@@ -1 +1 @@\n+ok",
  ...over,
})
const rules = (findings) => findings.map((f) => f.rule)
const npm = (name) => `https://registry.npmjs.org/${name}.tgz`

describe("fileSignals", () => {
  it("stays silent on an ordinary change", () => {
    expect(fileSignals(pr(), [file()])).toEqual([])
  })

  it.each(["\u202E", "\u200B", "\u{E0041}"])("finds a hidden character in an added line", (hidden) => {
    const patch = `@@ -1,2 +7,3 @@\n a\n-b\n+c${hidden}`
    expect(fileSignals(pr(), [file({ patch })])).toEqual([
      { rule: "hidden-characters", path: "src/a.ts", line: 8 },
    ])
  })

  it("finds hidden characters in the description", () => {
    expect(rules(fileSignals(pr({ body: "fine\u2066" }), [file()]))).toEqual(["hidden-characters"])
  })

  it("ignores only the spaces Dependabot puts after a mention", () => {
    const bot = { user: { login: "dependabot[bot]" } }
    const read = (over) => rules(fileSignals(pr(over), [file()]))
    expect(read({ ...bot, body: "by @\u200Bsomeone" })).toEqual([])
    expect(read({ ...bot, body: "fine\u200B" })).toEqual(["hidden-characters"])
    expect(read({ body: "by @\u200Bsomeone" })).toEqual(["hidden-characters"])
  })

  it("flags sensitive files from outsiders only", () => {
    const files = [file({ filename: ".github/workflows/ci.yml" })]
    expect(rules(fileSignals(pr(), files))).toEqual(["sensitive-path"])
    expect(fileSignals(pr({ author_association: "OWNER" }), files)).toEqual([])
    expect(fileSignals(pr({ user: { login: "dependabot[bot]" } }), files)).toEqual([])
  })

  it("flags a sensitive file moved elsewhere", () => {
    const moved = file({
      filename: "a.yml",
      previous_filename: ".github/workflows/ci.yml",
      status: "renamed",
    })
    expect(rules(fileSignals(pr(), [moved]))).toEqual(["sensitive-path"])
  })

  it("reports what it could not read", () => {
    expect(rules(fileSignals(pr({ changed_files: 2 }), [file({ patch: undefined })]))).toEqual([
      "incomplete",
      "not-inspected",
    ])
  })
})

describe("lockfileSignals", () => {
  const before = { packages: { "node_modules/a": { resolved: npm("a-1"), integrity: "x" } } }

  it("accepts a normal bump", () => {
    const after = { packages: { "node_modules/a": { resolved: npm("a-2"), integrity: "y" } } }
    expect(lockfileSignals(before, after)).toEqual([])
  })

  it("flags another registry, a lookalike host, a lost hash and a new install script", () => {
    const after = {
      packages: {
        "node_modules/a": { resolved: npm("a-2") },
        "node_modules/b": { resolved: "https://registry.npmjs.org.evil.test/b.tgz", integrity: "z" },
        "node_modules/c": { resolved: npm("c-1"), integrity: "z", hasInstallScript: true },
      },
    }
    expect(rules(lockfileSignals(before, after)).sort()).toEqual([
      "foreign-registry",
      "install-script",
      "missing-integrity",
    ])
  })
})

it("recognizes only files identical to the default branch", () => {
  const tree = [{ type: "blob", path: "a", sha: "1" }]
  const files = [
    { filename: "a", sha: "1", status: "modified" },
    { filename: "a", sha: "2", status: "modified" },
    { filename: "b", sha: "1", status: "added" },
    { filename: "a", sha: "1", status: "removed" },
  ]
  expect(markMerged(files, tree).map((f) => f.merged)).toEqual([true, false, false, false])
})

it("numbers the lines of the new file", () => {
  expect(numberedLines("@@ -1,2 +5,2 @@\n a\n-b\n+c").map((l) => l.line)).toEqual([null, 5, null, 6])
})
