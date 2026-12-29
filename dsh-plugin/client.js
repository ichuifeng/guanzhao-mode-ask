// guanzhao-mode-ask v2.0.0 浏览器端：在 composer 下方挂「观照」「深照」两个按钮。
// 观照 = /guanzhao（三问，观照输入框里的文本，草稿为空则观照上一条 AI 回复）；
// 深照 = /shenzhao（悟V9.0 短版 ≤300 字，回复「完整」看全部七层）。
// 仅 web 界面可见；iOS 原生界面不运行此文件，请用 /guanzhao、/shenzhao 命令。
window.__ModuleLoader__.load({
  id: 'dsh-guanzhao-mode-ask',
  factory(require) {
    const React = require('react')
    const h = React.createElement

    function makeButton({ command, label, hoverColor, borderColor, title, ariaLabel, order, marginRight }) {
      const Comp = function (props) {
        const { inputActions, useInput } = props
        const [hover, setHover] = React.useState(false)
        const draft = useInput((s) => s.draft) ?? ''

        const onClick = () => {
          const text = (draft || '').trim()
          // 草稿里有文本就照草稿，否则照上一条 AI 回复
          inputActions.setDraft(text ? command + ' ' + text : command)
          inputActions.submit()
        }

        return h('button', {
          type: 'button',
          onClick,
          onMouseEnter: () => setHover(true),
          onMouseLeave: () => setHover(false),
          title,
          'aria-label': ariaLabel,
          style: {
            display: 'inline-flex',
            alignItems: 'center',
            gap: '4px',
            padding: '2px 10px',
            fontSize: '12px',
            lineHeight: '20px',
            color: hover ? hoverColor : '#8a8a8a',
            border: '1px solid ' + borderColor,
            borderRadius: '999px',
            cursor: 'pointer',
            transition: 'color 120ms ease, background 120ms ease, border-color 120ms ease',
            background: hover ? 'rgba(128,128,128,0.10)' : 'transparent',
            marginRight: marginRight,
          },
        },
          h('svg', {
            width: '13', height: '13', viewBox: '0 0 24 24', fill: 'none',
            stroke: 'currentColor', strokeWidth: '1.8',
            strokeLinecap: 'round', strokeLinejoin: 'round',
            style: { display: 'block', flex: 'none' },
          },
            h('path', { d: 'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z' }),
            h('circle', { cx: '12', cy: '12', r: '3' }),
          ),
          label,
        )
      }
      Comp.displayName = 'GuanzhaoButton-' + command.slice(1)
      return { Comp, order }
    }

    const guanzhao = makeButton({
      command: '/guanzhao',
      label: '观照',
      hoverColor: '#b0b0b0',
      borderColor: 'rgba(128,128,128,0.35)',
      title: '观照输入框里的文本：三问照出隐含立场、未言明前提与受益方（草稿为空则观照上一条 AI 回复）',
      ariaLabel: '观照输入框里的文本（草稿为空则观照上一条 AI 回复）',
      order: 5,
      marginRight: '6px',
    })

    const shenzhao = makeButton({
      command: '/shenzhao',
      label: '深照',
      hoverColor: '#c4c4c4',
      borderColor: 'rgba(129,140,248,0.45)',
      title: '深照输入框里的文本：用悟V9.0 框架做短版分析（≤300字，回复「完整」看全部七层）',
      ariaLabel: '深照输入框里的文本（草稿为空则深照上一条 AI 回复）',
      order: 6,
      marginRight: '6px',
    })

    return {
      inject: ['slots'],
      apply(ctx) {
        ctx.slots.inject('conversation.composer.dock', () =>
          ctx.slots.register(
            { name: 'conversation.composer.dock', id: 'guanzhao-mode-ask-guanzhao-button', order: guanzhao.order },
            guanzhao.Comp,
          ),
        )
        ctx.slots.inject('conversation.composer.dock', () =>
          ctx.slots.register(
            { name: 'conversation.composer.dock', id: 'guanzhao-mode-ask-shenzhao-button', order: shenzhao.order },
            shenzhao.Comp,
          ),
        )
      },
    }
  },
})
