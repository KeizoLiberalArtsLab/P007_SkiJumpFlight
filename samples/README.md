# 論文サンプル

出典：[Schmölzer & Müller (2002), The importance of being light: aerodynamic forces and weight in ski jumping](https://doi.org/10.1016/S0021-9290(02)00066-0)。

- `schmoelzer-2002-table4a-areas.csv`：Table 4(a)の時刻別揚力面積L・抗力面積D［m²］。表の10点を転記。点間は線形補間し、5.5秒以後は最終値を保持します。
- `schmoelzer-2002-model-a-reconstructed-forces.csv`：上記面積から再計算したFL・Fd［N］。原著の生データや図を読み取った数値ではありません。

再計算条件：質量65 kg、助走速度26 m/s、踏切台の下向き角11°、台に垂直な蹴り上げ速度2.5 m/s、無風、空気密度1.15 kg/m³、g=9.81 m/s²。揚力は対気速度に垂直、抗力は逆向きとし、RK4・0.001秒刻みで4.32秒まで積分し、0.01秒ごとの値を保存しています。

再生成：リポジトリのルートで `node scripts/build-paper-sample.mjs`。

「論文条件で計算」ボタンは、原著の踏切条件と札幌K120の復元プロフィール、Table 4(a)面積時系列を一括設定します。論文の参照結果との数値照合についてはルートREADMEを参照してください。通常のN形式CSV読み込みでは他の条件は変わりません。N形式では生成時の力が固定され、条件変更による大きさの変化は計算されません。条件変更には面積CSVを推奨します。
