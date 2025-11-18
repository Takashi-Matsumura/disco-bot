'use client';

import { useState } from 'react';

interface Message {
  id: string;
  content: string;
  author: {
    id: string;
    username: string;
    avatar: string | null;
    bot: boolean;
  };
  createdAt: string;
  timestamp: number;
}

export default function DiscordMessages() {
  const [channelId, setChannelId] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [messageContent, setMessageContent] = useState('');
  const [sending, setSending] = useState(false);

  // メッセージを取得
  const fetchMessages = async () => {
    if (!channelId.trim()) {
      setError('チャンネルIDを入力してください');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch(
        `/api/discord/messages?channelId=${channelId}&limit=50`
      );
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'メッセージの取得に失敗しました');
      }

      setMessages(data.messages);
    } catch (err) {
      setError(err instanceof Error ? err.message : '不明なエラーが発生しました');
      setMessages([]);
    } finally {
      setLoading(false);
    }
  };

  // メッセージを送信
  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!channelId.trim()) {
      setError('チャンネルIDを入力してください');
      return;
    }

    if (!messageContent.trim()) {
      setError('メッセージ内容を入力してください');
      return;
    }

    setSending(true);
    setError('');

    try {
      const response = await fetch('/api/discord/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          channelId,
          content: messageContent,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'メッセージの送信に失敗しました');
      }

      setMessageContent('');
      // 送信後、メッセージを再取得
      await fetchMessages();
    } catch (err) {
      setError(err instanceof Error ? err.message : '不明なエラーが発生しました');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-6 space-y-6">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
        Discord メッセージビューア
      </h1>

      {/* チャンネルID入力 */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 space-y-4">
        <div>
          <label
            htmlFor="channelId"
            className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
          >
            チャンネルID
          </label>
          <div className="flex gap-2">
            <input
              id="channelId"
              type="text"
              value={channelId}
              onChange={(e) => setChannelId(e.target.value)}
              placeholder="1234567890123456789"
              className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
            />
            <button
              onClick={fetchMessages}
              disabled={loading}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
            >
              {loading ? '読込中...' : 'メッセージ取得'}
            </button>
          </div>
          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            Discordで開発者モードを有効にし、チャンネルを右クリックして「IDをコピー」
          </p>
        </div>
      </div>

      {/* エラー表示 */}
      {error && (
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
          <p className="text-red-800 dark:text-red-200">{error}</p>
        </div>
      )}

      {/* メッセージ送信フォーム */}
      {channelId && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            メッセージを送信
          </h2>
          <form onSubmit={sendMessage} className="space-y-4">
            <textarea
              value={messageContent}
              onChange={(e) => setMessageContent(e.target.value)}
              placeholder="メッセージを入力..."
              rows={3}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white resize-none"
            />
            <button
              type="submit"
              disabled={sending || !messageContent.trim()}
              className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
            >
              {sending ? '送信中...' : '送信'}
            </button>
          </form>
        </div>
      )}

      {/* メッセージ一覧 */}
      {messages.length > 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            メッセージ一覧 ({messages.length}件)
          </h2>
          <div className="space-y-4 max-h-[600px] overflow-y-auto">
            {messages.map((message) => (
              <div
                key={message.id}
                className="border-b border-gray-200 dark:border-gray-700 pb-4 last:border-0"
              >
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-10 h-10 bg-gray-300 dark:bg-gray-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-semibold">
                      {message.author.username.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline gap-2">
                      <span className="font-semibold text-gray-900 dark:text-white">
                        {message.author.username}
                      </span>
                      {message.author.bot && (
                        <span className="px-2 py-0.5 text-xs bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded">
                          BOT
                        </span>
                      )}
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        {new Date(message.createdAt).toLocaleString('ja-JP')}
                      </span>
                    </div>
                    <p className="mt-1 text-gray-800 dark:text-gray-200 whitespace-pre-wrap break-words">
                      {message.content || <em className="text-gray-400">（添付ファイルのみ）</em>}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* メッセージがない場合 */}
      {!loading && messages.length === 0 && channelId && !error && (
        <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-8 text-center">
          <p className="text-gray-600 dark:text-gray-400">
            メッセージを取得するには「メッセージ取得」ボタンをクリックしてください
          </p>
        </div>
      )}
    </div>
  );
}
