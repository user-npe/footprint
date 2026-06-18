# 足迹地图 — 行程轨迹可视化

## 项目概述

纯前端项目。以中国地图为中心的行程轨迹可视化，展示从常居城市上海出发，连接国内及日本多个城市的旅行轨迹网络。

---

## 需求描述

### 核心功能

1. **地图展示**：以中国地图为中心，覆盖中国全境及日本区域
2. **常居城市标记**：上海作为常住城市，使用特殊标记（如星形、光晕图标）
3. **旅行城市标记**：展示国内旅行城市和日本旅行城市，使用冷色调区分
4. **行程轨迹连线**：城市间以弧线连接，展示路线关系
5. **轨迹动效**：连线支持流动动画，直观展示行程方向
6. **交互能力**：支持缩放、拖拽，点击城市标记可查看详情
7. **图例说明**：区分常住城市、国内旅行城市、日本旅行城市

### UI 设计风格

- **简约风格**：去除多余装饰，只保留核心地图元素和信息
- **冷色调**：深色地图底 + 冰蓝/青蓝轨迹线 + 冷白标记
- **暗色主题**：整体深色背景，地图使用暗色瓦片，视觉沉浸

### 冷色调色板

| 用途 | 色值 | 说明 |
|------|------|------|
| 页面背景 | `#1a1f2e` | 深蓝灰 |
| 地图底色 | `#0f1923` | 更深的蓝黑 |
| 轨迹线（国内） | `#5eead4` | 冰青 |
| 轨迹线（国际） | `#7dd3fc` | 天蓝 |
| 常居城市标记 | `#e0f2fe` 外发光 | 冷白光晕 |
| 国内城市标记 | `#2dd4bf` | 青绿 |
| 日本城市标记 | `#a78bfa` | 冷紫 |
| 图例/文字 | `#94a3b8` | 冷灰蓝 |

---

## 城市与路线数据

### 城市列表

| 城市 | 所属 | 坐标 (lat, lng) WGS-84 |
|------|------|------------------------|
| 上海 | 中国·常住 | 31.2304, 121.4737 |
| 北京 | 中国 | 39.9042, 116.4074 |
| 广州 | 中国 | 23.1291, 113.2644 |
| 汕头 | 中国 | 23.3541, 116.6820 |
| 南京 | 中国 | 32.0603, 118.7969 |
| 义乌 | 中国 | 29.3067, 120.0751 |
| 太原 | 中国 | 37.8706, 112.5489 |
| 丽江 | 中国 | 26.8721, 100.2299 |
| 东京 | 日本 | 35.6762, 139.6503 |
| 镰仓 | 日本 | 35.3192, 139.5467 |
| 河口湖 | 日本 | 35.4983, 138.7657 |
| 箱根 | 日本 | 35.2324, 139.1032 |

### 轨迹路线

#### 往返路线（双向弧线）

| ID | 路线 | 类型 |
|----|------|------|
| R01 | 上海 ↔ 广州 | 国内 |
| R02 | 广州 ↔ 汕头 | 国内 |
| R03 | 上海 ↔ 东京 | 国际 |
| R04 | 东京 ↔ 镰仓 | 日本国内 |
| R05 | 东京 ↔ 河口湖 | 日本国内 |
| R06 | 东京 ↔ 箱根 | 日本国内 |
| R07 | 上海 ↔ 义乌 | 国内 |
| R08 | 上海 ↔ 南京 | 国内 |
| R09 | 上海 ↔ 北京 | 国内 |

#### 多段路线（单程三角）

| ID | 路线 | 类型 |
|----|------|------|
| R10 | 上海 → 太原 → 丽江 → 上海 | 国内多段 |

> **可视化说明**：往返路线显示为双向弧线（两条并行弧线或一条带双向箭头的弧线），多段三角路线显示为三条首尾相接的单向弧线。

---

## 技术方案

### 技术栈

| 层级 | 技术 | 说明 |
|------|------|------|
| 框架 | **React 18** + TypeScript | 组件化开发 |
| 构建工具 | **Vite 5** | 快速开发构建 |
| 地图库 | **Leaflet** + **react-leaflet** | 轻量开源地图 |
| 弧线绘制 | 自定义 SVG 贝塞尔曲线 | 城市间曲线连线 |
| 流动动画 | CSS `stroke-dashoffset` keyframes | 轨迹流动效果 |
| 样式 | CSS Modules | 组件级样式隔离 |
| 数据 | 静态 TypeScript 配置文件 | 城市坐标与路线数据 |
| 架构 | **纯前端**，无后端 | 所有数据本地静态配置 |

