import { RULES, isAlert } from "./rules.mjs"

export const MARKER = "<!-- gardik-pr-security-review -->"
const MAX_ROWS = 40

// A file name is chosen by the contributor, so anything beyond plain path characters is not repeated.
const safePath = (path) => (/^[\w@.()[\]/ -]{1,200}$/.test(path) ? `\`${path}\`` : "(unusual file name)")
const isCount = (value) => Number.isInteger(value) && value >= 0
const isFinding = ({ rule, path, line }) =>
  Object.hasOwn(RULES, rule) &&
  (path === null || typeof path === "string") &&
  (line === null || Number.isInteger(line))
const isFile = ({ path, added, removed }) => typeof path === "string" && isCount(added) && isCount(removed)

export function parseReport(text) {
  try {
    const { findings, files } = JSON.parse(text)
    if (findings.every(isFinding) && files.every(isFile)) return { findings, files }
  } catch {
    console.error("The analysis produced no usable result.")
  }
  return { findings: [{ rule: "incomplete", path: null, line: null }], files: [] }
}

function table(header, rows) {
  if (rows.length === 0) return []
  const more = rows.length > MAX_ROWS ? ["", `${rows.length - MAX_ROWS} more rows are not listed.`] : []
  return [header, header.replace(/[^|]+/g, "---"), ...rows.slice(0, MAX_ROWS), ...more, ""]
}

// Compares two reports by what they found, ignoring the commit and the file list.
export const findingsKey = (body) =>
  body
    .split("\n")
    .filter((line) => /^\| (\*\*Alert\*\*|Attention) \|/.test(line))
    .join("\n")

export function render({ findings, files }, sha, owner) {
  if (!/^[0-9a-f]{40}$/.test(sha)) throw new Error("invalid commit SHA")
  const sorted = [...findings].sort((a, b) => isAlert(b) - isAlert(a))
  const title = findings.some(isAlert)
    ? "suspicious changes"
    : findings.length
      ? "a human should look closer"
      : "nothing suspicious found"
  const sum = (key) => files.reduce((total, file) => total + file[key], 0)
  const read = files.filter((file) => file.read).length
  return [
    MARKER,
    `### Security review: ${title}`,
    "",
    `Files analyzed: ${files.length} (+${sum("added")} -${sum("removed")} lines), ${read} of them also read by the model.`,
    "",
    ...(findings.length ? [`@${owner}, please look at this before anyone merges it.`, ""] : []),
    ...table("| Level | Where | What |", [...new Set(sorted.map(findingRow))]),
    "<details><summary>File by file</summary>",
    "",
    ...table(
      "| File | Lines | Checked by | Result |",
      files.map((file) => fileRow(file, findings))
    ),
    "</details>",
    "",
    `Commit ${sha}. Automated and fallible: this is not an approval, the maintainer still has to review the change.`,
    "",
  ].join("\n")
}

function findingRow({ rule, path, line }) {
  const [level, text] = RULES[rule]
  const where = path === null ? "Pull request" : `${safePath(path)}${line === null ? "" : ` line ${line}`}`
  return `| ${level === "alert" ? "**Alert**" : "Attention"} | ${where} | ${text} |`
}

function fileRow({ path, added, removed, read, merged }, findings) {
  const own = findings.filter((finding) => finding.path === path)
  const result = own.some(isAlert) ? "**Alert**" : own.length ? "Attention" : "Nothing found"
  const checked = merged ? "Already on the default branch" : read ? "Rules and model" : "Rules only"
  return `| ${safePath(path)} | +${added} -${removed} | ${checked} | ${result} |`
}
