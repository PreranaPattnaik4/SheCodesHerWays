import { NextRequest, NextResponse } from 'next/server';
import { chat } from '@/ai/flows/chat';

export async function POST(req: NextRequest) {
  try {
    const { message } = await req.json();
    if (!message || typeof message !== 'string') {
      return NextResponse.json({ message: 'Invalid message provided.' }, { status: 400 });
    }
    const result = await chat({ message });
    return NextResponse.json(result);
  } catch (error: any) {
    console.error('Chat API Error:', error);
    return NextResponse.json(
      { message: "Sorry, I'm having trouble responding right now." },
      { status: 500 }
    );
  }
}
