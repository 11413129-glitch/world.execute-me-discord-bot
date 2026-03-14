# ✦ World.Execute(Me); — Discord Bot
### Deploy on Railway

---

## 部署步驟

### 1. 準備 Discord Bot
1. 去 https://discord.com/developers/applications → **New Application**
2. **Bot** → **Add Bot** → 開啟 **Message Content Intent**
3. 複製 **Bot Token**
4. **General Information** → 複製 **Application ID**
5. **OAuth2 → URL Generator**
   - Scopes: `bot` + `applications.commands`
   - Permissions: `Send Messages`, `Read Messages/View Channels`, `Read Message History`
6. 用產生的連結把 bot 加進你的 server

### 2. 部署到 Railway

1. 把這個資料夾推上 GitHub（或直接用 Railway CLI）
2. 去 https://railway.app → **New Project** → **Deploy from GitHub repo**
3. 選你的 repo
4. 進 **Variables** 分頁，新增這兩個環境變數：

```
DISCORD_TOKEN   =  你的 bot token
CLIENT_ID       =  你的 Application ID
```

5. Railway 會自動偵測 `package.json` 並執行 `npm start`

### 3. 註冊 Slash Commands（只需要一次）

部署成功後，在 Railway 的 **Settings → Deploy** 裡：
- 把 Start Command 暫時改成 `node deploy-commands.js`
- 等跑完出現 `✦ slash commands registered` 之後
- 再改回 `node bot.js`

或者在本機跑一次也可以：
```bash
DISCORD_TOKEN=xxx CLIENT_ID=yyy node deploy-commands.js
```

---

## 指令列表

| 指令 | 說明 |
|------|------|
| `/execute` | 啟動模擬 — 播放全部 5 幕 |
| `/status` | 模擬狀態報告 |
| `/look` | 觀察目前世界 |
| `/scan` | 深度宇宙掃描 |
| `/love` | 檢查 love index |
| `/ping [you\|me]` | Ping 實體 |
| `/stars` | 列出星系 |
| `/anomaly` | 異常掃描 |
| `/execute_fn [fn]` | 執行世界函式 |
| `/talk [message]` | 向模擬廣播訊息 |
| `/math [expr]` | 計算愛的方程式 |
| `/isolate` | 切換 isolation 狀態 |
| `/terminate` | 嘗試終止世界（會失敗） |
| `/help` | 顯示指令列表 |
