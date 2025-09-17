import { createOpenRouter } from "@openrouter/ai-sdk-provider";

const openrouter = createOpenRouter({
  apiKey: process.env.OPENROUTER_API_KEY,
});

export const deepseek = openrouter("deepseek/deepseek-chat-v3.1:free");

export const claudeOpus = openrouter("anthropic/claude-opus-4.1");

export const grok4 = openrouter("x-ai/grok-4");
