# Disco - Discord連携アプリ

Next.jsとdiscord.jsを使用したDiscord連携アプリケーションです。

## 機能

- Discordチャンネルからメッセージを取得
- Discordチャンネルに新規メッセージを投稿
- リアルタイムメッセージビューア

## セットアップ

### 1. パッケージのインストール

```bash
npm install
```

### 2. Discord Botの作成と設定

詳細は [DISCORD_SETUP.md](./DISCORD_SETUP.md) をご覧ください。

簡単な手順：
1. [Discord Developer Portal](https://discord.com/developers/applications) でアプリケーションを作成
2. Botを作成し、Bot Tokenを取得
3. Privileged Gateway Intents（特に MESSAGE CONTENT INTENT）を有効化
4. Botをサーバーに招待

### 3. 環境変数の設定

`.env.local` ファイルに以下を設定：

```bash
DISCORD_BOT_TOKEN=your_bot_token_here
DISCORD_CLIENT_ID=your_client_id_here
```

### 4. 開発サーバーの起動

```bash
npm run dev
```

[http://localhost:3000](http://localhost:3000) をブラウザで開きます。

## 使い方

1. Discordで開発者モードを有効化（設定 → 詳細設定 → 開発者モード）
2. メッセージを取得したいチャンネルを右クリックして「IDをコピー」
3. アプリケーションのチャンネルID入力欄にペースト
4. 「メッセージ取得」ボタンをクリック

メッセージの送信も同様に、チャンネルIDを入力後、送信フォームから投稿できます。

## プロジェクト構造

```
disco/
├── app/
│   ├── api/
│   │   └── discord/
│   │       ├── messages/route.ts  # メッセージ取得API
│   │       └── send/route.ts      # メッセージ送信API
│   ├── page.tsx                   # ホームページ
│   └── layout.tsx
├── components/
│   └── DiscordMessages.tsx        # メッセージビューアコンポーネント
├── lib/
│   └── discord-bot.ts             # Discord Bot サービス
├── .env.local                     # 環境変数（要設定）
└── DISCORD_SETUP.md               # Discord Bot セットアップガイド
```

## 技術スタック

- [Next.js 16](https://nextjs.org/) - Reactフレームワーク
- [discord.js](https://discord.js.org/) - Discord API ライブラリ
- [TypeScript](https://www.typescriptlang.org/) - 型安全性
- [Tailwind CSS](https://tailwindcss.com/) - スタイリング

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
