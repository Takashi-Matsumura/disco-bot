import { Client, GatewayIntentBits, Message, TextChannel } from 'discord.js';

// Discord Botクライアントのシングルトンインスタンス
let client: Client | null = null;

/**
 * Discord Botクライアントを初期化
 */
export function getDiscordClient(): Client {
  if (client) {
    return client;
  }

  const token = process.env.DISCORD_BOT_TOKEN;

  if (!token) {
    throw new Error('DISCORD_BOT_TOKEN が環境変数に設定されていません');
  }

  // Botクライアントを作成
  client = new Client({
    intents: [
      GatewayIntentBits.Guilds,           // サーバー情報
      GatewayIntentBits.GuildMessages,    // メッセージ情報
      GatewayIntentBits.MessageContent,   // メッセージ内容（Privileged Intent）
    ],
  });

  // Botがログインしたときのイベント
  client.once('ready', () => {
    console.log(`Discord Bot logged in as ${client?.user?.tag}`);
  });

  // エラーハンドリング
  client.on('error', (error) => {
    console.error('Discord client error:', error);
  });

  // Botをログイン
  client.login(token).catch((error) => {
    console.error('Failed to login to Discord:', error);
    client = null;
    throw error;
  });

  return client;
}

/**
 * 指定したチャンネルからメッセージを取得
 * @param channelId チャンネルID
 * @param limit 取得するメッセージ数（デフォルト: 50）
 * @returns メッセージの配列
 */
export async function fetchMessages(channelId: string, limit: number = 50) {
  const client = getDiscordClient();

  // Botが準備完了するまで待機
  if (!client.isReady()) {
    await new Promise<void>((resolve) => {
      client.once('ready', () => resolve());
    });
  }

  try {
    const channel = await client.channels.fetch(channelId);

    if (!channel) {
      throw new Error(`チャンネル ${channelId} が見つかりません`);
    }

    if (!channel.isTextBased()) {
      throw new Error(`チャンネル ${channelId} はテキストチャンネルではありません`);
    }

    // メッセージを取得
    const messages = await (channel as TextChannel).messages.fetch({ limit });

    // メッセージを配列に変換（新しい順）
    return Array.from(messages.values()).map((msg: Message) => ({
      id: msg.id,
      content: msg.content,
      author: {
        id: msg.author.id,
        username: msg.author.username,
        avatar: msg.author.avatar,
        bot: msg.author.bot,
      },
      timestamp: msg.createdTimestamp,
      createdAt: msg.createdAt.toISOString(),
      attachments: Array.from(msg.attachments.values()).map((att) => ({
        id: att.id,
        url: att.url,
        name: att.name,
        contentType: att.contentType,
      })),
      embeds: msg.embeds.map((embed) => ({
        title: embed.title,
        description: embed.description,
        url: embed.url,
        color: embed.color,
      })),
    }));
  } catch (error) {
    console.error('Failed to fetch messages:', error);
    throw error;
  }
}

/**
 * 指定したチャンネルにメッセージを送信
 * @param channelId チャンネルID
 * @param content メッセージ内容
 * @returns 送信したメッセージ
 */
export async function sendMessage(channelId: string, content: string) {
  const client = getDiscordClient();

  // Botが準備完了するまで待機
  if (!client.isReady()) {
    await new Promise<void>((resolve) => {
      client.once('ready', () => resolve());
    });
  }

  try {
    const channel = await client.channels.fetch(channelId);

    if (!channel) {
      throw new Error(`チャンネル ${channelId} が見つかりません`);
    }

    if (!channel.isTextBased()) {
      throw new Error(`チャンネル ${channelId} はテキストチャンネルではありません`);
    }

    // メッセージを送信
    const message = await (channel as TextChannel).send(content);

    return {
      id: message.id,
      content: message.content,
      author: {
        id: message.author.id,
        username: message.author.username,
        avatar: message.author.avatar,
        bot: message.author.bot,
      },
      timestamp: message.createdTimestamp,
      createdAt: message.createdAt.toISOString(),
    };
  } catch (error) {
    console.error('Failed to send message:', error);
    throw error;
  }
}

/**
 * Botクライアントを破棄（テストやクリーンアップ時に使用）
 */
export async function destroyClient() {
  if (client) {
    await client.destroy();
    client = null;
  }
}
