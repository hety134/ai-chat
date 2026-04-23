# 技术设计

## 技术栈

- React + TypeScript + Vite
- Tailwind CSS
- react-markdown 渲染 markdown
- LocalStorage 存储对话历史
- AI API：智谱


## 数据结构
 - Message：id, role(user|assistant), content(内容), created_at（创建时间）
 - 对话历史存储在 LocalStorage 中

## API 调用
- 使用智谱AI Chat Completions API
- 启用 stream 模式实现流式输出
- APIK Key 存储在环境变量中
