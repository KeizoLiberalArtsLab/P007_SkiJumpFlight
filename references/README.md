# 使用したFIS公認証

取得・照合：2026-11-29。PDFを画像にして項目名と数値を照合しています。元のファイルは改変せず保存しています。

| 台 | 発行日 | K / HS (m) | n / h (m) | s (m) | α (°) | βP / βK / βL (°) | l1 / l2 (m) |
|---|---|---|---|---|---|---|---|
| Courchevel W90 | 2023-06-30 | 90 / 96 | 78.51 / 42.95 | 3.50 | 10.50 | 36 / 36 / 32.30 | 8 / 6 |
| Courchevel W125 | 2023-09-29 | 125 / 132 | 107.13 / 62.45 | 3.90 | 11.50 | 37.50 / 34 / 32.50 | 15.57 / 6.68 |
| Planica Letalnica | 2026-03-02 | 200 / 240 | 170.45 / 102 | 3.55 | 11.50 | 35.90 / 33.40 / 28.70 | 17 / 40 |

プラニツァはFIS一覧が示す旧値β=33.20°ではなく、取得した2026年公認証のβ=33.40°、h/n=0.598などを採用しています。公認証の有効期限には存在しない日付「31.04.2031」が印字されていますが、アプリの形状計算には使用しません。

クールシュヴェルLHはrL=255 m、r2L=r2=131 m、zU=85.17 m。NHはrL未記載、r2L=218 m、r2=107 m。プラニツァはrL=700 m、r2L=500 m、r2欄は「Klothoide L2/r2-60/100 m」、zU=135 m、U以後4.5°下向きです。アプリはP–K–Lの勾配と区間長を優先した接線連続の復元形状とし、未確定のノールおよびクロソイドを含むアウトランの詳細曲率は三次補間で近似します。助走路のr1（88 / 108 / 130 m）を着地斜面へ流用しません。

参照速度v0は順に24.00、25.60、30.00 m/s（86.4、92.16、108.0 km/h）です。台変更時には助走速度を強制変更しません。

- [courchevel-hs96-2023.pdf](courchevel-hs96-2023.pdf) ／ [FIS公式](https://www.fis-ski.com/DB/v2/download/homologation/34783/certificate)
  - SHA-256: `0b2037967635606cbe0c6f0b614cb63816716a9f9d827503a446aab3461bd006`
- [courchevel-hs132-2023.pdf](courchevel-hs132-2023.pdf) ／ [FIS公式](https://www.fis-ski.com/DB/v2/download/homologation/34785/certificate)
  - SHA-256: `09250fac5d3fc1f33e51545e31f7c1415c0bc7b11ca201e29ef1958cf6aa27d7`
- [planica-hs240-2026.pdf](planica-hs240-2026.pdf) ／ [FIS公式](https://www.fis-ski.com/DB/v2/download/homologation/38527/certificate)
  - SHA-256: `2f67927bd5d964d9e345b08dedda37070e630eaaf6ac3ba7a1eec6ee4e117807`
