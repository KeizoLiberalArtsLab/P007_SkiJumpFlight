const staticEnglish = new Map(Object.entries({
 "体重、初速、揚力と抗力を変えて、スキージャンプの飛行軌跡を比較する力学学習アプリ。": "An interactive physics lab for comparing ski jump trajectories by changing mass, takeoff speed, lift, and drag.",
 "スキージャンプ飛行ラボ": "Ski Jump Flight Lab",
 "北翔大学 HOKUSHO UNIVERSITY": "Hokusho University",
 "揚力と抗力で、飛び方はどう変わる？": "How do lift and drag change the flight?",
 "クールシュヴェルとプラニツァのジャンプ台で、装備込みの体重・初速・空気力を変えて飛行軌跡を確かめよう。": "Explore how mass (including equipment), inrun speed, and aerodynamic forces change the flight path on the Courchevel and Planica hills.",
 "学習用モデルについて：": "About this educational model:",
 "本アプリは力学学習を目的として、多くの前提条件や仮定を置いた簡略化モデルです。実際のスキージャンプ競技は、選手の姿勢や動作、風、用具の特性などが相互に影響する、さらに複雑な現象です。表示される軌跡や飛距離は学習用の参考値であり、実際の競技成績を正確に予測するものではありません。": "This app uses a simplified model with many assumptions to teach mechanics. Real ski jumping is more complex: posture, motion, wind, and equipment all interact. The displayed trajectories and distances are for learning and are not accurate predictions of competition results.",
 "飛行の条件": "Flight conditions",
 "ジャンプ台": "Jumping hill",
 "ノーマルヒル": "Normal hill",
 "クールシュヴェル K90 / HS96": "Courchevel K90 / HS96",
 "ラージヒル": "Large hill",
 "クールシュヴェル K125 / HS132": "Courchevel K125 / HS132",
 "フライングヒル": "Flying hill",
 "プラニツァ K200 / HS240": "Planica K200 / HS240",
 "論文データ": "Research data",
 "出典：B. Schmölzer・W. Müller（2002）": "Source: B. Schmölzer and W. Müller (2002)",
 "台の選択時に、65 kg・93.6 km/h・踏切斜度11°・蹴り上げ2.5 m/s・空気密度1.15 kg/m³・Table 4(a)のL・Dを設定します。": "Selecting this hill sets the mass to 65 kg, inrun speed to 93.6 km/h, takeoff slope to 11°, push-off speed to 2.5 m/s, air density to 1.15 kg/m³, and L and D to the values from Table 4(a).",
 "体重": "Mass",
 "装備込み": "including equipment",
 "体重のスライダー": "Mass slider",
 "助走速度": "Inrun speed",
 "踏切台に沿う速度": "along the takeoff ramp",
 "初速のスライダー": "Inrun speed slider",
 "踏切角度は台ごとの値を使用し、蹴り上げ速度は2.5 m/s（踏切台に垂直）に固定しています。": "The takeoff angle depends on the selected hill. The push-off speed perpendicular to the ramp is fixed at 2.5 m/s.",
 "空気力の与え方": "Aerodynamic force input",
 "基準値から計算": "Calculate from reference values",
 "時間関数CSVから入力": "Load a time-series CSV",
 "基準揚力 F": "Reference lift F",
 "対気速度25 m/sでの値": "at 25 m/s airspeed",
 "揚力のスライダー": "Lift slider",
 "基準抗力 F": "Reference drag F",
 "抗力のスライダー": "Drag slider",
 "時刻・揚力・抗力のCSV": "CSV of time, lift, and drag",
 "論文ベースのサンプルを読み込む": "Load the paper-based sample",
 "CSVを選択してください。": "Select a CSV file.",
 "CSV最終時刻のあと": "After the last CSV timestamp",
 "最後の値を維持する": "Hold the last values",
 "CSV最終時刻で計算を終了": "Stop at the last timestamp",
 "列名：": "Column names:",
 "時刻は0秒から昇順、データ間は線形補間します。力はN単位の実際の値を入力してください。": "Start at 0 s and list timestamps in ascending order. Values are linearly interpolated. Enter actual forces in newtons.",
 "FL・Fdサンプルを保存": "Download the FL and Fd sample",
 "サンプルの由来・面積データ": "Sample provenance and area data",
 "Schmölzer & Müller (2002) Table 4(a)のL・Dと論文の初期条件から再計算したFL(t)・Fd(t)です。図4(c)の原データや著者配布データではありません。": "FL(t) and Fd(t) were recalculated from L and D in Table 4(a) of Schmölzer & Müller (2002) and the paper's initial conditions. These are not the original data from Figure 4(c) or data supplied by the authors.",
 "質量65 kg、助走26 m/s、踏切斜度11°、踏切に垂直な速度2.5 m/s、空気密度1.15 kg/m³、無風。0〜4.32秒の433行です。読込時にアプリの体重・初速・台などは変更しません。": "Mass: 65 kg; inrun speed: 26 m/s; takeoff slope: 11°; perpendicular push-off speed: 2.5 m/s; air density: 1.15 kg/m³; no wind. The sample contains 433 rows from 0 to 4.32 s. Loading it does not change the mass, inrun speed, or selected hill.",
 "「論文データ」の選択は、65 kg、26 m/s、踏切斜度11°、蹴り上げ2.5 m/s、無風、密度1.15 kg/m³とTable 4(a)の面積データを一括設定します。": "Selecting Research data applies the paper's conditions together: 65 kg, 26 m/s, 11° takeoff slope, 2.5 m/s push-off speed, no wind, air density of 1.15 kg/m³, and the area data from Table 4(a).",
 "Table 4(a)のL・D表値CSVを保存": "Download Table 4(a) L and D values as CSV",
 "面積CSVも": "An area CSV can also be loaded using",
 "で読み込めます。空気密度1.15 kg/m³と現在の対気速度から、FL・Fdを計算します。": ". FL and Fd are calculated from the current airspeed and an air density of 1.15 kg/m³.",
 "参考論文": "Reference paper",
 "初期条件に戻す": "Reset conditions",
 "FL・Fdは対気速度25 m/sでの基準値です。実際の力は対気速度の2乗で変化します。設定した踏切斜度に沿う速度と、台に垂直な蹴り上げ速度を合成します。": "FL and Fd are reference values at an airspeed of 25 m/s. Actual forces scale with the square of airspeed. Initial velocity combines motion along the takeoff slope and push-off perpendicular to the ramp.",
 "飛行のシミュレーション": "Flight simulation",
 "計算済み": "Ready",
 "ジャンプ台と選手の飛行軌跡。横軸は水平距離、縦軸は踏切点を0とした高さ。": "Jumping hill and flight path. The horizontal axis is horizontal distance. Height is measured relative to takeoff.",
 "飛行軌跡はこのブラウザで描画されます。": "The flight path is drawn in this browser.",
 "飛距離": "Jump distance",
 "K点": "K point",
 "HS点": "HS point",
 "飛行を再生": "Play flight",
 "出発点へ": "Back to takeoff",
 "再生速度": "Playback speed",
 "0.5倍": "0.5×",
 "1倍": "1×",
 "2倍": "2×",
 "経過時間": "Elapsed time",
 "飛行時刻": "Flight time",
 "力の矢印を表示": "Show force arrows",
 "揚力と抗力の波形編集": "Lift and drag waveform editor",
 "揚力・抗力の時間変化": "Lift and drag over time",
 "編集する波形": "Waveform to edit",
 "揚力 FL（緑）": "Lift FL (green)",
 "抗力 Fd（青）": "Drag Fd (blue)",
 "読み込み時に戻す": "Restore imported values",
 "編集した波形をCSVで保存": "Download edited waveform as CSV",
 "横軸は時刻。緑は揚力、青は抗力。波形付近を上下にドラッグして編集。": "The horizontal axis is time. Lift is green and drag is blue. Drag up or down near a waveform to edit it.",
 "緑：揚力 ／ 青：抗力 ／ 灰色の点線：読み込み時の波形": "Green: lift / Blue: drag / Gray dotted line: imported waveform",
 "編集する波形を選び、点や線の近くを上下にドラッグしてください。周囲の波形も滑らかに変わり、飛行を再計算します。時刻は固定です。面積CSVの場合はL・D［m²］を編集します。": "Select a waveform and drag up or down near its points or line. The nearby values change smoothly and the flight is recalculated. Timestamps stay fixed. For an area CSV, you are editing L and D in m².",
 "揚抗比のグラフ": "Lift-to-drag ratio graph",
 "揚抗比の時間変化": "Lift-to-drag ratio over time",
 "飛行中の速さの変化（km/h）": "Flight speed over time (km/h)",
 "横軸は時間、縦軸は速さ（km/h）": "Horizontal axis: time. Vertical axis: speed (km/h).",
 "緑線：飛行中の速さ ／ 点：現在の再生時刻": "Green line: flight speed / Dot: current playback time",
 "競技と同じ0.5 m単位": "in 0.5 m increments, as in competition",
 "詳細データをCSVで保存": "Download detailed data as CSV",
 "使用したFIS公認証PDF": "FIS hill certificate (PDF)",
 "揚力は、ずっと真上を向くわけではない": "Lift does not always point straight up",
 "抗力は選手の対気速度と逆向き、揚力は対気速度に垂直な上側に作用します。空気は静止しているものとし、飛行速度に応じて空気力が変化します。矢印を表示して、軌跡とともに向きが変わる様子を見てみましょう。": "Drag acts opposite to the jumper’s air velocity. Lift acts perpendicular to that velocity, on its upper side. The model assumes still air, and the forces change with flight speed. Turn on the arrows and watch their directions change along the trajectory.",
 "揚力": "Lift",
 "抗力": "Drag",
 "mg 重力": "mg Gravity",
 "矢印は共通の縮尺": "Arrows use the same scale",
 "計算モデルと参考資料": "Model and references",
 "飛行の計算": "Flight calculation",
 "選手と装備を1つの質点として扱います。xは前方、yは上向き。空気は静止しているものとします。対気速度a = (vx, vy)、単位方向u = a/|a|として、抗力は−Fd u、揚力はFL (−uy, ux)、重力は(0, −mg)。これらの合力を質量で割って加速度を計算します。RK4法・0.01秒刻みで積分し、斜面との交点を刻み内で探索して着地を判定します。": "The jumper and equipment are modeled as one point mass. The x-axis points forward and the y-axis upward. The air is still. For air velocity a = (vx, vy) and unit vector u = a/|a|, drag is −Fd u, lift is FL (−uy, ux), and gravity is (0, −mg). Acceleration is the net force divided by mass. The model integrates with RK4 at 0.01 s intervals and locates the landing by finding the slope intersection within a step.",
 "入力したFL・Fdは対気速度25 m/sでの基準値。実際の揚力・抗力はそれぞれ（対気速度 / 25）²倍とします。空気密度と空力特性を一定とする単純化で、姿勢変化・突風・鉛直風は省略しています。計算は無風条件です。回転と着地動作は省略しています。揚力の上側の定義は前進中に適用し、前進が止まる設定では計算を終了します。30秒以内に着地しない場合も、その旨を表示します。": "The inputs FL and Fd are reference values at 25 m/s airspeed. Actual lift and drag are each multiplied by (airspeed / 25)². Air density and aerodynamic properties are held constant; changes in posture, gusts, and vertical wind are omitted. The calculation assumes no wind and omits rotation and landing movements. The upward-side definition of lift applies during forward flight. If forward motion stops or no landing occurs within 30 s, the app reports the reason.",
 "ジャンプ台のプロフィール": "Jumping hill profiles",
 "ノーマルはクールシュヴェルW90（K90 / HS96）、ラージは同W125（K125 / HS132）、フライングはプラニツァ・レタルニツァ（K200 / HS240）。クールシュヴェルは2023年、プラニツァは2026年のFIS公認証に基づきます。2030年五輪用の最終設計を意味しません。": "Normal: Courchevel W90 (K90 / HS96); large: Courchevel W125 (K125 / HS132); flying: Planica Letalnica (K200 / HS240). The profiles are based on the 2023 Courchevel and 2026 Planica FIS certificates. They are not the final designs for the 2030 Olympics.",
 "K点の水平・鉛直座標と踏切高さ、P・K・Lの勾配、P–K・K–Lの斜面長を使用し、P–KとK–Lは接線が連続する円弧（同じ勾配なら直線）で復元します。ノールは踏切下で水平と仮定した三次補間、Lからアウトランは端点と勾配を結ぶ三次補間です。公認証だけでは確定しない曲率分布やプラニツァのクロソイド全体は厳密に再現していません。公認証のr1は助走路の半径であり、ノールの半径には使用しません。": "The model uses the horizontal and vertical coordinates of K, the takeoff height, the inclinations at P, K and L, and the P–K and K–L slope lengths. The two segments are reconstructed as tangent-continuous circular arcs (straight lines when the inclinations match). Cubic interpolation connects the knoll, assumed horizontal directly below takeoff, and connects L to the outrun. The certificates do not fully specify the curvature distribution or the entire Planica clothoid, so these are not exactly reproduced. The certificate’s r1 is the inrun radius, not the knoll radius.",
 "距離目盛は公認証のP・K・HS位置で校正し、その間は斜面長に比例させています。公認証の区間長と整数のP・K・HS表記に小さな差がある場合も、各標識位置の値を保持します。台を選び直すと踏切台の斜度を公認値へ更新します。体重を65 kg、助走速度をノーマル80・ラージ90・フライング100 km/hに設定します。論文データは論文条件の93.6 km/hです。": "The distance scale is calibrated at the P, K, and HS positions on each certificate and varies with slope length between them. The scale preserves each marker even when certified segment lengths differ slightly from the integer marker labels. Switching hills sets the certified takeoff angle, a mass of 65 kg, and an inrun speed of 80, 90, or 100 km/h for the normal, large, or flying hill. The research-data preset uses 93.6 km/h.",
 "時間関数CSV": "Time-series CSV",
 "力CSVは time_s,FL_N,Fd_N、面積CSVは time_s,L_m2,D_m2 の3列が必要です。UTF-8、カンマ区切り（セミコロン・タブも対応）。最初の時刻は0、2行以上、時刻は重複なく昇順、値は0以上の有限値です。空欄・重複時刻・負の値はエラーにします。補間は線形、最終時刻の後は選択により最終値を維持するか計算を終了します。": "A force CSV requires time_s,FL_N,Fd_N; an area CSV requires time_s,L_m2,D_m2. Use UTF-8 with commas (semicolons and tabs are also accepted). Include at least two data rows. Start at 0 s, list strictly increasing timestamps, and enter finite, nonnegative values. Blanks, duplicate timestamps, and negative values are rejected. Values are linearly interpolated. After the final timestamp, either hold the last values or stop the calculation.",
 "力CSVのFL・Fd[N]はそのまま使い、速度2乗の補正を重ねません。力の大きさはCSVに従い、飛行速度による向きだけ変化します。速度による大きさの変化も計算したい場合は面積CSVを使ってください。面積CSVは密度1.15 kg/m³で 0.5ρLv_air²、0.5ρDv_air² を計算します。読み込んだファイルはブラウザ内のみで処理します。": "For a force CSV, FL and Fd in newtons are used directly without further speed-squared adjustment. The CSV sets the magnitudes; the direction changes with flight velocity. To account for changes in magnitude with speed, use an area CSV. The model computes 0.5ρLv_air² and 0.5ρDv_air² at an air density of 1.15 kg/m³. Files are processed only in the browser.",
 "飛距離の表示": "How jump distance is displayed",
 "ICR第415.1条の斜面上の距離目盛と第432条の0.5 m精度を参考に、公認証のP・K・HS目盛を基準に斜面長から着地点の距離を求めます。論文データの論文台はK点を基準に斜面弧長で換算します。画面表示は最も近い0.5 mに四捨五入します（この模型での表示方法）。K/2より手前やHS+5 mより先も同じ目盛を延長した参考値です。質点が斜面に達した地点を足の着地点とみなす近似で、公認のビデオ計測そのものではありません。水平距離・直線斜距離・飛行時間・速度・斜面への進入角・空気力はCSVに保存します。飛型点、距離点、風・ゲート補正点は計算していません。": "Using the slope markings in FIS ICR §415.1 and the 0.5 m precision in §432 as references, the app computes the landing distance along the slope using the certified P, K, and HS markers. The research hill uses slope arc length relative to K. The app rounds to the nearest 0.5 m and extrapolates the scale for landings short of K/2 or beyond HS + 5 m. It treats where the point mass meets the slope as foot contact, which is not official video measurement. The CSV includes horizontal and straight-line distances, flight time, speed, approach angle to the slope, and aerodynamic forces. Style points, distance points, and wind and gate compensation are not computed.",
 "参考資料": "References",
 "FIS ICR 第415.1・432条：飛距離の計測": "FIS ICR §§415.1 and 432: measuring jump distance",
 "FISの最新規則・資料一覧": "Latest FIS rules and documents",
 "論文サンプルの由来はCSV入力欄に記載しています。通常の3種類はFIS公認証に基づく復元形状です。論文条件はFig.4の論文データK120のK点（103.391, −59.449 m）と着地斜度37°を使用し、ノールは半径105 mで接続、K点以後20 mから半径120 mでアウトランへ接続した復元形状です。公認設計図全体の完全復元ではありません。原著の112.5 m・4.32秒・28.69 m/sに対し、本実装は約112.52 m・4.319秒・28.70 m/sです。": "The CSV input section explains the provenance of the paper-based sample. The three standard hills are reconstructed from FIS certificates. The research K120 hill uses the K-point coordinates (103.391, −59.449 m) and slope angle of 37° from Figure 4. The reconstruction uses a 105 m knoll radius and a 120 m radius for the transition to the outrun, starting 20 m beyond K. It is not a complete reconstruction of the certified design. The paper reports 112.5 m, 4.32 s, and 28.69 m/s; this implementation gives about 112.52 m, 4.319 s, and 28.70 m/s.",
 "力学学習シリーズ / 飛行軌跡と空気力": "Physics Playground / Flight Paths and Aerodynamic Forces",
 "表示言語": "Language"
}));

