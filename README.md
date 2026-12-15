# Darts Ascension v1.9 · 飛鏢生涯
[Play Unity - stable URL](https://lccch0614.github.io/darts-ascension/play/) | [Release history](play/releases.json) | [Publish and roll back](scripts/publish-play.py)

[玩 Darts Ascension 3D 2.0](https://lccch0614.github.io/darts-ascension/3d.html) · [下載 3D 2.0 原始碼](./Darts-Ascension-3D-Source.zip)

原創單機軟式飛鏢遊戲。由地區聯賽起步，完成 501、Standard Cricket 或 Count-Up，賺取 G、選配飛鏢，再挑戰世界總決賽。介面以香港繁體中文撰寫，保留飛鏢術語。

## v1.7 至 v1.9

- **v1.7 · 雙軸難度**　休閒、競技、冠軍三個選項。起掃位置及方向逐鏢變動，競技為預設。入門鏢在競技難度的 T20 中線 Y 軸窗口約 48ms，v1.6 約 75ms。冠軍難度每軸只掃一個來回，超時即耗一鏢並記 MISS。練習場的「60 鏢校準」可用同一支入門鏢比較各難度與 v1.6，T20、D16、內牛各投 20 鏢。
- **v1.8 · 世界衛冕賽**　世界總決賽冠軍可進入衛冕賽季，由資格賽打到準決賽及決賽。種子按上季失局數更新，與賽季一起影響對陣。出局可重打該站，保留已完成的階段。舊版世界冠軍亦已符合資格。
- **v1.9 · 擦鏢及賽點**　以已插靶飛鏢的角度和形狀判定接觸鏢尖、鏢身、鏢桿或鏢翼，按偏轉後落點計分。對手一鏢可勝時有提示，關鍵結鏢和奪冠有專屬音效及演出。

## 啟動

解壓縮後，在包含 `index.html` 的資料夾開啟終端機，執行：

```sh
python3 -m http.server 8080
```

在瀏覽器開啟 <http://localhost:8080>。遊戲用原生 ES modules，透過 HTTP 開啟專案版。可在不連外網的情況下運行，毋須安裝 npm 套件、建立帳戶或連接後端。

同頁交付的 `Darts-Ascension-Play.html` 已內嵌所需素材，可直接用瀏覽器開啟。要保留長期進度，可使用同一個 HTTP 網址或定期匯出存檔。

## 操作

1. 選擇快速比賽、生涯賽事，或先進入練習場。
2. 按「開始投擲」，等掃瞄線移到想要的左右位置，按「鎖定 X 軸」。再等水平線移到想要的上下位置，按「鎖定 Y 軸並投出」。兩條線的交點是預定落點，靶面只顯示位置，可用同一個按鈕或鍵盤 Space 完成全套操作。
3. 501 和 Cricket 開局先擲牛。飛鏢入靶時顯示命中區，擦鏢跨區時同時顯示前後分區。右上角可以查看回合紀錄。
4. 「關鍵局挑戰」提供三鏢結 96 及 Cricket 反擊。每關只得一個玩家回合，過關後可重試並比較用鏢數。回放可直接跳去擲牛、擦鏢、彈鏢或決勝鏢。
5. 到「裝備商店」購買整鏢或部件，再按「裝備」。已擁有的裝備也可在「更多 → 個人裝備」更換。
6. 在「更多 → 遊戲設定」分別調整音樂、音效、旁白，簡化動態及粒子效果，或分開略過投擲和 Award 動畫。Award 畫面亦可逐次跳過。

## 比賽規則

- **擦鏢及彈鏢** 以同一回合已插靶飛鏢的投影判定接觸。擦碰會按接觸部位輕微改向，落點在原區或跨區均按最後位置計分。極窄的鏢尖正撞區會彈出，扣一鏢、得零分。第三鏢可受兩支已插靶的鏢影響。換手時清靶。
- **裝備與準確度** 指針及部件可調整掃瞄速度或線條。直到接觸已插靶飛鏢為止，玩家的預定落點完全取決於兩軸鎖定。掃瞄範圍涵蓋靶外少量空間。
- **Side Bull** 501 和 Cricket 快速比賽、每組多局賽首局及決勝局會擲牛。雙方各投一鏢，靶內落點距離牛心較近者先手。雙方失手或距離相差不超過 0.2 個靶面座標單位時交換投擲次序重試，兩鏢之間清靶。擲牛不計入正式成績。

- **501** 使用 Open In。可選 Open Out、Double Out、Master Out。分數必須恰好到零。超過所需分數、限制結鏢時餘 1 分，或不合指定倍數而到零，均判為 Bust，分數回復至回合開始。Split Bull 內牛 50、外牛 25。Fat Bull 內外牛均 50，Double Out 仍須內牛。25 回合結束時以餘分較低者勝，同分和局。
- **Standard Cricket** 使用 20 至 15 及 Bull。三個 Marks 封數，外牛一 Mark，內牛兩 Marks。超出第三 Mark 時，若對手未封該數字，按該數字面值加分。封齊且分數不少於對手即勝。30 回合結束時依得分及已封有效 Marks 決定勝負，兩項均相同為和局。
- **Count-Up** 投足八回合、24 鏢，總分越高獎金越多。
- **Practice** 可練 Bull、T20、指定 Double 或自由瞄準；顯示平均落點偏差及專項命中率。練習不結算金錢或 Rating。
- **PPD** 以計入分數除以實際投擲數，Bust 回合得分為零。**MPR** 以有效 Marks ÷ 實際投擲數 × 3。雙方已封區域沒有有效 Marks。**Rating** 是遊戲專用 Elo（K=24，八級 AI 基準由 820 至 1660）。一個完成的 501 或 Cricket 單局更新一次，和局以 0.5 計。

### Award 觸發

- **Bull** 任意內牛或外牛。**Hat Trick** 同回合三鏢牛。**Ton 80** 同回合三鏢 T20。
- **Three in a Bed** 在 501、Count-Up 或 Practice 同回合同一 Double 或 Triple 三次。**Low Ton** 100–150 分，**High Ton** 151–179 分，適用同一組模式。
- **White Horse** 在 Cricket 同回合三個互異且有效的 Triple。
- 一回合優先顯示專屬項目，再考慮 Ton 類別。501 Bust 回合取消回合 Award。**Game Shot** 合規結鏢或封齊 Cricket 並達到勝利分數。**Victory / Defeat** 於結算時播放。

## 存檔與生涯

每次完成投擲即保存到 LocalStorage。從首頁或所屬模式頁面選擇「繼續投擲」，可恢復最後一次已結算的投擲、分數、已插靶飛鏢和先手。回到大堂仍保留本局。開始另一場正式比賽前，可先完成或放棄現有比賽。練習可獨立進行，不保存局內進度。

生涯獎盃解鎖下一級。Best of 3 / 5 採先取所需局數，一般局輪流先手，決勝局擲牛。達回合上限的和局會加賽。亞洲賽起提供兩階段淘汰賽。遊戲保存最近 120 局和 100 筆交易。一般回放保留最近 12 局，另保留 Count-Up 個人最佳、最近 30 個有成績日子的每日最佳，以及兩款關鍵局的最佳回放。

每日挑戰以香港日期選定固定規則和裝備，九鏢 Double Out 與只計 Bull、Triple 的 24 鏢挑戰輪替。每日挑戰獨立計個人最佳。從賽果、紀錄或每日挑戰頁開啟回放，可逐鏢移動或連續播放。v1.3 和 v1.6 的逐鏢回放及尚未完成的單局繼續按原接觸規則計分，新開對局使用 v1.9 的擦鏢判定。

「遊戲設定」提供 JSON 匯入／匯出。主存檔讀取失敗時嘗試上一份有效備份。不同網址或瀏覽器使用各自的存檔；搬移進度時請匯出再匯入。

## GitHub Pages 部署

將此資料夾內容上傳至 GitHub repository 的 `main` 根目錄，保留 `.nojekyll`。在 **Settings → Pages → Build and deployment** 選擇 **Deploy from a branch**，指定 `main` 及 `/(root)` 後儲存。網站部署好後可從同頁開啟。資產及模組均使用相對路徑，支援 `/<repository>/` 子路徑。[GitHub Pages 官方說明](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## 專案結構

```
index.html              網頁入口
style.css               手機直向、桌面、鏢靶與比賽畫面
js/game.js              回合、Side Bull、賽果及統計
js/contact.js           鏢身接觸、偏轉及彈鏢
js/challenges.js        關鍵局情境與起始狀態
js/daily.js             香港日期、每日固定賽例及排名
js/session.js           局內快照、單次結算與逐鏢回放
js/scoring.js           靶區幾何、Checkout、Cricket、Award
js/throw.js             全靶雙軸掃瞄
js/board.js             SVG 鏢靶、落點及飛鏢圖層
js/dart-art.js          飛行及插靶共用的矢量飛鏢
js/ai.js                對手選點、戰術及落點偏差
js/animation.js         Canvas 飛行、粒子及 Award
js/audio.js             Web Audio 音效、音樂及旁白
js/equipment.js         飛鏢、部件、商店及交易
js/career.js            賽制、晉級、獎金及 Rating
js/save.js              版本化存檔、驗證及備份
js/ui.js                導航、觸控、比賽及商店介面
assets/                 原創場館、產品圖、標誌、旁白
tests/                  引擎測試、AI 模擬及 Chrome 觸控驗收
scripts/build-offline.py 內嵌資產並輸出單一 HTML
```

## 開發驗證

```sh
npm test
npm run balance
```

測試需要 Node.js 24，遊戲本身只需瀏覽器。若要重新產生單檔版，安裝 esbuild CLI 後執行 `python3 scripts/build-offline.py Darts-Ascension-Play.html`。瀏覽器驗收腳本及已知限制見 [TEST-REPORT.md](TEST-REPORT.md)。

## 視覺與聲音

- 場館主視覺以內建 ImageGen 生成。提示為「暗色金屬電子飛鏢賽館，右上鏢靶、青綠環光及白綠斜向燈束，左面和底部較暗，無文字及商標」。
- 產品圖以內建 ImageGen 生成。提示為「五款完整軟式飛鏢以等距分列、橫向側視，材質與鏢翼依次為黃銅象牙白、亮銀青藍、石墨螢光綠、啞黑深紫及金色橙紅，炭黑背景，無文字」。
- 靶面及比賽圖形由 SVG、CSS、Canvas 繪製。投擲、擊中、獎勵及結算音軌用 Web Audio 合成。四句旁白以 eSpeak NG 合成為本機 WAV。
- 比賽節奏參考 DARTSLIVE 3 的賽局流程及 PHOENIXDARTS 的計分和 Award 慣例。畫面、角色、產品及音效採本作設計。[DARTSLIVE 3 操作手冊](https://league.dartslive.com/support/en/dl3_remote.html) · [DARTSLIVE Asia 規則](https://dl.cdn.dartslive.com/com/wp-content/uploads/2024/12/24172759/DARTSLIVE_ASIA_rulebook_V10.1.pdf) · [PHOENIXDARTS 規則設定](https://www.phoenixdarts.com/us/guide/view?guidecode_1=310&guidecode_2=353) · [PHOENIXDARTS Award](https://www.phoenixdarts.com/ca/guide/view?guidecode_1=915&guidecode_2=950)

### v1.6 參考資料

Box 瀏覽器查閱 DARTSLIVE 賽事入場流程、PHOENIXDARTS 的成就演出及飛鏢碰撞設計資料。本作採自行調校的接觸範圍，以區別極近的正面碰撞與擦撞的方向變化。[DARTSLIVE 賽事流程](https://league.dartslive.com/support/en/dl3_remote.html) · [PHOENIXDARTS 成就說明](https://www.phoenixdarts.com/ca/guide/view?guidecode_1=915&guidecode_2=950) · [飛鏢碰撞設計專利](https://patents.google.com/patent/GB2533805A/en)
