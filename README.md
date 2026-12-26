# Catppuccin Latte Clear for Alma

一款适用于 [Alma 桌面端](https://alma.now/) 的社区浅色主题。保留 [Catppuccin Latte](https://catppuccin.com/palette/) 的浅灰蓝背景、灰蓝消息气泡和紫色主按钮，加深模型名称和菜单说明。行内代码使用灰蓝底和深紫色文字。

![模型菜单配色示意图，左侧为 Latte 原版，右侧为 Latte Clear](preview.svg)

## 安装

1. 在 Alma 打开「设置 → 插件 → 安装」，选择 GitHub URL。
2. 粘贴下方仓库地址，完成安装并启用 **Latte Clear Theme**。
3. 打开「设置 → 配色方案」，在浅色主题中选择 **Catppuccin Latte Clear**。使用跟随系统模式时，系统进入浅色模式后生效。

```text
https://github.com/houzixiashanxiedaima/alma-latte-clear-theme
```

插件独立运行，无需安装其他主题、构建依赖或授予额外权限。已在 Windows 的 Alma 0.4.3085 上测试。

## 可读性

Alma 的输入框模型名称和聊天正文共用前景色，模型名称按 80% 不透明度显示。Latte Clear 将前景色从 `#4C4F69` 调整为 `#3D405A`，同时加深菜单中的模型名称和辅助文字。

| 位置 | Latte 原版 | Latte Clear |
| --- | ---: | ---: |
| 正文 | 7.06∶1 | 8.93∶1 |
| 输入框模型名称 | 4.36∶1 | 5.20∶1 |
| 菜单说明 | 2.92∶1 | 5.49∶1 |
| 选中行说明 | 2.63∶1 | 4.99∶1 |

上图使用示例名称。表中数值根据 Alma Team 的紫色版 Latte 与本插件的色值计算，计入[模型按钮](https://github.com/yetone/alma/blob/4b87b989214b4188ba57dc8e6aab3561c23be915/desktop-native/internal/app/composer.go#L676)和[模型菜单](https://github.com/yetone/alma/blob/4b87b989214b4188ba57dc8e6aab3561c23be915/desktop-native/internal/app/composer_model.go#L738-L795)的透明度。

## 署名

本项目由社区独立维护。配色参考 Catppuccin Latte 和 Alma Team 的 Catppuccin 主题插件，相关声明见[第三方许可](THIRD_PARTY_NOTICES.md)。
