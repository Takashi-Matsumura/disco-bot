# Discord Bot セットアップガイド

このガイドでは、Discordアプリケーションの作成とBotの設定方法を説明します。

## 1. Discord Developer Portalでアプリケーションを作成

1. [Discord Developer Portal](https://discord.com/developers/applications) にアクセス
2. 「New Application」ボタンをクリック
3. アプリケーション名を入力（例: "Disco App"）
4. 利用規約に同意してアプリケーションを作成

## 2. Bot を作成

1. 左サイドバーの「Bot」タブをクリック
2. 「Add Bot」ボタンをクリック
3. 確認ダイアログで「Yes, do it!」をクリック

## 3. Bot Token を取得

1. Bot設定ページで「Reset Token」ボタンをクリック
2. 表示されたトークンをコピー（**重要**: このトークンは二度と表示されないので、必ず保存してください）
3. プロジェクトの `.env.local` ファイルに保存（後述）

## 4. Privileged Gateway Intents を有効化

メッセージ内容を取得するには、以下のIntentsを有効にする必要があります：

1. Bot設定ページを下にスクロール
2. 「Privileged Gateway Intents」セクションで以下を有効化:
   - ✅ **MESSAGE CONTENT INTENT** (メッセージ内容の取得に必要)
   - ✅ **SERVER MEMBERS INTENT** (メンバー情報の取得に必要、オプション)
   - ✅ **PRESENCE INTENT** (プレゼンス情報の取得に必要、オプション)
3. 「Save Changes」をクリック

## 5. Bot の権限を設定

1. 左サイドバーの「OAuth2」→「URL Generator」をクリック
2. 「SCOPES」セクションで以下を選択:
   - ✅ `bot`
3. 「BOT PERMISSIONS」セクションで以下を選択:
   - ✅ Read Messages/View Channels
   - ✅ Send Messages
   - ✅ Read Message History
   - ✅ Add Reactions（オプション）
   - ✅ Embed Links（オプション）
   - ✅ Attach Files（オプション）

## 6. Bot をサーバーに招待

1. 「URL Generator」ページの下部に生成されたURLをコピー
2. ブラウザで新しいタブを開き、URLを貼り付けてアクセス
3. Botを追加したいサーバーを選択
4. 「認証」ボタンをクリック
5. 権限を確認して「認証」をクリック

## 7. 環境変数を設定

プロジェクトのルートディレクトリに `.env.local` ファイルを作成し、以下を記載:

```bash
# Discord Bot Token (手順3で取得)
DISCORD_BOT_TOKEN=your_bot_token_here

# Discord Client ID (General Informationページで確認可能)
DISCORD_CLIENT_ID=your_client_id_here
```

**セキュリティ上の注意**:
- `.env.local` ファイルは絶対にGitにコミットしないでください
- Bot Tokenは誰にも共有しないでください
- Token が漏洩した場合は、すぐにDeveloper Portalで「Reset Token」を実行してください

## 8. チャンネルIDの取得方法

メッセージを送受信するには、対象チャンネルのIDが必要です：

1. Discordアプリで「設定」→「詳細設定」→「開発者モード」を有効化
2. 対象のチャンネルを右クリック
3. 「IDをコピー」を選択
4. アプリケーションでこのIDを使用

## トラブルシューティング

### Bot がメッセージを取得できない
- Privileged Gateway Intents の「MESSAGE CONTENT INTENT」が有効になっているか確認
- Botがチャンネルを閲覧する権限を持っているか確認

### Bot がメッセージを送信できない
- Botがチャンネルにメッセージを送信する権限を持っているか確認
- チャンネルIDが正しいか確認

### "Invalid Token" エラー
- `.env.local` のBot Tokenが正しいか確認
- Tokenの前後に余分なスペースがないか確認

## 次のステップ

セットアップが完了したら、以下のコマンドでアプリケーションを起動できます：

```bash
npm install
npm run dev
```

アプリケーションは `http://localhost:3000` で起動します。
