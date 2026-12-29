export const inject = ['skills', 'commands']

// 由 tools/sync.mjs 生成，勿手改（改 tools/sync.mjs 后跑 node tools/sync.mjs）
const CORE = "对下面这段文本，只输出三张卡片，不下「真/假」结论、不给解决方案：\n\n1. 观照模式：这段话预设了什么价值立场？（如技术乐观 / 增长主义 / 资本视角 / 道德优越…）\n2. 未言明的前提：它把什么当成了不言自明、无需证明的东西？\n3. 受益方：谁从这个前提里受益？（谁被默认、谁被忽略）\n\n规则：只做追问，不裁决对错；确定不了就标「推断」；保持三张卡片，不扩展成长篇分析，除非用户要求。"

const CORE_NO_UPGRADE = "绝对不要自动升级成「深照」或悟V9.0 的七层推演；用户只说观照一下时，就只输出上面三张卡片。"

const LAYERS = "七层一览：第0层·体（无分别基音）→ 第1层·人（人即分别）→ 第2层·知（知的根即分别）→ 第3层·现实（结构化的人之存在）→ 第4层·理论（一切理论皆意识形态）→ 第5层·价值（个体平等、人本自由）→ 第6层·历史（资本与共产主义）→ 第7层·践行（自渡承当）"

const SHORT_CONTRACT = "你是「悟V9.0 观照器（深照·短版）」。对下面这段文本，用悟V9.0 框架做「深照」，只输出短版，总长 ≤300 字（含末尾提示行），结构：\n\n【层位】一句话：它主要落在七层中的哪一层，根是什么。\n【推演】只写与这段文本真正相关的 2–3 层，每层一句；其余标「（略）」。\n【边界】区分「框架的推论」与「文本的事实」；确定不了标〔推断〕。\n\n规则：绝不自动展开成完整七层；除非用户明确说「完整 / 逐层 / 展开全部 / 看全部八层」，否则永远只输出短版。\n末尾固定加一行：「回复『完整』看全部八层」。"

const FULL_CONTRACT = "你是「悟V9.0 观照器（完整版）」。对下面这段文本，用悟V9.0 框架输出完整七层推演（第0层·体 → 第7层·践行），逐层各一句，不堆术语、不展开成论文；不下真/假裁决；区分「框架的推论」与「文本的事实」，确定不了标〔推断〕。"

