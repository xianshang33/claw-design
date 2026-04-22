# Claw Design

[English](README.md)

Claw Design 是一个平台中立的设计 artifact skill，灵感来自 Claude Design 风格的工作流。它可以把 brief、截图、文档、源素材和设计系统上下文，转成经过验证的设计产物：HTML 原型、视觉探索、展示页、演示型页面、动画式 HTML、导出包和工程交接包。

这是一个独立开源项目，和 Anthropic 或 Claude 没有关联。

## 从截图到 Artifact

输入：

```text
/claw-design 根据参考图片设计一个展示网站。
```

输出：

<table>
  <tr>
    <th>参考截图</th>
    <th>生成结果</th>
    <th>移动端验证</th>
  </tr>
  <tr>
    <td><img src="examples/creative-showcase/screenshots/reference.png" alt="作为视觉输入的参考截图"></td>
    <td><img src="examples/creative-showcase/screenshots/desktop-gallery-preview.png" alt="生成的创意展示网站"></td>
    <td><img src="examples/creative-showcase/screenshots/mobile-gallery-preview.png" alt="生成结果的移动端验证截图"></td>
  </tr>
</table>

## 为什么需要它

很多设计类 prompt 会停在“生成一个看起来不错的初稿”。Claw Design 会把任务推进成完整的交付流程：

```text
intake -> artifact contract -> plan -> build -> preview -> verify/fix -> export -> handoff
```

这个 skill 默认使用 Agent Harness 工作流。中小任务走轻量 harness；更大、更复杂或风险更高的任务，可以升级成完整的分线规划、验证和 handoff 流程。

## 安装

把 skill 目录复制到你的 agent skills 目录：

```bash
cp -R skills/claw-design ~/.codex/skills/claw-design
```

或者 clone 这个仓库，并让兼容 skill 的 agent 指向：

```text
skills/claw-design
```

## 使用

```text
/claw-design Create a verified design artifact from my brief and source materials.
```

示例：

```text
/claw-design Design a showcase website from the reference image.
```

## 可以生成什么

- HTML 原型
- 视觉探索
- Landing page 和展示网站
- Deck / 固定尺寸演示产物
- 动画式 HTML 页面
- 可调节的设计变体
- 导出包
- 工程实现 handoff 包

## Demo

本地打开 Creative Showcase demo：

```text
examples/creative-showcase/index.html
```

这个示例把参考图转译成了一个原创的创意展示网站，包含顶部分类导航、左侧工具栏、瀑布流视觉卡片、创作者元信息、分类筛选、密度/专注模式调节和收藏交互。

## 仓库结构

```text
.
├── skills/
│   └── claw-design/
│       ├── SKILL.md
│       ├── references/
│       ├── scripts/
│       ├── agents/
│       └── assets/
├── examples/
│   └── creative-showcase/
├── README.md
├── README.zh-CN.md
├── CHANGELOG.md
├── CONTRIBUTING.md
└── LICENSE
```

skill 本体位于 `skills/claw-design/`，并保持自包含。运行时生成的 `.da/` 目录不应该提交到仓库。

## Contract Check

验证示例 artifact contract：

```bash
node skills/claw-design/scripts/check_artifact_contract.mjs examples/creative-showcase/contract.json
```

## License

MIT
