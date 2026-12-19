# データソースと帰属表示

## Project PLATEAU

東京都の建物3D TilesはPLATEAU配信サービスの複合Tileset APIを利用しています。

- 建築物: https://api.plateauview.mlit.go.jp/datacatalog/3dtiles/13-bldg-maxlod2-latest/tileset.json
- 屋内建築物（公開データがある場合）: https://api.plateauview.mlit.go.jp/datacatalog/3dtiles/13-bldg-maxlod2-interior-latest/tileset.json
- 交通・構造物モデル（配信がある場合）: https://api.plateauview.mlit.go.jp/datacatalog/3dtiles/13-tran-maxlod2-latest/tileset.json
- API仕様: https://docs.plateauview.mlit.go.jp/datasets/3d-tiles/

PLATEAUの3D都市モデルはオープンライセンスで提供されています。各データセットのメタデータ・ライセンス・帰属条件は配布元で確認してください。

## PLATEAU-Terrain / 国土地理院

- Terrain: https://tile.plateauview.mlit.go.jp/terrain
- 画面上の必須帰属表示: PLATEAU | 国土地理院
- あわせて次の記載を行います。「地形データは、測量法に基づく国土地理院長承認（使用）R3JHs 778 を得て使用」

## 地理院タイル

- 標準地図: https://cyberjapandata.gsi.go.jp/xyz/std/{z}/{x}/{y}.png
- 出典: 国土地理院「地理院タイル」
- 詳細: https://maps.gsi.go.jp/development/ichiran.html

## ライブラリ

- CesiumJS: Apache License 2.0
- Leaflet: BSD 2-Clause License

ライブラリ本体は外部CDNから取得します。CDN配信が停止している場合やオフライン初回起動では3D画面・地図が起動できない場合があります。