### 不依赖第三方动画库

流动动画使用纯 CSS 实现，不引入 `leaflet.migration` 等额外插件，保持依赖精简。

---

## 需要安装的依赖

```bash
# 生产依赖
npm install react react-dom
npm install leaflet react-leaflet

# 开发依赖
npm install -D typescript
npm install -D @types/react @types/react-dom
npm install -D @types/leaflet
npm install -D vite @vitejs/plugin-react
```

### 完整 package.json

```json
{
  "name": "footprint",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "leaflet": "^1.9.4",
    "react-leaflet": "^4.2.1"
  },
  "devDependencies": {
    "typescript": "^5.3.0",
    "@types/react": "^18.2.0",
    "@types/react-dom": "^18.2.0",
    "@types/leaflet": "^1.9.0",
    "vite": "^5.0.0",
    "@vitejs/plugin-react": "^4.2.0"
  }
}
```

---

## 地图瓦片方案

### 暗色主题瓦片

由于 UI 采用暗色冷色调，地图瓦片也需要暗色主题：

| 瓦片源 | URL 模板 | 坐标系 | 备注 |
|--------|---------|--------|------|
| **CartoDB Dark Matter** | `https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png` | WGS-84 | 暗色，推荐，免费 |
| 高德暗色 | 高德 JS API 2.0 支持暗色主题 | GCJ-02 | 需 API Key |

### 推荐方案

使用 **CartoDB Dark Matter**（WGS-84 坐标系），原因：
- 暗色主题与设计风格匹配
- 无需 API Key，免费使用
- WGS-84 坐标体系，城市坐标无需转换
- 对日本区域覆盖良好

> 如在国内遇到 CartoDB 加载慢，可切换高德暗色瓦片（需坐标转换 GCJ-02）。

---

## 项目目录结构

```
footprint/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── src/
│   ├── main.tsx                # 入口
│   ├── App.tsx                 # 根组件
│   ├── App.module.css          # 全局样式
│   ├── components/
│   │   ├── MapView.tsx         # 地图容器
│   │   ├── MapView.module.css
│   │   ├── CityMarker.tsx      # 城市标记
│   │   ├── RouteArc.tsx        # 单条轨迹弧线
│   │   ├── RouteLayer.tsx      # 轨迹图层（管理所有弧线）
│   │   ├── Legend.tsx          # 图例
│   │   └── Legend.module.css
│   ├── data/
│   │   ├── cities.ts           # 城市坐标数据
│   │   └── routes.ts           # 路线定义
│   ├── utils/
│   │   └── arc.ts              # 贝塞尔弧线坐标计算
│   └── types/
│       └── index.ts            # TypeScript 类型定义
```

---

## 数据结构设计

### 城市数据 (`src/data/cities.ts`)

```typescript
export interface City {
  id: string;
  name: string;           // 中文名
  nameEn: string;         // 英文名/罗马音
  country: 'china' | 'japan';
  lat: number;            // 纬度 WGS-84
  lng: number;            // 经度 WGS-84
  isHome: boolean;        // 是否常居城市
}
```

### 路线数据 (`src/data/routes.ts`)

```typescript
export type RouteType = 'domestic' | 'international' | 'japan-domestic';

// 单段路线（往返）
export interface RouteSegment {
  id: string;
  from: string;           // 出发城市 ID
  to: string;             // 目的城市 ID
  type: RouteType;
  bidirectional: boolean; // 是否双向
}

// 多段路线（单程多站）
export interface MultiStopRoute {
  id: string;
  stops: string[];        // 按顺序排列的城市 ID 列表
  type: RouteType;
}
```

### 类型定义 (`src/types/index.ts`)

```typescript
export interface ArcPoint {
  lat: number;
  lng: number;
}

// 贝塞尔曲线控制点计算参数
export interface ArcParams {
  from: ArcPoint;
  to: ArcPoint;
  curvature: number;     // 弧度系数，越大弧线越弯
  numPoints: number;     // 曲线分段数
}
```

