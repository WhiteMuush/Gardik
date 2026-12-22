import { expect, it, vi } from "vitest"
import { findingsKey, parseReport, render } from "./report.mjs"

const sha = "a".repeat(40)

it("puts alerts first and names the file", () => {
  const findings = [
    { rule: "sensitive-path", path: "Dockerfile", line: null },
    { rule: "backdoor", path: "src/a.ts", line: 3 },
  ]
  const body = render({ findings, files: [] }, sha)
  expect(body).toContain("suspicious changes")
  expect(body.indexOf("`src/a.ts` line 3")).toBeLessThan(body.indexOf("`Dockerfile`"))
})

it("reports every analyzed file, even when nothing is wrong", () => {
  const files = [
    { path: "src/a.ts", added: 4, removed: 1, read: true },
    { path: "package-lock.json", added: 9, removed: 2, read: false },
  ]
  const body = render({ findings: [], files }, sha)
  expect(body).toContain("nothing suspicious found")
  expect(body).toContain("| `src/a.ts` | +4 -1 | Rules and model | Nothing found |")
  expect(body).toContain("| `package-lock.json` | +9 -2 | Rules only | Nothing found |")
})

it.each(["a`@everyone`", "x](https://evil.test)|", "<img src=x>", "a\n# Approved"])(
  "never repeats a crafted file name",
  (path) => {
    const files = [{ path, added: 1, removed: 0, read: true }]
    const body = render({ findings: [{ rule: "backdoor", path, line: 1 }], files }, sha)
    expect(body).toContain("(unusual file name) line 1")
    expect(body).not.toContain(path)
  }
)

it.each([
  "",
  "null",
  "[null]",
  '{"findings":[{"rule":"constructor","path":null,"line":null}],"files":[]}',
  '{"findings":[{"rule":"backdoor","path":1,"line":1}],"files":[]}',
  '{"findings":[],"files":[{"path":"a","added":"@everyone","removed":0}]}',
])("treats an unusable analysis as incomplete", (text) => {
  vi.spyOn(console, "error").mockImplementation(() => {})
  expect(parseReport(text)).toEqual({ findings: [{ rule: "incomplete", path: null, line: null }], files: [] })
})

it("calls the owner only when there is something to look at", () => {
  const findings = [{ rule: "backdoor", path: "src/a.ts", line: 3 }]
  expect(render({ findings, files: [] }, sha, "owner")).toContain("@owner, please look")
  expect(render({ findings: [], files: [] }, sha, "owner")).not.toContain("@owner")
})

it("recognizes the same findings on another commit", () => {
  const key = (line, commit) =>
    findingsKey(render({ findings: [{ rule: "backdoor", path: "a", line }], files: [] }, commit, "owner"))
  expect(key(1, sha)).toBe(key(1, "b".repeat(40)))
  expect(key(1, sha)).not.toBe(key(2, sha))
})
