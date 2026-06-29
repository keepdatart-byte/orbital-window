# Orbital Window

支給された宇宙船の窓フレーム画像をUIフレームとして使い、中央の丸窓内にThree.jsの宇宙表現を重ねるインタラクティブWeb体験です。

## 起動方法

```bash
npm install
npm run dev
```

本番ビルド確認:

```bash
npm run build
```

## GitHub Pagesで公開する方法

このプロジェクトは GitHub Pages で公開できるように `vite.config.js` の `base` を相対パスにしています。

```bash
git init
git add .
git commit -m "Publish Orbital Window"
gh repo create orbital-window --public --source=. --remote=origin --push
```

GitHub上で Pages の Source を `GitHub Actions` に設定すると、`.github/workflows/deploy.yml` が `dist` をビルドして公開します。

公開後は以下の形式でスマホから確認できます。

```text
https://<github-user>.github.io/orbital-window/
```

## 背景画像の差し替え方法

フレーム画像は以下に配置します。

```text
public/images/window-frame.png
```

現在は、支給画像から白いプレースホルダー部分を透明化した派生画像を表示に使っています。

```text
public/images/window-frame-cutout.png
```

差し替える場合は、同じ構図の画像を `window-frame.png` に置き、必要に応じて中央の窓部分を透明化した `window-frame-cutout.png` を作ってください。HTML側では `index.html` の `.window-frame-image` がこの画像を読み込みます。

## 窓領域の位置調整方法

Three.jsの描画領域は [src/style.css](/Users/tsujiirin/Documents/Codex/2026-06-27/files-mentioned-by-the-user-three/orbital-window/src/style.css) の `.space-viewport` で調整します。

主な調整値:

```css
.space-viewport {
  left: 50%;
  top: 44%;
  width: min(46vw, 82vh);
}
```

フレーム画像の丸窓位置が変わった場合は、`top` と `width` を調整してください。`.viewport-glass` と `.scan-dial` も同じ値に合わせると、ガラス反射とスキャン演出が一致します。

## 天体データの追加方法

天体データは [src/data/celestialObjects.js](/Users/tsujiirin/Documents/Codex/2026-06-27/files-mentioned-by-the-user-three/orbital-window/src/data/celestialObjects.js) で管理します。

追加時の主な項目:

- `id`
- `catalogNo`
- `name`
- `jpName`
- `type`
- `skyPosition`
- `visual`
- `nasa`
- `discovery`
- `content`
- `fallbackColor`
- `radius`
- `position`
- `rotationSpeed`

Three.jsの生成処理は [src/three/celestialFactory.js](/Users/tsujiirin/Documents/Codex/2026-06-27/files-mentioned-by-the-user-three/orbital-window/src/three/celestialFactory.js) にあります。

## 天体位置

天体の発見位置は `skyPosition` で管理します。

```js
skyPosition: {
  azimuthDeg: -8,
  elevationDeg: 18,
  depth: 0.65
}
```

- `azimuthDeg`: 観測窓の中心から左右方向の疑似角度。マイナスが左、プラスが右。
- `elevationDeg`: 観測窓の中心から上下方向の疑似角度。マイナスが下、プラスが上。
- `depth`: 0から1の疑似奥行き。0が近く、1が深宇宙。

これは厳密な天文座標ではなく、観測窓内の発見体験を作るための疑似座標です。将来的に天体暦APIやSkyfield等の計算結果に置き換えられるよう、変換処理は [src/data/observationPositions.js](/Users/tsujiirin/Documents/Codex/2026-06-27/files-mentioned-by-the-user-three/orbital-window/src/data/observationPositions.js) に分けています。

## NASA API設定

APOD APIを使う場合は `.env.local` にNASA API keyを設定します。

```bash
VITE_NASA_API_KEY=xxxxx
```

keyがない場合は `DEMO_KEY` とローカルfallbackで動作します。ブラウザ側のAPOD取得は [src/services/apodService.js](/Users/tsujiirin/Documents/Codex/2026-06-27/files-mentioned-by-the-user-three/orbital-window/src/services/apodService.js) にあります。

## NASA画像取得

NASA Image and Video Library用の取得スクリプトを用意しています。

```bash
npm run fetch:nasa-assets
```

このスクリプトは `celestialObjects.js` の `nasa.searchQuery` をもとにNASA画像を検索し、結果を以下へ保存します。

```text
public/nasa-assets/metadata.json
```

ネットワーク取得に失敗した場合も、[src/data/nasaFallbackImages.js](/Users/tsujiirin/Documents/Codex/2026-06-27/files-mentioned-by-the-user-three/orbital-window/src/data/nasaFallbackImages.js) のfallbackメタデータでアプリは動きます。

## UIテーマ調整方法

将来の発光色、床反射、イベント色は [src/config/uiTheme.js](/Users/tsujiirin/Documents/Codex/2026-06-27/files-mentioned-by-the-user-three/orbital-window/src/config/uiTheme.js) に集約する想定です。

```js
export const uiTheme = {
  glowColor: "#8edcff",
  activeGlowColor: "#b9f1ff",
  reflection: {
    idle: "rgba(68, 165, 255, 0.18)",
    scan: "rgba(154, 226, 255, 0.36)",
    recorded: "rgba(146, 255, 217, 0.32)"
  }
};
```

## 将来拡張

- 星の色やイベントに応じて床反射色を変える: `src/config/uiTheme.js` と `src/style.css`
- UIボタンの発光色を状態で変える: `src/config/uiTheme.js` と `src/ui/`
- 新しい惑星や星を追加する: `src/data/celestialObjects.js`
- スキャン対象を増やす: `src/three/celestialFactory.js` と `src/three/interaction.js`
- コレクション項目を増やす: `src/ui/collection.js`
- 実際の天体暦データと連携する: `src/data/observationPositions.js`
- 日替わりNASA Discoveryを拡張する: `src/ui/dailyDiscovery.js`
- 床反射と発光を天体色へ連動する: `src/config/observationTheme.js`

## Texture Credits

- `public/textures/nasa-earth-july-5400.jpg`
  - Source: NASA Earth Observatory, Blue Marble: Next Generation, July 2004 base map.
  - URL: https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/base-map/
- `public/textures/nasa-clouds-2048.jpg`
  - Source: NASA Visible Earth / GSFC Earth Observatory image archive, Blue Marble Clouds.
  - URL: https://visibleearth.nasa.gov/images/57747/blue-marble-clouds

NASA Images and Media Usage Guidelines were checked before import. Do not use NASA insignia/logotypes or imply NASA endorsement.
