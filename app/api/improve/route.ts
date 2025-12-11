// app/api/improve/route.ts
import { GoogleGenAI } from '@google/genai';
import { NextRequest, NextResponse } from 'next/server';

interface StreamChunk {
  text: string;
}

const genAI = new GoogleGenAI({
  apiKey: process.env.NEXT_PUBLIC_GEMINI_API_KEY,
});

export async function POST(request: NextRequest) {
  try {
    const { prompt } = await request.json();

    if (!prompt?.trim()) {
      return NextResponse.json({ error: 'Prompt is required' }, { status: 400 });
    }

    const improvePrompt = `
      Improve the following user message to make it clearer, more concise, and more effective for an AI chat conversation.
      Keep the original meaning intact, but enhance grammar, structure, and engagement.
      Ensure the improved message is at least 3 lines long, expanding on key ideas with additional context or examples if needed to reach this length while staying focused and engaging.
      Original message: "${prompt}"
      
      Respond only with the improved message, nothing else.
    `;

    const stream = await genAI.models.generateContentStream({
      model: 'gemini-2.0-flash-exp',
      contents: improvePrompt,
    });

    let improved = '';
    for await (const chunk of stream) {
      improved += (chunk as StreamChunk).text;
    }

    return NextResponse.json({ improved });
  } catch (error) {
    console.error('Error improving message:', error);
    return NextResponse.json({ error: 'Failed to improve message' }, { status: 500 });
  }
}