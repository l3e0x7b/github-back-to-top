[English](README.en.md) | **中文**

# GitHub Back to Top

为 GitHub 页面添加「返回顶部」按钮的轻量用户脚本。页面向下滚动一定距离后，按钮将于右下角淡入，点击即可返回页面顶部。

<p align="center">
  <a href="https://greasyfork.org/zh-CN/scripts/587799-github-back-to-top"><img src="https://img.shields.io/badge/version-1.1.0-blue" alt="Version"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-green" alt="License"></a>
</p>

## 功能特性

- **滚动触发**：页面向下滚动超过 300px 后，右下角淡入圆形上箭头按钮；回到顶部附近后自动隐藏。
- **一键回顶**：点击按钮可平滑滚动至页面顶部；若系统启用「减少动态效果」，则改为直接跳转。
- **主题自适应**：自动适配 GitHub 的深色与浅色界面，视觉风格与页面保持一致。
- **站内跳转保持可用**：在仓库页与 Issues、Pull Requests 等页面之间切换后，按钮功能不受影响。
- **适配新版页面结构**：当内容区域在页面内部滚动时，仍能准确判断滚动位置，避免按钮无法显示。
- **不干扰操作**：隐藏状态下不可见、不可点击，且不会进入 Tab 键焦点顺序。
- **轻量无依赖**：不引入第三方依赖，不收集任何数据，亦不发起任何外部网络请求。

## 安装

### 通过 Greasy Fork 安装（推荐）

1. 在浏览器中安装 [Tampermonkey](https://www.tampermonkey.net/) 或 [Violentmonkey](https://violentmonkey.github.io/) 用户脚本管理器。
2. 打开 [GitHub 返回顶部](https://greasyfork.org/zh-CN/scripts/587799)，点击「安装此脚本」。

> [!TIP]
> 脚本发布新版本时将自动更新，无需手动操作。

### 手动安装

1. 同样需先安装用户脚本管理器。
2. 于管理器中新建脚本，将 [`github-back-to-top.user.js`](github-back-to-top.user.js) 的全部内容粘贴并保存；亦可直接将该文件拖入管理器完成安装。

> [!TIP]
> 手动安装的版本不会自动更新，需自行替换文件。

## 兼容性

- **浏览器**：Chrome、Edge、Firefox、Safari 等现代浏览器。
- **脚本管理器**：Tampermonkey、Violentmonkey。
- **站点**：`github.com` 全域，包括仓库页、Issues、Pull Requests、仪表盘与搜索结果等。

## 许可

[MIT](LICENSE) © l3e0x7b
