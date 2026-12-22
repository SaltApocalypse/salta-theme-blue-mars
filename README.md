# @salta/theme-blue-mars

Blue Mars 终端风格的 React 19 组件库。基于 TypeScript、CSS Modules 和 lucide-react，独立于游戏、内容表、存档与三维渲染。演示页使用内存中的示例，资源示例只用本地图形。

## 安装

在 React 19 项目中安装 React DOM 19 和 lucide-react，使用 Git 标签固定组件库版本。

```sh
pnpm add github:SaltApocalypse/salta-theme-blue-mars#v0.2.0
```

Git 仓库包含源码、预编译模块、类型声明和样式。使用预编译模块时需显式引入样式。

```tsx
import { Theme, Button } from '@salta/theme-blue-mars/dist'
import '@salta/theme-blue-mars/style.css'
```

## 本地使用

在此目录执行。当前使用 Node.js 24、pnpm 11。

```sh
pnpm install --frozen-lockfile
pnpm dev
```

打开 [UI Gallery](http://localhost:5175/)。按 `/` 搜索组件名，Enter 打开第一个匹配。每页有独立的 URL 和导入示例。[按钮试验区](http://localhost:5175/#buttons)可以预览样式、大小、图标、禁用和加载状态，点击 Copy 复制当前 JSX。Reduce motion 只影响当前预览。

| 命令 | 用途 |
| --- | --- |
| `pnpm typecheck` | 检查组件、示例和测试的静态类型 |
| `pnpm build` | 构建 ES 模块、声明文件和 theme.css，输出到 dist |
| `pnpm build:gallery` | 构建可放在子路径下的独立示例站，输出到 gallery-dist |
| `pnpm test` | 构建库和 Gallery，用 Chromium 在临时 5181 端口验证预览和交互 |

需要浏览器时可用 `pnpm exec playwright install chromium`，也可以用 GALLERY_CHROMIUM 指定已有的可执行文件。游戏开发、Gallery、各自生产构建互不依赖运行中的服务。

## 接入

默认入口是 TSX 源码，由宿主的 Vite 处理样式与热更新。也可将两个仓库放在同一父目录，在宿主的 package.json 中使用 `link:../salta-theme-blue-mars`。开发联调时通过 Vite 的 `resolve.dedupe` 保持单份 React 和 React DOM。

```tsx
import { Theme, Button, ActionRow, SectionLabel } from '@salta/theme-blue-mars'

export function Example({ open, close }: { open: () => void; close: () => void }) {
  return (
    <Theme>
      <ActionRow label="Actions">
        <SectionLabel>Actions</SectionLabel>
        <Button onClick={close}>Cancel</Button>
        <Button variant="secondary" onClick={open}>Open market</Button>
      </ActionRow>
    </Theme>
  )
}
```

已有预编译产物的宿主也可选用 `@salta/theme-blue-mars/dist` 和 `@salta/theme-blue-mars/style.css` 两个入口。不要在同一页面混用源码和预编译版。纯设计变量引用从 `@salta/theme-blue-mars/tokens` 导入。

## 组件索引

| 示例 | 组件 | 使用说明 |
| --- | --- | --- |
| [按钮](http://localhost:5175/#buttons) | Button、ToolButton、Tooltip | 原生按钮属性、ref 和图标子元素可透传。默认 type 为 button。loading 会阻止重复点击。ToolButton 的 label 提供读屏名称，tip 提供提示。 |
| [输入与选择](http://localhost:5175/#fields) | Field、Input、Select、FileButton、Dropdown、InlineEdit、CopyField | Field 负责排版。为输入提供 label 或 aria-label。Dropdown 通过 action 区分可用项，支持方向键和 Esc。InlineEdit 只在确认后调用 save。CopyField 可传 plain 显示单行文本，复制成功后对勾保留 2 秒。 |
| [数值控件](http://localhost:5175/#switches) | Switch、Slider | 宿主提供 on 或 value 与 set。Slider 可指定 min、max 和 step。 |
| [窗口](http://localhost:5175/#windows) | WindowFrame、Modal、Panel | WindowFrame 支持拖动、层叠与焦点恢复。可在顶栏标 data-window-boundary 限制拖动。使用 focusWindow 聚焦已打开的窗口。Modal 使用原生 dialog。 |
| [漫游式引导](http://localhost:5175/#tour) | Tour、TourHint | TourHint 使用 step、label 和可选 progress 高亮可操作目标，由页面根据实际交互切换步骤。Tour 挂载时打开。steps 的每步提供 title、description、可选的 target 元素读取函数及 placement。缺少目标时居中。方向键切换，Esc 跳过。onClose 收到 skip 或 finish，宿主负责卸载。label 与 labels 可覆盖标题和操作文案。 |
| [抽屉](http://localhost:5175/#drawers) | Drawer、SlideUp | Drawer 在相对定位容器内贴右，宿主管理显示、下层 inert 和焦点。SlideUp 管理自身展开状态。 |
| [标签页](http://localhost:5175/#tabs) | TabRail、SectionLabel | active 和 onChange 受控。保留未激活页及其草稿，页面 ID 在实例间隔离。side 指定标签方向，dock 开启可收起的图标栏。外层提供可分配高度。 |
| [卡片和桌面](http://localhost:5175/#lists) | ExpandableCard、SelectionCard、ShortcutGrid、StatusIcon、Choice、Disclosure | 卡片支持自定义图像、标题、详情。SelectionCard 由 selected 控制右侧勾选标记，宿主维护多选集合和限制。快捷方式网格按行编号，从 0 开始。宿主决定 allowed，接收 onMove 后选择是否持久化。 |
| [进度](http://localhost:5175/#readouts) | Progress、IconMeter、Timeline、LoadingBar、Facts | 进度、分数图标与逐段时间轴。段落提示和颜色由调用者提供。 |
| [提示与日志](http://localhost:5175/#feedback) | Badge、Kbd、HintGroup、Hint、LogList、Toast、Alert | Kbd 使用原生 kbd 标签，每个按键独立显示。请在宿主中处理快捷键。同一组内用 HintGroup 承载 Hint。滚动容器可标 data-tip-scroll。日志传入稳定 ID、时间、文本和语义色。LogList 可传 reveal 控制逐条上滑入场，paused 等待切屏，running 播放。 |
| [格子](http://localhost:5175/#grid) | CellGrid、FallbackImage | 控制行列与图片失败回退。物品布局和资源来源由调用者提供。 |
| [工具栏和图例](http://localhost:5175/#layout) | Toolbar、ActionRow、Legend、InfoCard | 图例接受图标、名称、颜色和说明。信息卡在相对定位的父容器中显示。 |
| [主题](http://localhost:5175/#theme) | Theme | 根节点提供变量、动效、滚动条、焦点和语义色。可传 reduced，系统减少动态效果设置也会生效。 |

按钮的 `variant` 支持 default、primary、secondary、danger、ghost、outline、success。primary 用于最终提交，secondary 用于市场进入和 Hire，success 搭配 confirming 显示二次确认。是否进入确认状态、点击后执行什么操作由调用者决定。sm、md、lg 的单行基准高度依次为 30、38、48 px。同一尺寸下，文字与图标相同时切换 variant 保持宽高一致。block 控制是否占满宽度。使用 aria-pressed 表示已切换状态。

## TabRail 停靠

`side` 指定标签位于面板左侧（默认）或右侧。宿主负责定位和分配高度。省略 `dock` 时面板保持展开。传入 `dock` 后，`heading` 作为标题内容与关闭按钮并排展示，页签显示图标并使用 `label` 作为读屏名称。用稳定的 `id` 区分各页，切换语言时可以保留草稿。

`dock.edge` 决定图标栏收起时靠哪一边，以及把手、动画和触屏手势的方向，默认跟随 `side`。例如面板停靠在左侧且标签在右侧时，使用 `edge: 'left'` 和 `side="right"`。`dock.decorated` 可在停靠模式下启用标准的斜纹、刻度线和十字标记，默认关闭。

```tsx
<TabRail
  label="编辑器"
  side="right"
  dock={{ edge: 'left', decorated: true, autoHide: true, openLabel: '展开编辑器', closeLabel: '关闭' }}
  heading={<h2>编辑器</h2>}
  tabs={tabs}
  active={active}
  onChange={setActive}
/>
```

鼠标悬停预览，点击固定，点击外部或按 Esc 收起。默认收起后保留图标栏，`autoHide: true` 时只保留边缘把手。触屏可点按或向内滑动展开，向外滑动收起。键盘可用 Enter 或空格打开把手，方向键和 Home、End 切换页签。组件遵循主题和系统的减少动态效果偏好。

## 添加组件

1. 在 src 中按职责选择现有模块或新增 TSX 与同名 CSS Module。复用主题变量、可访问名称和焦点行为。按状态和回调设计接口，不导入宿主的 store、规则或数据。
2. 在 src/index.ts 导出组件与公共类型。新增颜色同时检查 theme.module.css 和 tokens.ts。
3. 在 gallery/catalog.tsx 的 catalog 中加入示例或扩充已有分类。每项提供稳定 id、分组、标题、图标、说明、components 和 render。搜索、导航和导入代码由登记信息生成。
4. 在 tests/gallery.spec.ts 加入对应交互断言。运行 pnpm test。覆盖检查读取构建产物的大写组件导出，要求每个名字都在预览目录登记。接入游戏后再从游戏目录运行回归。

发布新标签前运行 `pnpm test` 并将更新后的 `dist/` 与源码一起提交。Gallery 产物仅用于预览。`private: true` 用于防止误发到 npm。

## 交互动效

内容从右侧进入，焦点线向左展开。Drawer 的内容区及 Dropdown 弹层自带入场动效。在 `<Theme>` 内，可在现有元素上使用以下属性。开启系统减少动态效果时，内容直接显示。

| 属性 | 用途 |
| --- | --- |
| `data-salta-motion="content"` | 内容挂载或切换 |
| `data-salta-motion="media"` | 图片加载完成后淡入 |
| `data-salta-motion="focus"` | 用于静止时透明的水平焦点线 |
| `data-salta-motion="indicator"` | 选中标记纵向展开 |

```tsx
<div key={pageId} data-salta-motion="content">{description}</div>
<img src={url} data-salta-motion={loaded ? 'media' : undefined} alt={title} />
```

仅为需要重新入场的展示内容设置 `key`。输入框、播放器和 iframe 等需要保留状态的元素应保持挂载。
