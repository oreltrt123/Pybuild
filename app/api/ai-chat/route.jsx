import { chatSession } from "@/configs/AiModel"
import { NextResponse } from "next/server"
import OpenAI from "openai"
import Anthropic from "@anthropic-ai/sdk"

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
})

const modelMap = {
  gemini: null,
  gpt5: "gpt-4o",
  "claude-3-haiku": "claude-3-haiku-20240307",
  "claude-3-sonnet": "claude-3-sonnet-20240229",
  "claude-3.5-sonnet": "claude-3-5-sonnet-20240620",
  "claude-3-opus": "claude-3-opus-20240229",
  "claude-haiku-4.5": "claude-haiku-4-5-20251001",
  "claude-sonnet-4.5": "claude-sonnet-4-5-20250929",
  "claude-opus-4.5": "claude-opus-4-5-20251101",
}

export async function POST(req) {
  try {
    const { prompt, model: selectedModel = "gemini" } = await req.json()

    console.log("[v0] AI Chat API called with model:", selectedModel)

    if (!prompt) {
      return NextResponse.json({ error: "Prompt is required" }, { status: 400 })
    }

    const model = modelMap[selectedModel] || selectedModel
    let AIResp

    if (selectedModel === "gemini") {
      const result = await chatSession.sendMessage(prompt)
      AIResp = result.response.text()
    } else if (selectedModel === "gpt5") {
      if (!process.env.OPENAI_API_KEY) {
        return NextResponse.json({ error: "OpenAI API key not configured" }, { status: 500 })
      }
      const completion = await openai.chat.completions.create({
        model: model,
        messages: [{ role: "user", content: prompt }],
        max_tokens: 8192,
      })
      AIResp = completion.choices[0].message.content
    } else if (selectedModel.startsWith("claude-")) {
      if (!process.env.ANTHROPIC_API_KEY) {
        return NextResponse.json({ error: "Anthropic API key not configured" }, { status: 500 })
      }
      const response = await anthropic.messages.create({
        model: model,
        max_tokens: 8192,
        messages: [{ role: "user", content: prompt }],
      })
      AIResp = response.content[0].text
    } else {
      return NextResponse.json({ error: "Unsupported model" }, { status: 400 })
    }

    console.log("[v0] AI Chat API response completed")

    return NextResponse.json({ result: AIResp })
  } catch (error) {
    console.error("[v0] AI Chat Error:", error)
    return NextResponse.json(
      {
        error: error.message || "An error occurred while processing your request",
      },
      { status: 500 },
    )
  }
}
