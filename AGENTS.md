# AGENTS.md

## Project Overview

- 项目名称：GitHub Back to Top
- 项目用途：为 `github.com` 页面添加「返回顶部」悬浮按钮的轻量用户脚本，面向使用 Tampermonkey / Violentmonkey 的 GitHub 用户。核心功能：页面向下滚动超过 300px 后右下角淡入圆形上箭头按钮，点击平滑回顶；自动适配深浅主题、兼容仓库页内层滚动容器与 Turbo 站内软导航。

## Tech Stack

- Language/Framework：纯 JavaScript（ES2020+），单文件用户脚本（`*.user.js`），无框架、无构建步骤
- Package Manager：无（不依赖任何包管理器）
- Key Dependencies：无第三方依赖；运行环境为浏览器 DOM API + GitHub 页面特性（`turbo:load` / `turbo:render` 事件、`--color-*` 主题变量、内层滚动容器）
- 技术栈发生变化时，应同步更新本节，确保与实际项目一致。

## Common Commands

本项目无开发、构建、测试脚本，常用操作如下：

- Install：无（无需安装依赖）
- Development：在浏览器用户脚本管理器中安装 `github-back-to-top.user.js`，修改后在 `https://github.com/*` 页面刷新验证
- Build：无（单文件脚本，无需构建）
- Single Test：无自动化测试；手动在 GitHub 仓库页（内层滚动）、仪表盘（window 滚动）、深/浅主题、Issues/PR 间跳转等场景验证
- Full Test：无自动化测试（同上手动验证）
- Type Check：无（纯 JS，无类型检查配置）
- Lint：无（无 lint/format 配置）
- 开发、测试、构建等命令发生变化时，应同步更新本节。

## Development Constraints

- 保持单文件、零依赖：全部逻辑位于 `github-back-to-top.user.js`，不得引入构建工具、打包器或第三方库。
- 不得简化跨滚动容器与 Turbo 兼容逻辑：按钮需同时适配 `window` 滚动与 GitHub 仓库页内层滚动容器，并监听 `turbo:load` / `turbo:render`、`pageshow`、`load` 做重新挂载。
- 样式与主题：基础颜色写在按钮内联样式中（以在 Turbo 替换 `<head>` 后存活），悬停样式放在注入的 `<style>` 中并用 `!important` 覆盖内联值；不得把基础颜色挪回样式表。
- 按钮挂载点必须为 `document.body`（以继承 GitHub 的 `--color-*` 主题变量），不得挂到 `<html>`。
- 隐藏态需保持 `opacity`、`visibility`、`pointerEvents` 同步切换，确保隐藏按钮不可点击、不可 Tab 聚焦。
- 尊重 `prefers-reduced-motion: reduce`：切换到「直接跳转」并禁用过渡动画。
- 元数据修改：脚本头部 `@version` 需与 `README.md`、`README.en.md` 中的版本徽章同步；`@match`、`@grant`、`@run-at` 等元信息不得随意变更。
- 安装新依赖或替换核心运行方式前必须获得用户确认（原则上不应发生）。
- 新增约束应基于实际项目需求，避免泛化或不必要的规则。
- 及时清理过时、重复或相互冲突的约束。

## Architecture Boundaries

- `github-back-to-top.user.js`：唯一的实现文件，包含脚本元数据块与 IIFE 内的全部逻辑（滚动位置检测 `isMainScroller` / `getScrollY`、按钮显隐 `toggleBtn`、回顶 `scrollToTop`、样式 `createStyle`、按钮创建 `createButton`、挂载与重挂 `ensureMounted`、导航处理 `handleNavigation`、初始化 `init`）
- `README.md`：中文说明文档（功能、安装、兼容性、许可）
- `README.en.md`：英文说明文档，与中文版内容保持同步
- `LICENSE`：MIT 许可证
- `AGENTS.md`：本文件，给 AI 协作者的项目约定
- 脚本逻辑不得拆分为多文件或引入模块系统（因 `@grant none` 且无构建，需保持可直接粘贴安装的单文件形态）
- 文档（中英文 README）之间不得出现功能与版本信息不一致
- 项目架构、目录结构或模块职责发生变化时，应同步更新本节。

## Development Guidelines

- 优先复用现有组件、工具函数和业务逻辑。
- 遵循项目现有代码风格和命名规范（单引号、2 空格缩进、分号、箭头函数、`const` 优先、IIFE 包裹）。
- 优先采用最小化修改，避免无关重构。
- 不引入不必要的依赖。
- 保持代码简单、清晰、可维护。
- 尽可能使用明确的类型定义，避免绕过类型检查（本项目为纯 JS，需以清晰的 JSDoc/命名与注释弥补）。
- 对非直观的兼容性处理（如 Turbo `head` 替换、内层滚动容器、滚动偏移迁移）保留解释性注释。
- 发现 AI 在开发过程中重复犯错时，应评估是否需要将相关经验沉淀为长期有效的开发规范。

## Security Constraints

- 不得将密钥、Token、密码等敏感信息提交到代码仓库。
- 不得擅自覆盖用户未提交的代码修改。
- 不得擅自执行破坏性数据库操作。
- 不得引入外部网络请求、数据收集或第三方脚本加载（脚本应保持零网络请求）。
- 未经确认不得执行 Git commit、push、reset 等操作。

## Completion Criteria

- 改动后必须运行相关测试和检查命令（本项目无自动化命令，须在 GitHub 页面手动验证关键场景）。
- 测试未通过不得宣称完成。
- 检查是否引入无关修改或破坏现有功能。
- 遇到重大需求歧义或架构决策时，停下来向用户确认。
- 涉及技术栈、架构、开发命令或规范变化时，应同步更新 AGENTS.md 中的相关内容。
- 最终说明修改内容、涉及文件、测试结果及遗留问题。
- 开发前应制定任务计划，明确开发步骤、测试范围及验收标准。
- 测试未执行、被跳过或因环境问题无法完成时，必须如实记录原因，不得视为测试通过。
