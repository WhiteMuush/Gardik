// Zero-width, bidirectional control and tag characters; emoji joiners are left out on purpose.
const HIDDEN = /[\u00AD\u200B\u200E\u200F\u202A-\u202E\u2060-\u2064\u2066-\u2069\uFEFF\u{E0000}-\u{E007F}]/u
// Dependabot breaks the mentions it quotes with a zero-width space.
const DEFUSED_MENTION = /@\u200B/g
const SENSITIVE =
  /^(\.github|\.githooks|scripts|docker|prisma)\/|^src\/(proxy\.ts|lib\/(auth|sso|rbac)\/)|(^|\/)(Dockerfile|Makefile|\.npmrc|package\.json|[^/]*compose[^/]*\.ya?ml|[^/]*\.config\.[cm]?[jt]s)$/
const TRUSTED = new Set(["OWNER", "MEMBER", "COLLABORATOR"])
const REGISTRY = "https://registry.npmjs.org/"
export const LOCKFILE = "package-lock.json"

export function numberedLines(patch) {
  let line = 0
  return patch.split("\n").map((text) => {
    const hunk = /^@@ -\d+(?:,\d+)? \+(\d+)/.exec(text)
    if (hunk) {
      line = Number(hunk[1]) - 1
      return { line: null, text }
    }
    if (text.startsWith("-") || text.startsWith("\\")) return { line: null, text }
    line += 1
    return { line, text }
  })
}

export function fileSignals(pr, files) {
  const trusted = TRUSTED.has(pr.author_association) || pr.user.login === "dependabot[bot]"
  const findings = []
  const add = (rule, path = null, line = null) => findings.push({ rule, path, line })

  const body = pr.body ?? ""
  const readBody = pr.user.login === "dependabot[bot]" ? body.replace(DEFUSED_MENTION, "@") : body
  if (HIDDEN.test(`${pr.title}\n${readBody}`)) add("hidden-characters")
  if (files.length < pr.changed_files) add("incomplete")
  for (const { filename, previous_filename: previous = "", patch, status, changes } of files) {
    if (HIDDEN.test(filename)) add("hidden-characters", filename)
    const hidden = numberedLines(patch ?? "").find((l) => l.text.startsWith("+") && HIDDEN.test(l.text))
    if (hidden) add("hidden-characters", filename, hidden.line)
    if (!trusted && (SENSITIVE.test(filename) || SENSITIVE.test(previous))) add("sensitive-path", filename)
    const unreadable = patch === undefined && status !== "removed" && !(status === "renamed" && changes === 0)
    if (unreadable && filename !== LOCKFILE) add("not-inspected", filename)
  }
  return findings
}

// A file identical to the default branch was already reviewed there, for example when main is merged into develop.
export function markMerged(files, tree) {
  const blobs = new Map(tree.filter((entry) => entry.type === "blob").map((entry) => [entry.path, entry.sha]))
  return files.map((file) => ({
    ...file,
    merged: file.status !== "removed" && blobs.get(file.filename) === file.sha,
  }))
}

export function lockfileSignals(before, after) {
  const known = before.packages ?? {}
  const findings = new Set()
  for (const [name, entry] of Object.entries(after.packages ?? {})) {
    const old = known[name]
    if (entry.resolved && entry.resolved !== old?.resolved) {
      if (!entry.resolved.startsWith(REGISTRY)) findings.add("foreign-registry")
    }
    if (entry.resolved && !entry.integrity && (old?.integrity || !old)) findings.add("missing-integrity")
    if (name !== "" && entry.hasInstallScript && !old?.hasInstallScript) findings.add("install-script")
  }
  return [...findings].map((rule) => ({ rule, path: LOCKFILE, line: null }))
}
