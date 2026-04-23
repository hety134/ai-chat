# AI 聊天助手

基于 React + TypeScript + Vite 开发的 AI 聊天应用，调用智谱 AI API 实现对话功能。

## 功能特性

- 流式输出，AI 回答逐字显示
- 多轮对话，支持对话历史
- 对话历史保存在 LocalStorage
- 支持 Markdown 渲染和代码高亮
- 类似微信的聊天界面设计

## 技术栈

- React 19 + TypeScript
- Vite 8
- Tailwind CSS 3
- react-markdown + react-syntax-highlighter
- 智谱 AI API

## 快速开始

```bash
# 安装依赖
npm install

# 配置环境变量
cp .env.example .env.local
# 编辑 .env.local，填入你的智谱 AI API Key

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build
```

## 环境变量

| 变量名 | 说明 |
|--------|------|
| `VITE_ZHIPU_API_KEY` | 智谱 AI API Key |

## 项目结构

```
.
├── src/
│   ├── App.tsx          # 主应用组件
│   ├── App.css          # 全局样式
│   ├── main.tsx         # 入口文件
│   └── vite-env.d.ts    # Vite 类型声明
├── index.html           # HTML 模板
├── package.json         # 项目配置
├── tsconfig.json        # TypeScript 配置
├── tailwind.config.js   # Tailwind CSS 配置
├── postcss.config.js    # PostCSS 配置
└── vite.config.ts       # Vite 配置
```