const storageKey = 'p007.language';
let language = 'ja';
const bindings = [];
export const t = (ja, en) => language === 'en' ? en : ja;

export function setLanguage(value) {
 language = value === 'en' ? 'en' : 'ja';
 document.documentElement.lang = language;
 document.getElementById('language').value = language;
 for (const {node, property, ja, en, prefix, suffix} of bindings) {
  const value = prefix + t(ja, en) + suffix;
  if (property) node.setAttribute(property, value);
  else node.nodeValue = value;
 }
 try { localStorage.setItem(storageKey, language); } catch { /* Storage may be blocked. */ }
}

export function initLanguage() {
 const walker = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_TEXT);
 while (walker.nextNode()) {
  const node = walker.currentNode, original = node.nodeValue, ja = original.trim();
  if (!staticEnglish.has(ja)) continue;
  const prefix = original.slice(0, original.indexOf(ja));
  const suffix = original.slice(prefix.length + ja.length);
  bindings.push({node, ja, en: staticEnglish.get(ja), prefix, suffix});
 }
 for (const node of document.querySelectorAll('[aria-label], img[alt], meta[name=description]')) {
  for (const property of ['aria-label', 'alt', 'content']) {
   const ja = node.getAttribute(property);
   if (staticEnglish.has(ja)) bindings.push({node, property, ja, en: staticEnglish.get(ja), prefix:'', suffix:''});
  }
 }
 let saved;
 try { saved = localStorage.getItem(storageKey); } catch { /* Japanese remains the default. */ }
 setLanguage(saved);
}

