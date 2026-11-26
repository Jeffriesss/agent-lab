import 'dotenv/config'
import { createOpenAI } from '@ai-sdk/openai'
import { generateText } from 'ai'

const baseURL = process.env.OPENAI_BASE_URL || undefined
const modelId = process.env.OPENAI_MODEL || 'gpt-4o-mini'

const provider = createOpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  baseURL,
})

// 一律走 /chat/completions：OpenAI 官方和国内兼容服务都支持这个端点
const model = provider.chat(modelId as any)

console.log(`endpoint: ${baseURL ?? 'https://api.openai.com/v1'} | model: ${modelId}`)

const r = await generateText({
  model,
  prompt: '用三句话说清什么是函数调用',
  // 关掉“深度思考”。改成 'high' 就是开思考，同一个 prompt 会多烧十倍 token
  providerOptions: { openai: { reasoningEffort: 'none' } },
})

console.log(r.text)
console.log('outputTokens:', r.usage.outputTokens)
console.log('  文字部分:', (r.usage as any).outputTokenDetails?.textTokens)
console.log('  思考部分:', (r.usage as any).outputTokenDetails?.reasoningTokens)
