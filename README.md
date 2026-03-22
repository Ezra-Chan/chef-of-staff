# 餐谋长 (Chef of Staff)

智能菜单规划工具，帮助餐厅老板根据总价、时令、冷热菜数量自动生成一份菜单，并显示成本和毛利率。

## 技术栈

- React 18 + TypeScript
- Vite
- PWA (vite-plugin-pwa)
- 本地 Storage 存储

## 功能特性

- 根据预算和时令自动生成菜单
- 支持冷菜/热菜数量配置
- 显示成本和毛利率
- 菜品库管理（添加/编辑/删除菜品）
- PWA 支持，可离线使用

## 开始使用

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览生产版本
npm run preview
```

## 项目结构

```
src/
  data/
    initialDishes.ts    # 初始菜品数据（约200道）
  types/
    index.ts            # TypeScript 类型定义
  utils/
    menuGenerator.ts    # 菜单生成算法
    season.ts           # 时令工具函数
    storage.ts          # 本地存储工具
  App.tsx               # 主应用组件
  App.css               # 样式文件
  main.tsx              # 入口文件
```

## 菜品数据

包含八大菜系（川菜、粤菜、鲁菜、苏菜、浙菜、闽菜、湘菜、徽菜）的冷菜和热菜，支持按季节筛选。

## 部署

构建后的 `dist` 目录可部署到任何静态托管服务（Netlify、Vercel、GitHub Pages 等）。