import { NextResponse } from 'next/server';
import { db } from '@/db';
import { audioHistory } from '@/db/schema';
import { desc } from 'drizzle-orm';

export async function GET() {
  try {
    const history = await db.select().from(audioHistory).orderBy(desc(audioHistory.createdAt)).limit(50);
    return NextResponse.json({ success: true, history });
  } catch (error: any) {
    console.error('Error fetching audio history:', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, text, voiceName, voiceId, language, gender, accent, rate, pitch, audioUrl, duration } = body;

    if (!text || !voiceName) {
      return NextResponse.json({ success: false, error: 'Text and voiceName are required' }, { status: 400 });
    }

    const [newItem] = await db.insert(audioHistory).values({
      title: title || text.slice(0, 35) + '...',
      text,
      voiceName,
      voiceId: voiceId || 'default',
      language: language || 'en-US',
      gender: gender || 'male',
      accent: accent || 'US',
      rate: rate || '1.0',
      pitch: pitch || '1.0',
      audioUrl: audioUrl || null,
      duration: duration || 5,
    }).returning();

    return NextResponse.json({ success: true, item: newItem });
  } catch (error: any) {
    console.error('Error saving audio history:', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ success: false, error: 'ID is required' }, { status: 400 });
    }

    await db.delete(audioHistory).where(eqId(Number(id)));
    return NextResponse.json({ success: true });
  } catch (error: any) {
    // Fallback delete using sql if eqId helper needed
    try {
      const { searchParams } = new URL(request.url);
      const id = searchParams.get('id');
      await db.execute(`DELETE FROM audio_history WHERE id = ${Number(id)}`);
      return NextResponse.json({ success: true });
    } catch (err: any) {
      return NextResponse.json({ success: false, error: err.message }, { status: 500 });
    }
  }
}

function eqId(id: number) {
  const { eq } = require('drizzle-orm');
  return eq(audioHistory.id, id);
}
