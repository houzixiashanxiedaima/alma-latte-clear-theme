const base = '#eff1f5'
const mantle = '#e6e9ef'
const crust = '#dce0e8'
const text = '#4c4f69'
const surface = '#ccd0da'
const border = '#bcc0cc'
const mauve = '#8839ef'
const red = '#d20f39'
const green = '#40a02b'
const yellow = '#df8e1d'
const blue = '#1e66f5'
const pink = '#ea76cb'

const colors = {
  background: base,
  // Alma 以 80% 不透明度绘制模型按钮文字，按钮与正文共用前景色。
  foreground: '#3d405a',
  card: mantle,
  cardForeground: text,
  popover: mantle,
  popoverForeground: '#292d46',
  primary: mauve,
  primaryForeground: base,
  secondary: surface,
  secondaryForeground: text,
  muted: surface,
  mutedForeground: '#353850',
  accent: pink,
  accentForeground: base,
  destructive: red,
  destructiveForeground: base,
  border,
  input: border,
  ring: mauve,
  sidebar: crust,
  sidebarForeground: text,
  sidebarPrimary: mauve,
  sidebarPrimaryForeground: base,
  sidebarAccent: surface,
  sidebarAccentForeground: text,
  sidebarBorder: border,
  sidebarRing: mauve,
  chatUserBg: surface,
  chatUserForeground: text,
  inlineCodeBg: crust,
  inlineCodeFg: '#603594',
  chart1: red,
  chart2: green,
  chart3: yellow,
  chart4: blue,
  chart5: pink,
  syntaxBg: base,
  syntaxFg: text,
  syntaxComment: '#9ca0b0',
  syntaxVariable: red,
  syntaxConstant: '#fe640b',
  syntaxString: green,
  syntaxRegex: pink,
  syntaxFunction: blue,
  syntaxKeyword: mauve,
  syntaxClass: yellow,
  syntaxTag: blue,
  syntaxAttribute: yellow,
  syntaxSelection: surface
}

export function activate({ ui }) {
  return ui.theme.register({
    name: 'latte-clear',
    displayName: 'Catppuccin Latte Clear',
    type: 'light',
    description: '灰蓝气泡、紫色主按钮和深色模型菜单文字。',
    colors
  })
}