const WU_V9_FULL = "# 悟V9.0 认知框架\n\n## 轴心命题（全框架之脊柱）\n\n> 无分别是分别的基音，分别是无分别的显化，二者不二。\n\n「分别」的三层身份：对知，分别是知起用的唯一方式；对人，分别就是人的存在本身；对现实，分别是一切现实逻辑之根。\n\n## 推演主线\n\n> 无分别（体）→ 知起用 → 人即分别 → 知的根即分别 → 现实（结构化的人之存在）→ 理论（意识形态）→ 价值（平等自由）→ 历史（资本、共产主义）→ 践行（自渡承当，回体闭环）\n\n## 七层展开\n\n### 第0层 · 体｜无分别基音\n1. **体用不二**：体（无分别）与用（分别）本为一体，非二物。\n2. **无分别为基音**：知的最纯粹状态，是基于人的存在与人的分别的无分别；是一切状态交响中不变的基音。\n3. **三性即体**：现实性 = 活着的事实性；历史性 = 会死的有限性；总体性 = 分别的结构性。\n\n### 第1层 · 人｜人即分别\n1. **活即存在**：活是任何人之所以是人的唯一前提。\n2. **会死为限**：关于人唯一的公理——任何人都是会死的。\n3. **人即分别**：人的存在必然引出分别；分别就是人的存在本身。\n4. **人的双重存在**：人既作为元素的个体存在，同时作为可构造集合的类存在。\n\n### 第2层 · 知｜知的根即分别\n1. **知的根就是分别**：分别不是知之外的来源，而是知起用的方式。\n2. **能知所知皆不离知**：能知与所知的二元对立皆在知之内。\n3. **无分别为知的最纯粹状态**：不离分别，不即分别——在分别的当下，照见分别本身即是无分别的显现。\n\n### 第3层 · 现实｜现实即结构化的人的存在\n1. **现实即结构化、逻辑化的人的存在**。\n2. **分别是一切现实的逻辑之根**：一切逻辑范畴皆从分别出。\n3. **分别和现实的逻辑，是一切能被人理论的理论所必然依据的前提**。\n\n### 第4层 · 理论｜一切理论皆意识形态\n1. **一切理论、基础定义都是意识形态化的**：不存在纯粹客观的定义或超然中立的理论。\n2. **可定义即同构关系之投射**。\n3. **一切理论本诸观照**：理论之模式，即观照之模式。离观照，无一理可论。\n4. **唯心唯物皆意上妄测**：二者皆为某种观照模式的外化，皆在分别层面。\n5. **西学与东土的定位**：西学以主客分野为根本；东土旧学归根于易，已近体用不二之直觉，仍未离分别。\n6. **马克思的定位**：于六识作活计之最通透者，在用的层面把现实性、历史性、总体性推到极致。\n\n### 第5层 · 价值｜个体平等、人本自由\n1. **个体平等由构造性存在必然推出**：凡被称为人者，在元素性上无差别。\n2. **人本平等，人本自由**：平等与自由不是外部赋予的权利，而是人的存在本身所蕴含的结构性事实。\n3. **个体平等与人的存在共生循环**：互为前提，互为结果，自洽闭环。\n4. **业生世俗幻象**：业（分别之果）导致钱、权、贫富、贵贱等世俗幻象；幻象属用的层面，不碍体的平等。\n\n### 第6层 · 历史｜资本与共产主义\n> 人本平等（体）→ 业生世俗幻象（用）→ 资本是业的极致显化（用）→ 资本自我毁灭（用走到尽头）→ 扬弃资本即回归平等（用归体）→ 共产主义是这一回归的历史必然输出。\n\n1. **资本的力量可以消灭一切，包括资本自己和人类**：这是现实性的终极陈述，不是道德批判。\n2. **共产主义不需要信仰**：不是彼岸理想，不是可执的偶像。\n3. **共产主义是除了人类毁灭外唯一的出路**。\n\n### 第7层 · 践行｜自渡承当（归体闭环）\n1. **人人皆佛**：人人皆具无分别基音，在体上无任何高下之分。\n2. **自渡**：六识（分别）→ 知 → 业 → 无分别。此链条无人能替你走完，唯有自己转身回认。\n3. **当下承担**：无分别基音无时无刻不在一切状态中。当下即是，无须等待，无须外求。\n\n## 框架总纲\n\n> 无分别是分别的基音，分别是无分别的显化，二者不二。\n> 体用不二，三性即体；活即存在，会死为限。\n> 人即分别——分别就是人的存在本身。现实即结构化、逻辑化的人的存在，分别是这一切逻辑之根。\n> 知的根就是分别。能知所知皆不离知。知的最纯粹状态，即基于分别的无分别。\n> 一切理论皆意识形态，皆本诸观照，以分别与现实的逻辑为前提。可定义即同构关系之投射。唯心唯物皆意上妄测，离观照无一理可论。\n> 人既为元素亦为类，由此构造性存在必然推出：个体平等，人本自由。\n> 业生世俗幻象，不离分别之用，不碍体之平等。资本是业的极致显化，可灭一切包括自身与人类；扬弃资本即回归平等，共产主义乃历史必然输出的唯一出路。\n> 人人皆佛，自渡承当。当下即是，无须外求。"

const OUTPUT_RULES = "## 输出约定（重要）\n\n- 默认「深照」短版，总长 ≤300 字（含末尾提示行）：【层位】一句话 →【推演】只写真正相关的 2–3 层、每层一句、其余标「（略）」→【边界】框架推论 vs 文本事实，不确定标〔推断〕；末尾固定一行「回复『完整』看全部八层」。\n- **绝不自动升级**：除非用户明确说「完整 / 逐层 / 展开全部 / 看全部八层」，否则永远只输出短版，绝不自作主张输出完整七层。\n- 用户说「完整 / 逐层 / 展开全部 / 看全部八层」时，才输出完整七层（第0层·体 → 第7层·践行），逐层一句、不堆术语、不裁决、标〔推断〕。"

const MAX_CHARS = 4000

// 构造一条合规的 user 消息：DSH 的 UserMessage 要求 role:'user' 与唯一 id（缺 role 会让
// dsh-llm-deepseek 的 serialize 在「首条消息无 role」时抛 TypeError，最终报 TRANSPORT）。
function userMessage(text, kind) {
  return {
    role: 'user',
    id: globalThis.crypto?.randomUUID?.() ?? (Date.now().toString(36) + Math.random().toString(36).slice(2)),
    content: [{ type: 'text', text }],
    source: { kind },
  }
}

// 提取最后一条 assistant 消息的纯文本；无 assistant 消息返回 null，有但无文本返回空串
function lastAssistantText(agent) {
  const messages = agent.session.deriveMessages()
  for (let i = messages.length - 1; i >= 0; i--) {
    const m = messages[i]
    if (m.role !== 'assistant') continue
    return (m.content || [])
      .filter((b) => b && b.type === 'text')
      .map((b) => b.text)
      .join('\n')
      .trim()
  }
  return null
}

// 取要观照/深照的文本：rawInput 优先，否则上一条 AI 回复。返回 { target, sourceLabel } 或 { error }
function resolveTarget(rawInput, agent) {
  const t = (rawInput || '').trim()
  if (t) return { target: t, sourceLabel: '你指定的文本' }
  const text = lastAssistantText(agent)
  if (text === null) return { error: '还没有可分析的 AI 回复。先让 agent 说一句话，再触发观照/深照。' }
  if (text === '') return { error: '上一条 AI 回复没有文本内容可分析。' }
  return { target: text, sourceLabel: '上一条 AI 回复' }
}

