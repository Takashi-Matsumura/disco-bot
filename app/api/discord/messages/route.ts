import { NextRequest, NextResponse } from 'next/server';
import { fetchMessages } from '@/lib/discord-bot';

/**
 * GET /api/discord/messages?channelId=xxx&limit=50
 * 指定したチャンネルからメッセージを取得
 */
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const channelId = searchParams.get('channelId');
    const limit = parseInt(searchParams.get('limit') || '50', 10);

    // バリデーション
    if (!channelId) {
      return NextResponse.json(
        { error: 'channelId パラメータが必要です' },
        { status: 400 }
      );
    }

    if (limit < 1 || limit > 100) {
      return NextResponse.json(
        { error: 'limit は 1 から 100 の間で指定してください' },
        { status: 400 }
      );
    }

    // メッセージを取得
    const messages = await fetchMessages(channelId, limit);

    return NextResponse.json({
      success: true,
      channelId,
      count: messages.length,
      messages,
    });
  } catch (error) {
    console.error('Error fetching messages:', error);

    return NextResponse.json(
      {
        error: 'メッセージの取得に失敗しました',
        details: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}