---

## 关键实现要点

### 1. SVG 贝塞尔弧线

城市间使用二次贝塞尔曲线（Quadratic Bezier）连接，弧线弯度与距离成正比：
- 短距离（< 500km）：曲率 0.3
- 中距离（500-2000km）：曲率 0.5
- 长距离（> 2000km，跨国）：曲率 0.7

使用 Leaflet `L.svgOverlay` 或在 `react-leaflet` 中通过 `Pane` 渲染 SVG 弧线层。

### 2. 流动动画

CSS 实现，无需额外插件：

```css
@keyframes dash-flow {
  to {
    stroke-dashoffset: -100;
  }
}

.route-arc {
  stroke-dasharray: 8 4;
  animation: dash-flow 2s linear infinite;
}
```

- 国内路线：冰青色 `#5eead4`，虚线流速 2s
- 国际路线：天蓝色 `#7dd3fc`，虚线流速 1.5s
- 日本国内路线：冷紫色 `#a78bfa`，虚线流速 1.5s

### 3. 多段路线处理

上海 → 太原 → 丽江 → 上海（R10）拆分为三条单向弧线：
- 上海 → 太原
- 太原 → 丽江
- 丽江 → 上海

每条使用单向动画（箭头指向或单向流动虚线）。

### 4. 地图初始视图

```typescript
const MAP_CONFIG = {
  center: [33, 125] as LatLngExpression,   // 中国东部，同时覆盖日本
  zoom: 5,
  minZoom: 4,
  maxZoom: 12,
};
```

### 5. 城市标记设计

| 类型 | 外观 | 颜色 |
|------|------|------|
| 上海（常住） | 外发光圆点 + 内圈脉冲动画 | 冷白 `#e0f2fe` |
| 国内旅行城市 | 实心小圆点 | 青绿 `#2dd4bf` |
| 日本旅行城市 | 实心小圆点 | 冷紫 `#a78bfa` |

城市标记使用 Leaflet `L.divIcon` 自定义 HTML/CSS 实现，不引入额外图标库。

### 6. 图例

地图左下角放置简约图例，包含：
- 常住城市标记示意
- 国内轨迹线颜色示意
- 国际轨迹线颜色示意
- 半透明深色背景，圆角

---

## 开发步骤

1. 初始化 Vite + React + TypeScript 项目
2. 安装 Leaflet、react-leaflet 及类型定义
3. 配置 CartoDB Dark Matter 暗色瓦片
4. 编写城市坐标数据文件（12 个城市）
5. 编写路线数据文件（10 条路线）
6. 编写贝塞尔弧线坐标计算工具
7. 实现 MapView 地图容器（背景色、瓦片、初始视图）
8. 实现 RouteArc 单条弧线组件（SVG 贝塞尔 + CSS 流动动画）
9. 实现 RouteLayer 轨迹图层（遍历所有路线）
10. 实现 CityMarker 城市标记组件（自定义 DIVIcon）
11. 实现 Legend 图例组件
12. 组合 App 根组件，调整整体样式
13. 响应式适配
14. 测试与部署

---

## 注意事项

- **纯前端**：无后端、无数据库、无 API 调用，数据全部静态配置
- **坐标体系**：CartoDB 使用 WGS-84，城市坐标直接使用 GPS 坐标
- **日本瓦片覆盖**：CartoDB 对日本区域覆盖正常，镰仓、河口湖、箱根等小城市在更大缩放级别下可显示
- **性能**：总计 12 个城市、约 15 段弧线，SVG 渲染无性能压力
- **移动端**：Leaflet 原生支持触摸交互，CSS 动画使用 `transform` 和 `opacity` 保证 60fps
- **简约设计**：地图外无多余 UI 元素，仅保留图例和必要的城市标签

---

## 参考资源

- [Leaflet 官方文档](https://leafletjs.com/reference.html)
- [react-leaflet 文档](https://react-leaflet.js.org/)
- [CartoDB 免费瓦片服务](https://carto.com/basemaps/)
- [SVG 贝塞尔曲线路径](https://developer.mozilla.org/en-US/docs/Web/SVG/Tutorial/Paths#b%C3%A9zier_curves)
