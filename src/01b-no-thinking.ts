import 'dotenv/config'
import { createOpenAI } from '@ai-sdk/openai'
import { generateText } from 'ai'

const baseURL = process.env.OPENAI_BASE_URL || undefined
const modelId = process.env.OPENAI_MODEL || 'gpt-4o-mini'

const provider = createOpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  baseURL,
})

const model = provider.chat(modelId as any)

const r = await generateText({
  model,
  prompt: '用三句话说清什么是函数调用',
  providerOptions: { openai: { reasoningEffort: 'none' } },
})

console.log(r.text)
console.log('outputTokens:', r.usage.outputTokens, '| reasoningTokens:', (r.usage as any).outputTokenDetails?.reasoningTokens)
