# agent-lab

学习 Agent 开发的最小实现仓库。不照抄教程，每个脚本都是自己写的。

## 进度

- [x] 01 基础调用：`generateText` + usage 观测
- [ ] 02 流式输出（首 token 延迟 vs 总耗时）
- [ ] 03 多轮对话（观察历史带来的 token 增长）
- [ ] 04 工具调用（function calling 全链路）
- [ ] 05 手写 Agent 循环（不依赖任何框架）

## 环境

- Node ≥ 20
- npm

## 快速开始

```powershell
npm install
Copy-Item .env.example .env
# 编辑 .env，填入 OPENAI_API_KEY、OPENAI_BASE_URL、OPENAI_MODEL
npx tsx src/01-chat.ts
```

## 目录

```
src/            逐个编号的实验脚本，每个都能独立运行
docs/           实验数据与结论
.env.example    环境变量模板（真实 key 写在 .env，不入库）
```

## 约定

1. `.env` 永不入库，`.env.example` 只放占位。
2. 每个脚本独立可跑，不依赖上一个脚本留下的状态。
3. 结论必须带数据，写在 `docs/experiments.md` 里，不写"感觉更快了"这类判断。