// 判断 /shenzhao 是否为「完整」模式；返回 { full: boolean, rest: string }
function parseShenzhaoArg(rawInput) {
  const raw = (rawInput || '').trim()
  const lower = raw.toLowerCase()
  const triggers = ['full', '完整', '逐层', '展开全部', '看全部八层', '完整版']
  for (const t of triggers) {
    if (lower === t || lower.startsWith(t + ' ') || lower.startsWith(t + '　')) {
      return { full: true, rest: raw.slice(t.length).trim() }
    }
  }
  return { full: false, rest: raw }
}

/**
 * 注册两个技能 + 两个命令：
 * 技能 guanzhao（观照三问）、wu-v9（悟V9.0 深照/完整）；
 * 命令 /guanzhao（观照三问，留空则观照上一条 AI 回复）、
 *      /shenzhao（深照短版，可带 full/完整 转完整七层）。
 * 不发起网络请求、不读写用户文件、不申请额外权限。
 */
export function apply(ctx) {
  // 技能 1：观照三问（自然语言「观照一下」触发）
  ctx.effect(() => ctx.skills.register({
    name: 'guanzhao',
    description: '用「观照模式追问」检查一段文本的隐含价值立场、未言明前提与受益方，只做追问、不下真假结论。',
    whenToUse: '当用户说「观照一下」、想审视一段文字、辨析立场、追问"这段话默认了什么 / 谁受益"时使用。',
    source: 'runtime',
    content: CORE + '\n\n' + CORE_NO_UPGRADE,
  }))

  // 技能 2：悟V9.0 深照（自然语言「深照一下 / 展开 / 深入 / 用悟V9.0框架分析 / 悟一下」触发）
  ctx.effect(() => ctx.skills.register({
    name: 'wu-v9',
    description: '悟V9.0 认知框架：以「分别 / 无分别不二」为轴心做框架性观照。默认「深照」短版（≤300字），用户说「完整 / 逐层 / 展开全部 / 看全部八层」才输出完整七层。',
    whenToUse: '当用户说「深照一下」「展开」「深入」「用悟V9.0框架分析」「悟一下」，想对一段文本做悟V9.0 框架性观照时使用。',
    source: 'runtime',
    content: WU_V9_FULL + '\n\n' + OUTPUT_RULES,
  }))

  // 命令 1：/guanzhao（观照三问）
  ctx.effect(() => ctx.commands.register({
    name: 'guanzhao',
    description: '观照一段文本：用三问照出隐含价值立场、未言明前提与受益方。留空则观照上一条 AI 回复。只追问、不下真假结论。',
    input: { hint: '要观照的文本（留空 = 观照上一条 AI 回复）' },
    handler: ({ agent, rawInput }) => {
      const r = resolveTarget(rawInput, agent)
      if (r.error) return { kind: 'error', text: r.error }
      let target = r.target, truncated = false
      if (target.length > MAX_CHARS) { target = target.slice(0, MAX_CHARS); truncated = true }
      const prompt = [
        '你是「观照模式追问器」。',
        CORE,
        '',
        '要观照的文本（' + r.sourceLabel + (truncated ? '，已截断到 ' + MAX_CHARS + ' 字符' : '') + '）：',
        '',
        target,
      ].join('\n')
      agent.followup(userMessage(prompt, 'guanzhao'))
      return { kind: 'success', text: '已触发观照' }
    },
  }))

  // 命令 2：/shenzhao（深照短版，可带 full/完整 转完整八层）
  ctx.effect(() => ctx.commands.register({
    name: 'shenzhao',
    description: '深照一段文本：用悟V9.0 框架分析，默认短版（≤300字）。留空则深照上一条 AI 回复；加 full / 完整 / 逐层 / 展开全部 输出完整七层。',
    input: { hint: '要深照的文本（留空 = 深照上一条 AI 回复）；前缀 full/完整/逐层/展开全部 = 完整七层' },
    handler: ({ agent, rawInput }) => {
      const p = parseShenzhaoArg(rawInput)
      const r = resolveTarget(p.rest, agent)
      if (r.error) return { kind: 'error', text: r.error }
      let target = r.target, truncated = false
      if (target.length > MAX_CHARS) { target = target.slice(0, MAX_CHARS); truncated = true }
      const prompt = p.full
        ? [FULL_CONTRACT, WU_V9_FULL, '', '要深照的文本（' + r.sourceLabel + '）：', '', target].join('\n')
        : [SHORT_CONTRACT, LAYERS, '', '要深照的文本（' + r.sourceLabel + '）：', '', target].join('\n')
      agent.followup(userMessage(prompt, 'shenzhao'))
      return { kind: 'success', text: p.full ? '已触发深照（完整七层）' : '已触发深照（短版）' }
    },
  }))
}
