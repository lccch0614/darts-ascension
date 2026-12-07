# Darts Ascension v1.3 · 驗收報告

本版合併 v1.1 的彈鏢與練習反饋、v1.2 的 Side Bull、續玩與 AI 調整，以及 v1.3 的每日挑戰與回放。

## 引擎及存檔

`npm test` 通過 19 項測試。新測試覆蓋同點彈鏢、同格避讓、連續彈鏢、Cricket Marks、換手清靶、擲牛距離、重擲次序、多局賽、Bust 恢復、單次結算、香港日期、每日最佳及 v1 存檔遷移。原有 501 結鏢、Fat Bull、Cricket 封數、Count-Up、Award 及五級生涯測試亦通過。

## Box by Simular 手機觸控模擬

使用 Box Chrome 的 430 × 932 CSS px 直向觸控模擬，透過瀏覽器點按鏢靶與雙軸按鈕。整合驗收完成一場含 Side Bull 的 501，在第一鏢後重新載入，繼續時確認保留原分數及已插靶飛鏢。第二鏢撞中原鏢並彈出，分數維持不變。完成比賽後重載，獎金和紀錄維持一次。逐鏢回放可重看擲牛及彈鏢。24 鏢的每日挑戰完成後成功保存及重開個人最佳回放。

完整瀏覽器回歸亦完成三種結鏢規則的 501、Standard Cricket、24 鏢 Count-Up、Ton 80、從獎金購買及裝備飛鏢、JSON 匯出及匯入，以及從生涯賽程開始並返回大堂。測試確認 Chrome 音效播放管線成功啟動、桌面 1440 × 900 橫向無溢出，並未發現頁面執行錯誤。

### 單檔離線版

Box Chrome 直接以 `file://` 開啟與交付檔案 SHA-256 相同的單檔 HTML。以另一個香港日期驗證九鏢 Double Out，亦重測 Side Bull、局內重載、撞鏢動畫、開鏢後分數、單次派獎及個人最佳回放。單檔版的遊戲資產內嵌於 HTML。

### 重現觸控驗收

在隔離的 Chrome 測試設定檔啟用本機 DevTools 端點，再啟動指向本專案的 HTTP 伺服器。HTTP 模擬會清除測試網址的 LocalStorage。

```sh
DARTS_ROADMAP_ONLY=1 \
DARTS_QA_DATE=2026-12-07T12:00:00Z \
DARTS_CDP=http://127.0.0.1:9237 \
DARTS_URL=http://127.0.0.1:8237/ \
DARTS_SHOTS=/tmp/darts-screens node tests/browser.js
```

把測試日期改為 2026-12-08 可驗證九鏢 Double Out。省略 `DARTS_ROADMAP_ONLY` 可運行原比賽及商店完整回歸。另可設定 `DARTS_FLIGHT_ONLY=1` 單獨測試飛行、命中、投失、減少動態模式與 AI 投擲。

## AI 平衡

`npm run balance` 以固定亂數種子測試 4,200 場 AI 對 AI。每難度分別有 350 場 501 Double Out 及 350 場 Standard Cricket。

- Beginner · 10.14 PPD／1.07 MPR
- Amateur · 16.23 PPD／1.43 MPR
- Intermediate · 21.26 PPD／2.19 MPR
- Advanced · 25.16 PPD／3.05 MPR
- Professional · 30.49 PPD／4.13 MPR
- Elite · 35.00 PPD／5.08 MPR

Beginner 的 Cricket 局到達回合上限的比例由舊版 56.6% 降至 11.4%，低於 30% 目標，MPR 維持在 0.8–1.3 目標範圍。Beginner 的 501 局到達回合上限比例為 16.3%，其餘五級在本批模擬均於上限之前完成。

## 已知限制

- iPhone Safari 實機驗收仍待進行，尤其是觸控延遲、音效及彈鏢距離的手感。4.3 為本版的靶面座標單位。
- 舊版已完成的比賽保持原有紀錄，逐鏢回放由本版新比賽開始記錄。
- 若在飛行中刷新，會回到上一鏢已結算狀態。每個存檔同時保留一場在打的正式比賽。瀏覽器與網址各有獨立存檔，可用匯出與匯入搬移。
