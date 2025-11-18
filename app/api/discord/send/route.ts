import { NextRequest, NextResponse } from 'next/server';
import { sendMessage } from '@/lib/discord-bot';

/**
 * POST /api/discord/send
 * 指定したチャンネルにメッセージを送信
 *
 * Request body:
 * {
 *   "channelId": "1234567890",
 *   "content": "メッセージ内容"
 * }
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { channelId, content } = body;

    // バリデーション
    if (!channelId) {
      return NextResponse.json(
        { error: 'channelId が必要です' },
        { status: 400 }
      );
    }

    if (!content || typeof content !== 'string') {
      return NextResponse.json(
        { error: 'content（文字列）が必要です' },
        { status: 400 }
      );
    }

    if (content.trim().length === 0) {
      return NextResponse.json(
        { error: 'content は空にできません' },
        { status: 400 }
      );
    }

    if (content.length > 2000) {
      return NextResponse.json(
        { error: 'content は2000文字以内にしてください' },
        { status: 400 }
      );
    }

    // メッセージを送信
    const message = await sendMessage(channelId, content);

    return NextResponse.json({
      success: true,
      message,
    });
  } catch (error) {
    console.error('Error sending message:', error);

    return NextResponse.json(
      {
        error: 'メッセージの送信に失敗しました',
        details: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}
