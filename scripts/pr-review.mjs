#!/usr/bin/env node
// Reviews a pull request as data: `analyze` holds no write access, `publish` never sees the pull request content.
import { appendFileSync } from "node:fs"
import { isAlert, isBlocking } from "./pr-review/rules.mjs"
import { LOCKFILE, fileSignals, lockfileSignals } from "./pr-review/signals.mjs"
import { reviewWithModel } from "./pr-review/model.mjs"
import { MARKER, parseReport, render } from "./pr-review/report.mjs"

const env = process.env
const repo = `/repos/${env.GITHUB_REPOSITORY}`
const number = Number(env.PR_NUMBER)
if (!Number.isInteger(number) || number < 1) throw new Error("PR_NUMBER is not a pull request number")

async function github(path, { method = "GET", body, raw = false } = {}) {
  const response = await fetch(`https://api.github.com${path}`, {
    method,
    headers: {
      authorization: `Bearer ${env.GH_TOKEN}`,
      accept: raw ? "application/vnd.github.raw+json" : "application/vnd.github+json",
    },
    body: body && JSON.stringify(body),
    signal: AbortSignal.timeout(30_000),
  })
  if (!response.ok) throw new Error(`GitHub answered ${response.status} to ${method} ${path}`)
  return response.json()
}

async function pages(path) {
  const all = []
  for (let page = 1; ; page += 1) {
    const items = await github(`${path}?per_page=100&page=${page}`)
    all.push(...items)
    if (items.length < 100) return all
  }
}

async function analyze() {
  const pr = await github(`${repo}/pulls/${number}`)
  const files = await pages(`${repo}/pulls/${number}/files`)
  const findings = fileSignals(pr, files)
  if (files.some((f) => f.filename === LOCKFILE && f.status !== "removed")) {
    const read = (ref) => github(`${repo}/contents/${LOCKFILE}?ref=${ref}`, { raw: true })
    try {
      findings.push(...lockfileSignals(await read(pr.base.sha), await read(pr.head.sha)))
    } catch {
      findings.push({ rule: "not-inspected", path: LOCKFILE, line: null })
    }
  }
  const config = { url: env.LLM_URL, model: env.LLM_MODEL, key: env.LLM_API_KEY }
  const model = await reviewWithModel(files, config)
  findings.push(...model.findings)
  const coverage = files.map((file, id) => ({
    path: file.filename,
    added: file.additions,
    removed: file.deletions,
    read: model.read.has(id),
  }))
  findings.sort((a, b) => isAlert(b) - isAlert(a))
  const report = { findings: findings.slice(0, 200), files: coverage }
  const output = `report=${JSON.stringify(report)}\n`
  if (env.GITHUB_OUTPUT) appendFileSync(env.GITHUB_OUTPUT, output)
  else console.log(output)
}

async function publish() {
  const report = parseReport(env.REPORT)
  const body = render(report, env.HEAD_SHA)
  appendFileSync(env.GITHUB_STEP_SUMMARY, body)
  const comments = await pages(`${repo}/issues/${number}/comments`)
  const previous = comments.find((c) => c.user.login === "github-actions[bot]" && c.body.startsWith(MARKER))
  if (previous) await github(`${repo}/issues/comments/${previous.id}`, { method: "PATCH", body: { body } })
  else await github(`${repo}/issues/${number}/comments`, { method: "POST", body: { body } })
  if (report.findings.some(isBlocking)) {
    console.error("Suspicious or partly reviewed changes, see the job summary.")
    process.exitCode = 1
  }
}

const commands = { analyze, publish }
if (!Object.hasOwn(commands, process.argv[2])) throw new Error("usage: pr-review.mjs analyze|publish")
await commands[process.argv[2]]()