const errorEnglish = new Map(Object.entries({
 '助走速度は36.0〜144.0 km/h、0.1 km/h刻みで入力してください。':'Enter an inrun speed between 36.0 and 144.0 km/h in 0.1 km/h increments.',
 '時刻・揚力・抗力のCSVを選択するか、論文サンプルを読み込んでください。':'Choose a time, lift, and drag CSV or load the sample from the paper.',
 'サンプルを取得できませんでした。':'Could not load the sample.',
 '論文データを取得できませんでした。':'Could not load the research data.',
 '揚力・抗力には0以上の有限値を指定してください。':'Lift and drag must be finite and nonnegative.',
 '踏切斜度は0〜20°、蹴り上げ速度は0〜5 m/sにしてください。':'Use a takeoff angle of 0–20° and a push-off speed of 0–5 m/s.',
 'すべてのパラメータに数値を入力してください。':'Enter a number for every parameter.',
 '入力範囲を確認してください。':'Check the allowed input ranges.',
 '自然風は−3〜+3 m/sで入力してください。':'Enter a wind speed between −3 and +3 m/s.',
 'この条件では計算を続けられません。':'The calculation cannot continue with these settings.',
 'ジャンプ台を選択してください。':'Select a jumping hill.',
 'CSVの引用符の後に余分な文字があります。':'Extra characters follow a closing quote in the CSV.',
 'CSVの引用符が閉じられていません。':'A quoted field in the CSV has no closing quote.',
 'CSVは5 MB以下にしてください。':'Use a CSV file no larger than 5 MB.',
 'ヘッダーと2行以上の時系列データが必要です。':'A header and at least two time-series rows are required.',
 'CSVは10万行以下にしてください。':'The CSV must have no more than 100,000 data rows.',
 'FL_N・Fd_NとL_m2・D_m2は、どちらか一組だけ指定してください。':'Provide either FL_N and Fd_N or L_m2 and D_m2, not both.',
 '列名は time_s,FL_N,Fd_N（力）または time_s,L_m2,D_m2（面積）にしてください。':'Use columns time_s,FL_N,Fd_N (force) or time_s,L_m2,D_m2 (area).',
 '最初の時刻は0秒にしてください。':'The first timestamp must be 0 s.',
 '列数がヘッダーと一致しません。':'The number of columns does not match the header.',
 '時刻・揚力・抗力の空欄があります。':'A time, lift, or drag value is missing.',
 '有限の数値を入力してください。':'Enter finite numbers.',
 '時刻・揚力・抗力は0以上にしてください。':'Time, lift, and drag must be nonnegative.',
 '時刻は重複なく昇順にしてください。':'Timestamps must be strictly increasing.',
 '単位と値を確認してください（時刻3600秒以下、力10000 N以下、面積20 m²以下）。':'Check units and values (time ≤ 3,600 s, force ≤ 10,000 N, area ≤ 20 m²).',
}));
export function translateError(message) {
 if (language === 'ja') return message;
 if (errorEnglish.has(message)) return errorEnglish.get(message);
 const row = /^(\d+)行目：(.+)$/.exec(message);
 if (row && errorEnglish.has(row[2])) return `Row ${row[1]}: ${errorEnglish.get(row[2])}`;
 const duplicate = /^(\w+)に対応する列が複数あります。列名を確認してください。$/.exec(message);
 if (duplicate) return `Multiple columns match "${duplicate[1]}". Check the column names.`;
 return message;
}
