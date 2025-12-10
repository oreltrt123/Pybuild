// app/api/improve/route.ts
import { GoogleGenerativeAI } from '@google/generative-ai';
import { NextRequest, NextResponse } from 'next/server';

const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY);

export async function POST(request: NextRequest) {
  try {
    const { prompt } = await request.json();

    if (!prompt?.trim()) {
      return NextResponse.json({ error: 'Prompt is required' }, { status: 400 });
    }

    const model = genAI.getGenerativeModel({
      model: 'gemini-2.0-flash-exp',
    });

    const improvePrompt = `
      Improve the following user message to make it clearer, more concise, and more effective for an AI chat conversation.
      Keep the original meaning intact, but enhance grammar, structure, and engagement.
      Original message: "${prompt}"
      
      Respond only with the improved message, nothing else.
    `;

    const result = await model.generateContent(improvePrompt);
    const improved = await result.response.text();

    return NextResponse.json({ improved });
  } catch (error) {
    console.error('Error improving message:', error);
    return NextResponse.json({ error: 'Failed to improve message' }, { status: 500 });
  }
}