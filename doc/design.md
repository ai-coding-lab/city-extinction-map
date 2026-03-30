# city-extinction-map 設計書

## ディレクトリ構成

```
city-extinction-map/
├── PROMPT.md                  # 要件定義
├── Dockerfile                 # Nginxコンテナ定義
├── docker-compose.yml         # ポート8888
├── nginx.conf                 # CORS設定含む
├── .gitignore
├── doc/
│   └── design.md             # 本ドキュメント
└── src/
    ├── index.html             # メイン可視化
    ├── summary.html           # YouTubeショート冒頭用サマリー
    └── data/
        └── extinction.js      # 都道府県別消滅予測データ
```

## 使用ライブラリ

| ライブラリ | バージョン | 用途 |
|-----------|-----------|------|
| D3.js | v7 (CDN) | SVG地図描画・プロジェクション |
| TopoJSON Client | v3 (CDN) | GeoJSONへの変換 |
| Japan TopoJSON | dataofjapan/land (外部API) | 47都道府県の地理データ |

## データフロー（コンテナレベル）

```mermaid
flowchart LR
  Browser -->|GET :8888| Nginx
  Nginx -->|serve| StaticFiles[静的ファイル\nindex.html\nextinction.js]
  Browser -->|fetch| TopoJSON[GitHub CDN\njapan.topojson]
  TopoJSON --> D3[D3.js\n地図描画]
```

## データフロー（モジュールレベル）

```mermaid
flowchart TD
  A[extinction.js<br>EXTINCTION_DATA] --> B[getColorForYear\n年+消滅年→色]
  A --> C[getPopulationForYear\n年→人口数値]
  D[japan.topojson] --> E[topojson.feature\nGeoJSON変換]
  E --> F[d3.geoPath\nSVGパス生成]
  F --> G[prefecture要素\nfill/filter更新]
  B --> G
  H[requestAnimationFrame\n18秒ループ] --> I[年進行\n2025→2100]
  I --> B
  I --> C
  I --> J[Particle System\n消滅爆発エフェクト]
  I --> K[HUD更新\n年/人口/消滅数]
```

## アニメーション仕様

| フェーズ | 時間 | 内容 |
|---------|------|------|
| 警告画面 | 0.0〜2.5s | 「【警告】20XX年に消える街」ネオンレッド巨大表示 |
| 地図フェードイン | 2.5〜3.0s | 日本地図が出現 |
| シミュレーション | 3.0〜21.0s | 2025→2100 年進行、都道府県消滅 |
| CTA表示 | 21.0s〜 | コメント誘導テキスト表示 |
| ループ | 25.0s〜 | 3秒後に先頭から再生 |

## VFX仕様

- **背景**: `#000000` 完全黒
- **消滅アニメーション**: 暗緑→橙→赤→爆発発光→漆黒の消灯
- **発光エフェクト**: CSS `drop-shadow` (0 0 30px #ff0000)
- **パーティクル**: Canvas 2D で爆発時に30粒子散布、重力付き
- **カメラワーク**: SVGグループをsinカーブで微細ズーム+パン
- **スキャンライン**: 4px間隔の半透明線を全画面オーバーレイ

## 消滅データ出典

- 人口戦略会議「消滅可能性自治体」2024年版レポート
- 国立社会保障・人口問題研究所「日本の地域別将来推計人口」2023年
