# Darts Ascension v1.9 · 驗收報告

## 引擎及存檔

`npm test` 通過 32 項。覆蓋三種掃瞄難度、同一鏢的掃瞄可重現、四種擦鏢部位、正撞彈鏢、擦鏢令 T20 變 S20、從存檔還原落點、舊版回放，以及 501 和 Cricket 的一鏢勝出判定。舊冠軍存檔可開始新賽季，跨季種子及對陣會更新。資格賽或準決賽出局可重打該站。

## Box Chrome 手機尺寸

430 × 932 CSS px 觸控模擬確認靶面點按沒有鎖定動作，透過兩軸完成校準投擲。冠軍難度在回合紀錄視窗開啟時暫停掃瞄，關閉後繼續，超時寫入一次 MISS。舊冠軍存檔顯示衛冕路線，進入資格賽後重載可由 Side Bull 續玩。96 分關鍵局顯示對手一鏢可勝。測試流程無 JavaScript 錯誤。

以隔離的 Chrome 設定檔和 HTTP 伺服器重現。驗收會清除測試網址的 LocalStorage。

```sh
DARTS_V19_ONLY=1 \
DARTS_CDP=http://127.0.0.1:9237 \
DARTS_URL=http://127.0.0.1:8237/ \
DARTS_SHOTS=/tmp/darts-screens node tests/browser.js
```

## 平衡數值

入門鏢、T20 中線的 Y 軸窗口為 v1.6 約 75ms、競技約 48ms、冠軍約 40ms。這組數字來自掃瞄幾何和速度。練習場的「60 鏢校準」可將真人命中率按目標及難度儲存作比較。

`npm run balance` 以固定亂數種子跑 5,600 場 AI 對 AI。Elite、Masters、Champion 的 501 PPD／Cricket MPR 分別為 36.59／5.16、41.35／5.25、45.39／5.82。舊世界總決賽最高為 Elite。真人命中率、實體手機手感及爆機所需時間仍待遊玩數據。
