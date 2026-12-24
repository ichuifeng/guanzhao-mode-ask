// 从 market/index.template.json 生成 docs/index.json，
// 自动填当前 HEAD 的 40 位 commit SHA 与提交时间戳，并同步 icons/。
// 用法：node tools/make-index.mjs  （在改完 dsh-plugin 内容并 commit 之后跑）
import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync, copyFileSync, mkdirSync, readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, resolve, join } from 'node:path'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')

const commit = execFileSync('git', ['rev-parse', 'HEAD'], { cwd: ROOT }).toString().trim()
const stamp = execFileSync('git', ['log', '-1', '--format=%ct'], { cwd: ROOT }).toString().trim()

let tpl = readFileSync(join(ROOT, 'market/index.template.json'), 'utf8')
tpl = tpl.replaceAll('<COMMIT_SHA>', commit).replace('"publishTimestamp": 0', `"publishTimestamp": ${stamp}`)

writeFileSync(join(ROOT, 'docs/index.json'), tpl)

const src = join(ROOT, 'market/icons')
const dst = join(ROOT, 'docs/icons')
mkdirSync(dst, { recursive: true })
for (const f of readdirSync(src)) {
  copyFileSync(join(src, f), join(dst, f))
}

console.log(`docs/index.json <- commit ${commit} (${stamp})`)
