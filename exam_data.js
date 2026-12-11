/**
 * 2027年 共通テスト「情報Ⅰ」第2回 予想模試（未出題ド定番スペシャル・60分・全46設問・100点満点）
 * 教科書『最新 情報Ⅰ』の超代表単元でありながら共通テスト公式過去問で未出題のテーマだけで構成！
 * ※ 全46設問の数値・アルゴリズムはPythonで完全検算済み・文長バイアス0・ネタバレ0設計
 */

const GH_BASE = 'https://kawahara-ryu.github.io';

window.MOCK_EXAM_2027_VOL2 = {
    meta: {
        title: '2027年 共通テスト「情報Ⅰ」第2回 予想模試',
        subtitle: '教科書ド定番 × 共通テスト未出題スペシャル（60分・全46設問・100点満点）',
        totalScore: 100,
        timeLimitSec: 3600,
        nationalAvgRef: 56.59,
        passcode: '未出題の教科書ド定番を全制覇してコタツで14時間寝るハム'
    },

    // 9:16 スマホ直前カンペPNG用の最重要公式4選
    cramFormulas: [
        {
            head: '① ランレングス圧縮 ＆ 2の補数 ＆ IPv4サブネット',
            body: '2の補数＝全ビット反転＋1（8bit範囲：−128〜＋127）。IPv4 /28 はホスト部4bit → 2⁴−2＝14台。連長圧縮は交互模様で逆に膨張！'
        },
        {
            head: '② 水平垂直パリティ訂正 ＆ リボ払い絶対参照',
            body: '偶数パリティで1の個数が奇数の「行と列の交点」を反転訂正！表計算の下コピーで定数セルは絶対参照（\u0024B\u00242）で固定する。'
        },
        {
            head: '③ 選択ソート vs 挿入ソート ＆ モンテカルロ法',
            body: '選択ソートは比較常に n(n−1)/2 だが交換最大 n−1 回。挿入ソートは昇順済なら比較 n−1 回！円周率 π ≈ 4 × (x²+y²<=1の点数 ÷ N)。'
        },
        {
            head: '④ シンプソンのパラドックス ＆ 偏差値 ＆ 重回帰・尺度',
            body: '全体と層別で結果逆転＝交絡因子の偏り。Z=(x−平均)/標準偏差、偏差値=50+10Z。決定係数 R²=r²。比率計算OKは「比例尺度」のみ！'
        }
    ],

    // 直前公式＆読解ポイント集（虎の巻モーダル用タブ）
    toraTabs: [
        {
            label: '第1問：技法・色彩・誤差・IP',
            html: `
                <h4>💡 問題解決技法 ＆ CCライセンス</h4>
                <ul>
                    <li><strong>ブレインストーミング4原則</strong>：批判厳禁・自由奔放・質より量・結合改善。出た意見をグループ化するのが <strong>KJ法</strong>、原因を深掘りするのが <strong>特性要因図</strong>。</li>
                    <li><strong>CCライセンス</strong>：<code>BY</code>（表示）・<code>NC</code>（非営利）・<code>ND</code>（改変禁止）・<code>SA</code>（継承）。<code>CC BY-NC-SA</code> は改変OKだが同じ条件で公開する義務がある！</li>
                </ul>
                <h4>🎨 デザイン4原則 ＆ 光/色の三原色</h4>
                <ul>
                    <li><strong>4原則</strong>：近接（関連を近づける）・整列（線を揃える）・反復（ルール統一）・対比（メリハリ）。</li>
                    <li><strong>RGB（光の三原色）</strong>＝加法混色（全部混ぜると白）、<strong>CMY（色の三原色）</strong>＝減法混色（全部混ぜると黒）。</li>
                </ul>
                <h4>🔢 2の補数・計算誤差・IPv4サブネット</h4>
                <ul>
                    <li><strong>8bit 2の補数</strong>：全ビット反転して＋1。範囲は <code>-128〜+127</code>。結果が範囲外に出ると符号が反転する<strong>オーバーフロー</strong>発生。</li>
                    <li><strong>誤差</strong>：2進無限循環の切り捨て＝<strong>丸め誤差</strong>、大小差の加算＝<strong>情報落ち</strong>、近い数の減算＝<strong>桁落ち</strong>。</li>
                    <li><strong>サブネットホスト数</strong>：ホスト部 <code>h</code> ビットなら <code>2^h - 2</code> 台（ネットワーク＆ブロードキャストの2個を引く）。</li>
                </ul>
            `
        },
        {
            label: '第2問：パリティ・暗号・リボ払い',
            html: `
                <h4>✅ 水平垂直パリティビット（誤り検出＆訂正）</h4>
                <ul>
                    <li><strong>偶数パリティ</strong>：パリティビットを含めた1の個数が常に偶数になるよう付加。</li>
                    <li><strong>1ビット誤り訂正</strong>：受信後、1の個数が奇数になった「行」と「列」の交点ビットを反転すれば自動復元できる！ただし同一行の2ビット同時誤りは行パリティでは見抜けない。</li>
                </ul>
                <h4>🔐 ハイブリッド暗号（HTTPS / TLS）＆ Web防御</h4>
                <ul>
                    <li>通信本体は高速な<strong>共通鍵暗号</strong>で暗号化し、その共通鍵の受け渡しだけ<strong>サーバの公開鍵</strong>で暗号化して安全に配送する。</li>
                    <li><strong>SQLインジェクション</strong>はプレースホルダ（バインド機構）、<strong>XSS</strong>はHTMLエスケープで防御。</li>
                </ul>
                <h4>💰 確定的モデル（リボ払い）＆ 絶対参照</h4>
                <ul>
                    <li>毎月の利息＝<code>INT(前月残高 × 年利 ÷ 12)</code>。表計算で下にコピーしても参照先がズレないよう、年利セルは <code>&#36;B&#36;2</code>（<strong>絶対参照</strong>）で固定する。</li>
                    <li>毎月の返済額が初月利息を下回ると、残高が減らずに増え続けて永久に完済できない！</li>
                </ul>
            `
        },
        {
            label: '第3問：選択/挿入ソート・π近似',
            html: `
                <h4>🔁 選択ソート vs 挿入ソート（特徴の対比）</h4>
                <ul>
                    <li><strong>選択ソート</strong>：未整列部分から最小値の位置 <code>min_idx</code> を探し、先頭 <code>i</code> と最大1回だけ交換。比較回数は常に <code>n(n-1)÷2</code> だが、交換回数が最大 <code>n-1</code> 回と少ない！</li>
                    <li><strong>挿入ソート</strong>：取り出した <code>key = A[i]</code> を整列済みの左部分へ右シフトしながら差し込む。継続条件は <code>j &gt;= 0 かつ A[j] &gt; key</code>。ほぼ昇順のデータなら比較回数が劇的に少なく最良 <code>n-1</code> 回！</li>
                </ul>
                <h4>🎯 モンテカルロ法による円周率 π 近似</h4>
                <ul>
                    <li>一辺1の正方形（面積1）内に一様乱数 <code>(x, y)</code> を <code>N</code> 個打ち、半径1の四分円（面積 <code>π/4</code>）に入る条件 <code>x * x + y * y &lt;= 1</code> を満たす個数 <code>cnt</code> を数える。</li>
                    <li><code>cnt / N ≈ π / 4</code> より、推定値は <strong><code>4 * cnt / N</code></strong>！試行回数 <code>N</code> を増やすほど大数の法則で真値へ近づく傾向がある。</li>
                </ul>
            `
        },
        {
            label: '第4問：層別・偏差値・重回帰・尺度',
            html: `
                <h4>📊 クロス集計表 ＆ シンプソンのパラドックス</h4>
                <ul>
                    <li>全体集計ではA案が有利なのに、学年別・男女別などで<strong>層別</strong>すると全層でB案が有利に逆転する現象。原因は<strong>交絡因子（層ごとの人数比の偏り）</strong>！</li>
                </ul>
                <h4>📏 標準化（Zスコア）＆ 偏差値</h4>
                <ul>
                    <li><code>Z = (得点 − 平均値) ÷ 標準偏差</code>（標準化後の平均は常に <code>0</code>、標準偏差は常に <code>1</code>）。</li>
                    <li><strong>偏差値</strong> ＝ <code>50 + 10 × Z</code>。平均点も散らばりも異なる2科目の相対順位を公平に比べられる！</li>
                </ul>
                <h4>📈 重回帰分析・決定係数・4つの尺度水準</h4>
                <ul>
                    <li><strong>決定係数 R²</strong>（単回帰では <code>r²</code>）：目的変数の変動のうち回帰式で説明できる割合（0〜1）。</li>
                    <li><strong>尺度水準</strong>：<strong>名義</strong>（分類のみ：番号）→ <strong>順序</strong>（大小のみ：順位）→ <strong>間隔</strong>（差のみ有効・0は無でない：摂氏℃）→ <strong>比例</strong>（絶対零度あり・倍率計算OK：売上・人数・長さ）。</li>
                </ul>
            `
        }
    ],

    sections: [
        // ====================================================================
        // 第1問（20点・小問集合・10空欄 ア〜コ・完全未出題オールスターズ）
        // ====================================================================
        {
            id: 'sec1',
            number: 1,
            shortTitle: '第1問',
            title: '第1問 小問集合（問題解決・CC・デザイン4原則・色彩・連長圧縮・2の補数・誤差・IPv4サブネット）',
            scoreTotal: 20,
            targetMinutes: 12,
            castName: 'メガネハムスター ＆ ハチマキちくわ ＆ ブロッコリー ＆ おにぎり',
            castQuote: '「教科書にドーンと載ってるのに本試験まだ0回の定番オールスターズだハム！12分で20点満点をかき集めるぞ！」',
            passageHtml: `
                <div class="exam-lead-box">
                    <span class="exam-tag">第1問（配点 20点 / 目安12分）</span>
                    <p>次の問い（問1〜問4）に答えよ。ある高校の生徒会広報チームに所属する<strong>ハムスターさん・ちくわさん・ブロッコリーさん・おにぎりさん</strong>は、情報科の先生と相談しながら、文化祭企画の立案とポスター制作、白黒ドット絵スタンプの連長圧縮と2進演算の確認、さらに校内サブネットワークの設計を進めている。</p>
                </div>

                <div class="sub-block">
                    <h4>問1　問題解決技法・CCライセンス・SNSの情報空間</h4>
                    <p>企画立案リーダーの<strong>ハムスターさん</strong>は、新企画のアイデア出しと外部素材の権利確認、およびSNS調査時の注意点について<strong>表1-0</strong>のとおり整理し、先生と意見を交わした。</p>
                    <table class="exam-table">
                        <thead>
                            <tr><th>項目</th><th>検討中の活動内容・発見した事象</th></tr>
                        </thead>
                        <tbody>
                            <tr><td>P-01</td><td>班員6名で付箋を使いながら新企画の案を短時間で大量に出し合い、その後、出たアイデアを似た傾向のグループごとにまとめて見出しを付けて構造化したい。</td></tr>
                            <tr><td>P-02</td><td>ある背景画像サイトで、<strong>「CC BY-NC-SA」</strong>のクリエイティブ・コモンズ・ライセンスが付与されたフリー素材を見つけた。色味を加工して非営利の文化祭ポスターへ使いたい。</td></tr>
                            <tr><td>P-03</td><td>生徒アンケート前にSNSでトレンドを調べたところ、検索エンジンの最適化機能により、自分の好みや過去の閲覧履歴に合致する意見ばかりが優先表示され、反対意見が見えにくくなっていた。</td></tr>
                        </tbody>
                    </table>
                    <div class="exam-dialog">
                        <div class="dlg-line"><span class="dlg-sp">ハムスターさん：</span><span>P-01のアイデア出しでは、最初から実現できなさそうな案はすぐに却下して少数精鋭に絞った方が効率的でしょうか？また、出た意見をグループ化して整理する手法の名称も確認したいです。</span></div>
                        <div class="dlg-line"><span class="dlg-sp teacher">先生：</span><span>いや、発散思考の段階で行う<strong>ブレインストーミング</strong>では、まず質より量を重視し、奇抜な意見も歓迎して他人の案を乗せて発展させるのが鉄則だよ。そのあとに付箋をグルーピングして収束させる定番手法とセットで押さえよう（<span class="exam-uline"><span class="uline-tag">(a)</span>P-01の発想・整理技法</span>）。</span></div>
                        <div class="dlg-line"><span class="dlg-sp">ハムスターさん：</span><span>なるほど！それからP-02の <code>CC BY-NC-SA</code> ですが、「改変（加工）」をしてポスターへ載せても大丈夫でしょうか？また、P-03のように利用者の履歴に応じて見たい情報だけに囲まれてしまう現象の名前も気になります。</span></div>
                        <div class="dlg-line"><span class="dlg-sp teacher">先生：</span><span>CCライセンスの4つの条件記号（<code>BY</code>, <code>NC</code>, <code>ND</code>, <code>SA</code>）の意味を正確に区別しよう。P-02の表記には「改変禁止」を示す記号が入っていない点と、<code>SA</code> が何を求めているかがポイントだね（<span class="exam-uline"><span class="uline-tag">(b)</span>P-02の条件とP-03の現象名</span>）。</span></div>
                    </div>
                    <div class="fig-cap">表1-0B：クリエイティブ・コモンズ（CC）ライセンスを構成する4つの条件記号</div>
                    <table class="exam-table compact">
                        <thead>
                            <tr><th>記号</th><th>条件名称</th><th>意味（利用時に守るべきルール）</th></tr>
                        </thead>
                        <tbody>
                            <tr><td><code>BY</code></td><td>表示（Attribution）</td><td>原著作者のクレジット（氏名・作品名等）を表示すること</td></tr>
                            <tr><td><code>NC</code></td><td>非営利（NonCommercial）</td><td>営利目的（商業販売など）での利用を禁止すること</td></tr>
                            <tr><td><code>ND</code></td><td>改変禁止（NoDerivatives）</td><td>元の作品を加工・編集・翻訳など改変して公開することを禁止</td></tr>
                            <tr><td><code>SA</code></td><td>継承（ShareAlike）</td><td>改変した二次的著作物を公開する際は、元と同一のライセンスを付けること</td></tr>
                        </tbody>
                    </table>
                    <p class="exam-q-ref">→ 右側の空欄 <strong>【ア】（下線部(a)）・【イ】（下線部(b)）</strong> に解答せよ。</p>
                </div>

                <div class="sub-block">
                    <h4>問2　デザイン4原則と色彩表現（加法混色・減法混色）</h4>
                    <p>ポスター制作を担当する<strong>ちくわさん</strong>は、最初の下書き（改善前）が「文字がバラバラに散らばり、見出しと本文の区別がつかず読みにくい」と指摘されたため、情報デザインの<strong>4原則</strong>を用いて<strong>図1-1</strong>のように改修した。また、Web告知用ディスプレイ表示と紙の印刷物とで色味の再現方式が異なる点について<strong>図1-2</strong>にまとめた。</p>
                    <div class="dual-visual-grid">
                        <div class="svg-frame">
                            <div class="fig-cap">図1-1：ポスターレイアウトの改善比較</div>
                            <svg viewBox="0 0 320 186" class="exam-svg" aria-label="デザイン4原則の改善前と改善後比較">
                                <rect x="2" y="2" width="316" height="182" rx="10" fill="#07191A" stroke="#2DD4BF" stroke-opacity="0.45" stroke-width="1.5"/>
                                <text x="78" y="21" text-anchor="middle" fill="#FDA4AF" font-size="11" font-weight="900">改善前（雑然）</text>
                                <rect x="14" y="28" width="128" height="146" rx="6" fill="#111C22" stroke="#64748B"/>
                                <rect x="24" y="38" width="60" height="12" rx="2" fill="#94A3B8"/>
                                <rect x="70" y="58" width="62" height="10" rx="2" fill="#94A3B8"/>
                                <rect x="20" y="84" width="54" height="10" rx="2" fill="#94A3B8"/>
                                <rect x="64" y="106" width="68" height="10" rx="2" fill="#94A3B8"/>
                                <rect x="34" y="132" width="76" height="10" rx="2" fill="#94A3B8"/>
                                <text x="78" y="164" text-anchor="middle" fill="#94A3B8" font-size="9">左端バラバラ・大きさ同一</text>

                                <text x="160" y="104" text-anchor="middle" fill="#FDE047" font-size="16" font-weight="900">➡</text>

                                <text x="242" y="21" text-anchor="middle" fill="#5EEAD4" font-size="11" font-weight="900">改善後（4原則適用）</text>
                                <rect x="178" y="28" width="128" height="146" rx="6" fill="#0F2629" stroke="#2DD4BF" stroke-width="1.8"/>
                                <rect x="190" y="38" width="104" height="18" rx="3" fill="#FDE047"/>
                                <rect x="190" y="64" width="44" height="7" rx="2" fill="#38BDF8"/>
                                <rect x="190" y="75" width="96" height="7" rx="2" fill="#CBD5E1"/>
                                <rect x="190" y="85" width="84" height="7" rx="2" fill="#CBD5E1"/>
                                <rect x="190" y="106" width="44" height="7" rx="2" fill="#38BDF8"/>
                                <rect x="190" y="117" width="96" height="7" rx="2" fill="#CBD5E1"/>
                                <rect x="190" y="127" width="76" height="7" rx="2" fill="#CBD5E1"/>
                                <line x1="187" y1="36" x2="187" y2="138" stroke="#F472B6" stroke-width="1.5" stroke-dasharray="3,2"/>
                                <text x="242" y="164" text-anchor="middle" fill="#99F6E4" font-size="9">左揃え＋塊分け＋強弱統一</text>
                            </svg>
                        </div>
                        <div class="svg-frame">
                            <div class="fig-cap">図1-2：光の三原色（RGB）vs 色の三原色（CMY）</div>
                            <svg viewBox="0 0 320 186" class="exam-svg" aria-label="RGB加法混色とCMY減法混色の比較図">
                                <rect x="2" y="2" width="316" height="182" rx="10" fill="#07191A" stroke="#A78BFA" stroke-opacity="0.55" stroke-width="1.5"/>
                                <text x="82" y="21" text-anchor="middle" fill="#E0F2FE" font-size="11" font-weight="900">ディスプレイ（RGB）</text>
                                <circle cx="82" cy="70" r="34" fill="#EF4444" fill-opacity="0.65"/>
                                <circle cx="60" cy="108" r="34" fill="#22C55E" fill-opacity="0.65"/>
                                <circle cx="104" cy="108" r="34" fill="#3B82F6" fill-opacity="0.65"/>
                                <circle cx="82" cy="95" r="13" fill="#FFFFFF"/>
                                <text x="82" y="99" text-anchor="middle" fill="#0F172A" font-size="10" font-weight="900">白</text>
                                <text x="82" y="54" text-anchor="middle" fill="#FFF" font-size="10" font-weight="900">R</text>
                                <text x="45" y="118" text-anchor="middle" fill="#FFF" font-size="10" font-weight="900">G</text>
                                <text x="119" y="118" text-anchor="middle" fill="#FFF" font-size="10" font-weight="900">B</text>
                                <text x="82" y="164" text-anchor="middle" fill="#99F6E4" font-size="9.5" font-weight="800">混ぜるほど明るくなる</text>

                                <line x1="160" y1="26" x2="160" y2="170" stroke="#334155" stroke-dasharray="4,4"/>

                                <text x="238" y="21" text-anchor="middle" fill="#FDE68A" font-size="11" font-weight="900">印刷インキ（CMY）</text>
                                <circle cx="238" cy="70" r="34" fill="#06B6D4" fill-opacity="0.72"/>
                                <circle cx="216" cy="108" r="34" fill="#EC4899" fill-opacity="0.72"/>
                                <circle cx="260" cy="108" r="34" fill="#FACC15" fill-opacity="0.75"/>
                                <circle cx="238" cy="95" r="13" fill="#0B0F19" stroke="#94A3B8"/>
                                <text x="238" y="99" text-anchor="middle" fill="#F8FAFC" font-size="10" font-weight="900">黒</text>
                                <text x="238" y="54" text-anchor="middle" fill="#0F172A" font-size="10" font-weight="900">C</text>
                                <text x="201" y="118" text-anchor="middle" fill="#FFF" font-size="10" font-weight="900">M</text>
                                <text x="275" y="118" text-anchor="middle" fill="#0F172A" font-size="10" font-weight="900">Y</text>
                                <text x="238" y="164" text-anchor="middle" fill="#FDE68A" font-size="9.5" font-weight="800">混ぜるほど暗くなる</text>
                            </svg>
                        </div>
                    </div>
                    <div class="exam-dialog">
                        <div class="dlg-line"><span class="dlg-sp">ちくわさん：</span><span>図1-1の改善前は、すべてのテキストブロックが同じくらいの大きさで左端もバラバラだったから、どこから読めばいいのか迷ってしまいました。改善後では、見出しと本文のまとまりを近づけて別ブロックとの間に十分な余白を空け、さらにピンクの破線のように左端の軸をピシッと揃えました！</span></div>
                        <div class="dlg-line"><span class="dlg-sp alt">ハムスターさん：</span><span>しかも見出しの青い帯を全セクションで統一して、大見出しだけを大きく黄色にしてメリハリを付けたから一気にプロっぽいね！ところで、Web画面上で鮮やかに見えた蛍光色のタイトルを学校のカラープリンタで印刷したら、少し暗い色味に変わったのはどうしてだろう？</span></div>
                        <div class="dlg-line"><span class="dlg-sp teacher">先生：</span><span>いいところに気づいたね！図1-2のように、液晶ディスプレイは赤・緑・青（<code>RGB</code>）の光を足し合わせる方式なのに対し、紙への印刷はシアン・マゼンタ・イエロー（<code>CMY</code>）のインキで光を吸収する方式だから、表現できる色の範囲（色域）や混色原理がまったく違うんだよ（<strong>【ウ】【エ】</strong>）。</span></div>
                    </div>
                    <p class="exam-q-ref">→ 右側の空欄 <strong>【ウ】【エ】</strong> に解答せよ。</p>
                </div>

                <div class="sub-block">
                    <h4>問3　ランレングス圧縮（連長圧縮）・2の補数・数値計算誤差</h4>
                    <p>画像・演算担当の<strong>ブロッコリーさん</strong>は、白黒2値（1画素1ビット）の横32画素の1行データを、同じ色が連続する回数でまとめる<strong>ランレングス圧縮（連長圧縮）</strong>で縮小しようとしている。圧縮規則として、「色を表す1ビット（白=<code>0</code>, 黒=<code>1</code>）＋連続個数を表す4ビット（1〜15個）」の<strong>計5ビットで1組</strong>を表すものとする。</p>
                    <div class="exam-cond-box">
                        <div class="exam-cond-title">🗜️ 比較する2種類の白黒ライン（どちらも圧縮前は 32画素 × 1 bit = 32 bit）</div>
                        <ul>
                            <li><strong>ラインA（ベタ塗り模様）</strong>：白が12画素連続 → 黒が14画素連続 → 白が6画素連続（計32画素）</li>
                            <li><strong>ラインB（市松模様）</strong>：白・黒・白・黒・…と1画素ずつ交互に32画素並ぶ（計32画素）</li>
                        </ul>
                    </div>
                    <p>また、コンピュータ内部での数値表現について、<strong>8ビットの2の補数表現</strong>を用いた負の数の表現と桁あふれ（オーバーフロー）、および浮動小数点数で生じる計算誤差（<code>0.1 + 0.2</code> が厳密に <code>0.3</code> にならない現象や、<code>1.0 × 10⁸ + 0.001</code> のように桁が大きく異なる数同士の加算で小さい数が消える現象）についても確認を行った。</p>
                    <div class="exam-dialog">
                        <div class="dlg-line"><span class="dlg-sp">ブロッコリーさん：</span><span>ラインAは「白が12個・黒が14個・白が6個」と連続しているから、1組5ビットの規則を使えばたった3組で全部表せて大幅圧縮できるね（<strong>【オ】</strong>）！じゃあラインBの市松模様も同じ規則で圧縮すればきっと半分くらいに小さくなるはずだよね？</span></div>
                        <div class="dlg-line"><span class="dlg-sp teacher">先生：</span><span>実際に1画素ずつ数えてごらん！ラインBは1画素ごとに白と黒が入れ替わるから、1組が表せるのはたった1画素分だけなんだ。32画素をそのまま圧縮するとビット数が逆にどうなるか計算してみよう（<strong>【カ】</strong>）。それから、コンピュータ内部で負の整数を表す「<strong>8ビット2の補数</strong>」（<strong>図1-3</strong>）と、浮動小数点数で起きる2種類の計算誤差の区別も確認しておこう。</span></div>
                        <div class="dlg-line"><span class="dlg-sp">ブロッコリーさん：</span><span>図1-3を見ると、<code>-19</code> を作るときはまず <code>+19</code> を2進8ビットにして全ビット反転（1の補数）し、最後に忘れず <code>+1</code> を足すんだね！しかも8ビットの符号付き範囲を超えると最上位ビット（符号ビット）が反転して正の足し算が急に負になる<strong>オーバーフロー</strong>が起きるのも気をつけよう（<strong>【キ】【ク】</strong>）。</span></div>
                    </div>
                    <div class="svg-frame">
                        <div class="fig-cap">図1-3：8ビット「2の補数」表現の生成手順と符号付き表現範囲</div>
                        <svg viewBox="0 0 540 132" class="exam-svg" aria-label="8ビット2の補数の生成手順図">
                            <rect x="2" y="2" width="536" height="128" rx="10" fill="#07191A" stroke="#2DD4BF" stroke-opacity="0.45" stroke-width="1.5"/>
                            <rect x="14" y="16" width="146" height="58" rx="7" fill="#0E2A2D" stroke="#38BDF8" stroke-width="1.5"/>
                            <text x="87" y="36" text-anchor="middle" fill="#7DD3FC" font-size="10.5" font-weight="900">① 絶対値 +19 (8bit)</text>
                            <text x="87" y="58" text-anchor="middle" fill="#F8FAFC" font-size="13" font-weight="900">0001 0011</text>

                            <text x="176" y="50" text-anchor="middle" fill="#FDE047" font-size="15" font-weight="900">➡</text>

                            <rect x="192" y="16" width="150" height="58" rx="7" fill="#1E1B3A" stroke="#A78BFA" stroke-width="1.5"/>
                            <text x="267" y="36" text-anchor="middle" fill="#DDD6FE" font-size="10.5" font-weight="900">② 全ビット反転 (1の補数)</text>
                            <text x="267" y="58" text-anchor="middle" fill="#FEF08A" font-size="13" font-weight="900">1110 1100</text>

                            <text x="358" y="50" text-anchor="middle" fill="#FDE047" font-size="15" font-weight="900">➡</text>

                            <rect x="374" y="16" width="152" height="58" rx="7" fill="#2A121C" stroke="#FB7185" stroke-width="1.8"/>
                            <text x="450" y="36" text-anchor="middle" fill="#FECDD3" font-size="10.5" font-weight="900">③ さらに +1 (2の補数)</text>
                            <text x="450" y="58" text-anchor="middle" fill="#FDE047" font-size="13" font-weight="900">[ ? (【キ】) ]</text>

                            <rect x="14" y="88" width="512" height="30" rx="6" fill="#0B2022" stroke="#2DD4BF" stroke-opacity="0.5"/>
                            <text x="270" y="107" text-anchor="middle" fill="#99F6E4" font-size="10.5" font-weight="800">最上位ビット(MSB): 0＝0以上（0〜+127） ／ 1＝負数（-128〜-1） ※ 範囲外はオーバーフロー!</text>
                        </svg>
                    </div>
                    <p class="exam-q-ref">→ 右側の空欄 <strong>【オ】【カ】【キ】【ク】</strong> に解答せよ。</p>
                </div>

                <div class="sub-block">
                    <h4>問4　IPv4サブネットマスク・NAT/DHCP・TCP vs UDP</h4>
                    <p>ネットワーク係の<strong>おにぎりさん</strong>は、文化祭実行委員会用の小規模LANを構築するため、IPv4アドレス <code>192.168.10.25</code> にサブネットマスク <code>255.255.255.240</code>（プレフィックス長 <code>/28</code>）を設定した（<strong>表1-1</strong>）。なお、<code>240</code> を8ビットの2進数で表すと <code>11110000</code> であり、サブネット内で全ビット0のネットワークアドレスと全ビット1のブロードキャストアドレスの2つは端末へ割り当てられない。</p>
                    <div class="fig-cap">表1-1：IPv4アドレスとサブネットマスクの第4オクテット（下位8ビット）の対応</div>
                    <table class="exam-table compact">
                        <thead>
                            <tr><th>項目</th><th>10進表記</th><th>第4オクテット（2進8ビット）</th><th>役割</th></tr>
                        </thead>
                        <tbody>
                            <tr><td>端末IPv4アドレス</td><td><code>192.168.10.25</code></td><td><code>0001 1001</code></td><td>前半4bit＝ネットワーク部延長 / 後半4bit＝ホスト部</td></tr>
                            <tr><td>サブネットマスク</td><td><code>255.255.255.240</code></td><td><code>1111 0000</code></td><td><code>1</code> のビットがネットワーク部（計28bit）、<code>0</code> がホスト部（4bit）</td></tr>
                        </tbody>
                    </table>
                    <p>さらに、このプライベートIPアドレスを使う校内LANの端末からインターネットへ接続するためのアドレス変換技術や自動IP付与の仕組み、および動画のライブ配信とWebページ転送におけるトランスポート層プロトコル（TCPとUDP）の使い分けについても整理した。</p>
                    <div class="exam-dialog">
                        <div class="dlg-line"><span class="dlg-sp">おにぎりさん：</span><span>表1-1の第4オクテットを見ると、端末IP <code>25</code>（<code>0001 1001</code>）とマスク <code>240</code>（<code>1111 0000</code>）のビットごとの論理積（AND）をとればネットワークアドレスが出るんだね！さらにホスト部が4ビットだから <code>2⁴ = 16</code> 個のアドレスがあるけれど、全部を端末へ割り当てられるわけじゃないんだよね（<strong>【ケ】</strong>）。</span></div>
                        <div class="dlg-line"><span class="dlg-sp teacher">先生：</span><span>そう！<strong>図1-4</strong>のように先頭のネットワークアドレスと末尾のブロードキャストアドレスの2個は予約済みなので除外するよ。また、プライベートIPからインターネットへ出る際の変換技術や、動画生配信とWeb転送でのTCP/UDPの使い分けも整理しておこう（<strong>【コ】</strong>）。</span></div>
                    </div>
                    <div class="svg-frame">
                        <div class="fig-cap">図1-4：サブネット <code>/28</code>（ホスト部4bit＝16アドレス）の割当構造とNAPT経由の外部通信</div>
                        <svg viewBox="0 0 540 124" class="exam-svg" aria-label="IPv4サブネット/28割当とNAPT構成図">
                            <rect x="2" y="2" width="536" height="120" rx="10" fill="#07191A" stroke="#2DD4BF" stroke-opacity="0.45" stroke-width="1.5"/>
                            <rect x="14" y="16" width="116" height="44" rx="6" fill="#2A121C" stroke="#FB7185" stroke-width="1.5"/>
                            <text x="72" y="34" text-anchor="middle" fill="#FECDD3" font-size="10" font-weight="900">ネットワークアドレス</text>
                            <text x="72" y="50" text-anchor="middle" fill="#FDE047" font-size="10" font-weight="900">末尾 [ ? (【ケ】) ]</text>

                            <rect x="138" y="16" width="174" height="44" rx="6" fill="#0D3B38" stroke="#2DD4BF" stroke-width="1.8"/>
                            <text x="225" y="34" text-anchor="middle" fill="#99F6E4" font-size="10" font-weight="900">端末へ割当可能なホスト範囲</text>
                            <text x="225" y="50" text-anchor="middle" fill="#FFFFFF" font-size="10.5" font-weight="900">最大 [ ? (【ケ】) ] 台</text>

                            <rect x="320" y="16" width="114" height="44" rx="6" fill="#2A121C" stroke="#FB7185" stroke-width="1.5"/>
                            <text x="377" y="34" text-anchor="middle" fill="#FECDD3" font-size="10" font-weight="900">ブロードキャスト</text>
                            <text x="377" y="50" text-anchor="middle" fill="#FDE047" font-size="10" font-weight="900">全ホストbit=1 (不可)</text>

                            <rect x="444" y="16" width="82" height="90" rx="8" fill="#1E1B3A" stroke="#A78BFA" stroke-width="1.8"/>
                            <text x="485" y="40" text-anchor="middle" fill="#DDD6FE" font-size="10" font-weight="900">校内ルータ</text>
                            <text x="485" y="59" text-anchor="middle" fill="#FDE047" font-size="9" font-weight="900">変換ゲートウェイ</text>
                            <text x="485" y="78" text-anchor="middle" fill="#99F6E4" font-size="8.8">プライベートIP</text>
                            <text x="485" y="93" text-anchor="middle" fill="#99F6E4" font-size="8.8">⇄ グローバルIP</text>

                            <rect x="14" y="72" width="420" height="34" rx="6" fill="#0B2225" stroke="#38BDF8" stroke-opacity="0.5"/>
                            <text x="224" y="93" text-anchor="middle" fill="#BAE6FD" font-size="9.5" font-weight="800">外部通信時は用途に応じて TCP / UDP を使い分けて通信（【コ】）</text>
                        </svg>
                    </div>
                    <p class="exam-q-ref">→ 右側の空欄 <strong>【ケ】【コ】</strong> に解答せよ。</p>
                </div>
            `,
            questions: [
                {
                    id: 'q1_1',
                    label: 'ア',
                    points: 2,
                    format: 'ab',
                    noShuffle: true,
                    unit: '第1章：ブレインストーミング4原則・KJ法',
                    prompt: '問1の下線部(a)（P-01）の発想・整理技法に関する次の記述 a・b の正誤の組合せとして正しいものを選べ。',
                    statements: {
                        a: 'ブレインストーミングでは議論の効率を高めるため、発言が出た瞬間に実現可能性を厳しく採点して不採用案をすぐ却下するのが原則である。',
                        b: '付箋などに書き出した多数のアイデアを似た傾向ごとにグループ化し、見出しを付けて全体を構造化する収束技法は KJ法 と呼ばれる。'
                    },
                    opts: [
                        'a：正 ／ b：正',
                        'a：正 ／ b：誤',
                        'a：誤 ／ b：正',
                        'a：誤 ／ b：誤'
                    ],
                    ans: 2,
                    explain: 'a は誤（ブレインストーミングの4原則は「批判厳禁・自由奔放・質より量・結合改善」であり、発散段階での批判・却下は厳禁！）。b は正（付箋のグルーピングと構造化を行う代表的収束技法が KJ法）。',
                    reviewApp: { title: 'たこ焼き探偵のPDCA問題解決ラボ', url: `${GH_BASE}/joho1-ch1-pdca-lab/` }
                },
                {
                    id: 'q1_2',
                    label: 'イ',
                    points: 2,
                    unit: '第1章：CCライセンス・フィルターバブル',
                    prompt: '問1の下線部(b)（P-02・P-03）について、「CC BY-NC-SA」の条件解釈と、P-03の現象名の組合せとして正しいものを選べ。',
                    opts: [
                        '原著作者表示・非営利・同一条件継承を守れば色味加工(改変)も可能 ／ フィルターバブル',
                        'SAは改変禁止を意味するため色味加工は不可だが営利販売は可能 ／ エコーチェンバー',
                        'NCは著作権放棄を意味するためクレジット表記も非営利制限も不要 ／ デジタルデバイド',
                        'BY-NC-SAは公的機関専用であり学校文化祭では許諾書がないと使用不可 ／ ソーシャルグラフ'
                    ],
                    ans: 0,
                    explain: 'CC BY-NC-SA は「表示(BY)＋非営利(NC)＋継承(SA)」。改変禁止(ND)が含まれないため加工OKで、加工物を公開する際は同じライセンスを継承する！また、アルゴリズムにより利用者の好みに合う情報ばかり提示される現象をフィルターバブルという。',
                    reviewApp: { title: '知財鑑定ラボ 著作権とCCライセンス工房', url: `${GH_BASE}/joho1-ch1-ip-copyright/` }
                },
                {
                    id: 'q1_3',
                    label: 'ウ',
                    points: 2,
                    format: 'vocab6',
                    unit: '第2章：デザイン4原則（近接・整列・反復・対比）',
                    prompt: '図1-1の改善後ポスターにおいて、「関連する見出しと説明文を近くにまとめて他ブロックと余白を空ける原則」と「左端の基準線を一直線に揃える原則」の組合せを次の語群から選べ。',
                    opts: [
                        '近接（グループ化） ／ 整列（ライン揃え）',
                        '反復（ルール統一） ／ 対比（コントラスト）',
                        '整列（ライン揃え） ／ 反復（ルール統一）',
                        '対比（メリハリ） ／ 近接（グループ化）',
                        '近接（グループ化） ／ 反復（ルール統一）',
                        '対比（メリハリ） ／ 整列（ライン揃え）'
                    ],
                    ans: 0,
                    explain: '関連情報を近づけて余白で区切るのが「近接」、左端など見えない軸で位置を揃えるのが「整列」、見出し色や書式を統一するのが「反復」、サイズや色に強弱をつけるのが「対比」！',
                    reviewApp: { title: 'ボクバナナのダメ資料レスキュー工房', url: `${GH_BASE}/joho1-ch2-slide-design/` }
                },
                {
                    id: 'q1_4',
                    label: 'エ',
                    points: 2,
                    unit: '第2・3章：RGB加法混色 vs CMY減法混色',
                    prompt: '図1-2の色彩表現について、光の三原色（RGB）と色の三原色（CMY）の混色方式および性質の組合せとして正しいものを選べ。',
                    opts: [
                        'RGBは混ぜるほど明るくなり白に近づく加法混色 ／ CMYは混ぜるほど暗くなり黒に近づく減法混色',
                        'RGBは混ぜるほど暗くなり黒に近づく減法混色 ／ CMYは混ぜるほど明るくなり白に近づく加法混色',
                        'RGBとCMYはいずれも光を足し合わせる加法混色であり、全色混合すると灰色になる',
                        'RGBは紙の印刷インキ専用の規格であり、CMYは液晶ディスプレイの発光制御に用いられる'
                    ],
                    ans: 0,
                    explain: 'ディスプレイ等の光（RGB）は重ねるほど明るくなり3色最大で白になる「加法混色」。印刷インキ（CMY、実務では黒Kを加えたCMYK）は光を吸収するため重ねるほど暗くなり黒に近づく「減法混色」！',
                    reviewApp: { title: '画像のデジタル化とRGB脱力フォトスタジオ', url: `${GH_BASE}/joho1-ch3-image-rgb/` }
                },
                {
                    id: 'q1_5',
                    label: 'オ',
                    points: 2,
                    unit: '第3章：ランレングス圧縮のビット数・圧縮率計算',
                    prompt: '問3のランレングス圧縮規則（色1bit＋連続長4bit＝1組5bit）で「ラインA（白12・黒14・白6）」を圧縮した総ビット数と、圧縮前（32bit）に対する圧縮率の組合せを選べ。',
                    opts: [
                        '圧縮後 15 bit ／ 圧縮率は約 46.9%（17 bit 削減）',
                        '圧縮後 12 bit ／ 圧縮率は約 37.5%（20 bit 削減）',
                        '圧縮後 20 bit ／ 圧縮率は約 62.5%（12 bit 削減）',
                        '圧縮後 15 bit ／ 圧縮率は約 53.1%（15 bit 削減）'
                    ],
                    ans: 0,
                    explain: 'ラインAは「(白,12)(黒,14)(白,6)」の3組で表せるため 3組 × 5bit = 15bit！圧縮率 = 圧縮後 ÷ 圧縮前 = 15 ÷ 32 = 0.46875（約46.9%）となり、17bit削減できる！',
                    reviewApp: { title: 'ゲノム文字列圧縮と脱力バイオラボ', url: `${GH_BASE}/joho1-ch3-genome-compress/` }
                },
                {
                    id: 'q1_6',
                    label: 'カ',
                    points: 2,
                    unit: '第3章：ランレングス圧縮の弱点（データ膨張）',
                    prompt: '同じ圧縮規則（1組5bit）を「ラインB（白黒が1画素ずつ交互に32画素並ぶ市松模様）」へ適用したときの結果と、ランレングス圧縮の性質として正しいものを選べ。',
                    opts: [
                        '圧縮後 160 bit となり元の5倍に膨張する（同値が連続しないデータでは逆効果になる）',
                        '圧縮後 16 bit となり元の半分に圧縮される（交互模様でも周期性があれば必ず半減する）',
                        '圧縮後 32 bit となり元のサイズと完全に一致する（可逆圧縮は決して元サイズを超えない）',
                        '圧縮後 64 bit となり元の2倍になるが、元の白黒模様の一部が失われる非可逆圧縮となる'
                    ],
                    ans: 0,
                    explain: '1画素ごとに色が変わる市松模様はすべて「連続長1」の32組になるため、32組 × 5bit = 160bit と元の32bitの5倍に膨張してしまう！ランレングス圧縮は同じ値が長く連続する画像に有効な可逆圧縮である。',
                    reviewApp: { title: 'ゲノム文字列圧縮と脱力バイオラボ', url: `${GH_BASE}/joho1-ch3-genome-compress/` }
                },
                {
                    id: 'q1_7',
                    label: 'キ',
                    points: 2,
                    format: 'vocab6',
                    unit: '第3章：8ビット2の補数・オーバーフロー',
                    prompt: '図1-3の手順により10進数の「-19」を8ビットの2の補数表現で表したビット列と、8ビット2の補数で表現可能な整数範囲の組合せを次の語群から選べ。',
                    opts: [
                        '11101101 ／ -128 〜 +127',
                        '11101100 ／ -128 〜 +127',
                        '10010011 ／ -127 〜 +127',
                        '11101101 ／ -255 〜 +255',
                        '11101110 ／ -128 〜 +127',
                        '11101100 ／ -127 〜 +128'
                    ],
                    ans: 0,
                    explain: '+19 = 00010011 → 全ビット反転（1の補数）で 11101100 → さらに +1 して 11101101！（+1忘れの 11101100 に要注意！）。8bit符号付き2の補数の表現範囲は -128 〜 +127（256通り）で、+100 + +50 = +150 のように+127を超えると最上位ビットが1になり負数と誤認される（オーバーフロー）。',
                    reviewApp: { title: '2進数・16進数と脱力バイナリカフェ', url: `${GH_BASE}/joho1-ch3-binary-cafe/` }
                },
                {
                    id: 'q1_8',
                    label: 'ク',
                    points: 2,
                    format: 'vocab6',
                    unit: '第3章：浮動小数点数と計算誤差（丸め・情報落ち）',
                    prompt: '問3にある2つの計算誤差、①「0.1 + 0.2 が厳密に 0.3 にならない誤差」と ②「1.0×10⁸ + 0.001 で小さい方の数が無視される誤差」の名称の組合せを次の語群から選べ。',
                    opts: [
                        '① 丸め誤差 ／ ② 情報落ち',
                        '① 桁落ち ／ ② 打ち切り誤差',
                        '① 情報落ち ／ ② 丸め誤差',
                        '① オーバーフロー ／ ② 桁落ち',
                        '① 丸め誤差 ／ ② 桁落ち',
                        '① 打ち切り誤差 ／ ② 情報落ち'
                    ],
                    ans: 0,
                    explain: '0.1 は2進数で 0.0001100110011... と無限循環小数になるため有限ビットで丸める際に「丸め誤差」が発生する。絶対値が極端に大きい数と小さい数を足し引きして小さい数が消えるのが「情報落ち」、ほぼ等しい2数の引き算で有効桁が減るのが「桁落ち」！',
                    reviewApp: { title: '限界ポンコツ電卓 ～コンピュータの言い訳裁判所～', url: `${GH_BASE}/joho1-ch3-calc-error/` }
                },
                {
                    id: 'q1_9',
                    label: 'ケ',
                    points: 2,
                    unit: '第5章：IPv4サブネットマスク・ネットワーク部とホスト数',
                    prompt: '表1-1の IPv4アドレス 192.168.10.25（サブネットマスク 255.255.255.240）について、この端末が属するネットワークアドレスと、同一サブネット内で端末へ割り当て可能な最大ホスト台数の組合せを選べ。',
                    opts: [
                        '192.168.10.16 ／ 最大 14 台',
                        '192.168.10.16 ／ 最大 16 台',
                        '192.168.10.0 ／ 最大 254 台',
                        '192.168.10.24 ／ 最大 14 台'
                    ],
                    ans: 0,
                    explain: '25(0001 1001) とマスク 240(1111 0000) の論理積(AND)をとると 0001 0000 = 16 → ネットワークアドレスは 192.168.10.16！ホスト部は4bit（2⁴ = 16通り）だが、ネットワークアドレス(.16)とブロードキャストアドレス(.31)の2個を除くため最大 16 − 2 = 14 台！',
                    reviewApp: { title: 'DNSとIPアドレス案内所', url: `${GH_BASE}/joho1-ch5-dns-ip-lab/` }
                },
                {
                    id: 'q1_10',
                    label: 'コ',
                    points: 2,
                    multi: 2,
                    unit: '第5章：NAT/NAPT・DHCP・TCP vs UDP',
                    prompt: '図1-4および校内LANとインターネットの通信技術（NAPT・DHCP・TCP・UDP）に関する記述として正しいものを、次の5つから 2 つ選べ（順不同・完答）。',
                    opts: [
                        'NAPT（IPマスカレード）はプライベートIPアドレスとポート番号をグローバルIP側へ対応付け、複数端末の同時外部通信を可能にする。',
                        'DHCP はドメイン名から対応するIPアドレスを検索して返す仕組みであり、Webサイトの暗号化も同時に行う。',
                        'TCP はパケットの到達確認や再送制御を一切省くことで、通信の確実性よりも遅延の少なさを最優先するプロトコルである。',
                        'UDP は再送制御を省くことでリアルタイム性を高められるため、多少の欠損より低遅延が重要な動画生配信や音声通話に適している。',
                        'プライベートIPアドレスは世界中のインターネット上で重複せず一意に割り当てられるため、ルータ変換なしでそのまま外部へ届く。'
                    ],
                    ans: [0, 3],
                    explain: '正しいのは「NAPT（IPマスカレード）によるプライベートIP⇄グローバルIP変換」と「低遅延・リアルタイム性重視のUDP」の2つ！DHCPはLAN内端末へのIP自動割当て（名前解決はDNS）、TCPは到達確認＆再送制御で確実性重視。',
                    reviewApp: { title: '回線交換 vs パケット交換（電脳郵便局）', url: `${GH_BASE}/joho1-ch5-circuit-vs-packet/` }
                }
            ]
        },

        // ====================================================================
        // 第2問（30点＝A 15点・7問 ア〜キ ＋ B 15点・7問 ク〜セ）
        // ====================================================================
        {
            id: 'sec2',
            number: 2,
            shortTitle: '第2問',
            title: '第2問 A：パリティ誤り訂正・TLS・HTML/CSS（15点） ／ B：リボ払い返済モデル＆絶対参照（15点）',
            scoreTotal: 30,
            targetMinutes: 16,
            castName: 'ハチマキちくわ ＆ ブロッコリー会計係 ＆ ハムスター',
            castQuote: '「Aは教科書5章ド定番の『水平垂直パリティ訂正＋ハイブリッド暗号』、Bは教科書6章p.23の超定番『リボ払い＆絶対参照』だブロ！」',
            passageHtml: `
                <div class="exam-lead-box">
                    <span class="exam-tag">第2問 A（配点 15点）：水平垂直パリティビットによる誤り訂正 ＆ Webセキュリティ・HTML/CSS設計</span>
                    <p>次の文章を読み、後の問い（【ア】〜【キ】）に答えよ。文化祭の公式Web受付システムを開発している<strong>ちくわさん</strong>と<strong>ハムスターさん</strong>は、通信回線上のノイズによるビット化けを検出・訂正する<strong>パリティビット</strong>の仕組み、安全な暗号通信（HTTPS/TLS）、およびWebアプリの脆弱性対策とHTML/CSSの構造設計を先生と検証している。</p>
                </div>

                <div class="sub-block">
                    <h4>問1　水平垂直パリティビットによる1ビット誤り検出と自動訂正</h4>
                    <p>デジタル通信では、回線のノイズによって送信データ中の <code>0</code> と <code>1</code> が反転してしまうことがある。これを検出する基本方式が、データの末尾に1ビットの検査用ビットを付け加える<strong>パリティチェック</strong>である。ここでは、パリティビットを含めた <code>1</code> の個数が常に<strong>偶数</strong>になるように付加する<strong>偶数パリティ方式</strong>を採用する。</p>
                    <div class="exam-dialog">
                        <div class="dlg-line"><span class="dlg-sp">ちくわさん：</span><span>まず1行だけの単純パリティ（水平パリティ）なら、例えば7ビットのデータ <code>1011001</code> を送るとき、データ中の <code>1</code> の個数を数えて偶数になるように末尾へ1ビット足せばいいんだね（<strong>【ア】</strong>）。でも先生、単純な水平パリティだけだと「どこかに誤りがある」ことは分かっても、「何ビット目が化けたのか」までは特定できませんよね？</span></div>
                        <div class="dlg-line"><span class="dlg-sp teacher">先生：</span><span>その通り！そこでデータを表（格子）の形に並べ、<strong>各行の右端（行パリティ）</strong>だけでなく<strong>各列の下端（列パリティ）</strong>にも偶数パリティを付けるのが<strong>水平垂直パリティ</strong>だよ。実際に4行×4列のデータに水平・垂直の偶数パリティ（および右下角の全体パリティ）を付けて送信したところ、通信中にちょうど1ビットだけノイズで反転したデータ（<strong>表A-1</strong>）が届いたとしよう。どの行とどの列の「1の個数」が奇数になっているか数えれば、誤った座標をピンポイントで特定して自動訂正できるんだ！</span></div>
                        <div class="dlg-line"><span class="dlg-sp alt">ハムスターさん：</span><span>すごい！じゃあ水平垂直パリティを使えば、何ビット同時に誤りが起きても絶対にすべて見抜いて自動訂正できるんですか？</span></div>
                        <div class="dlg-line"><span class="dlg-sp teacher">先生：</span><span>そこが大事な落とし穴だよ。例えば同じ行の中の<strong>2箇所のビットが同時に反転</strong>した場合、その行に含まれる <code>1</code> の個数の偶奇はどうなるか考えてごらん。水平垂直パリティで自動訂正できる限界を正確に押さえておこう（<strong>【ウ】</strong>）。</span></div>
                    </div>

                    <div class="fig-cap">表A-1：受信した水平垂直「偶数パリティ」データ（通信中にデータ部の1ビットのみ反転発生）</div>
                    <table class="exam-table compact">
                        <thead>
                            <tr><th>行 ＼ 列</th><th>列0</th><th>列1</th><th>列2</th><th>列3</th><th>行パリティ(P)</th></tr>
                        </thead>
                        <tbody>
                            <tr><td><strong>行0</strong></td><td>1</td><td>0</td><td>1</td><td>0</td><td><code>0</code></td></tr>
                            <tr><td><strong>行1</strong></td><td>1</td><td>1</td><td>1</td><td>1</td><td><code>1</code></td></tr>
                            <tr><td><strong>行2</strong></td><td>0</td><td>1</td><td>1</td><td>0</td><td><code>0</code></td></tr>
                            <tr><td><strong>行3</strong></td><td>0</td><td>0</td><td>1</td><td>1</td><td><code>0</code></td></tr>
                            <tr><td><strong>列パリティ(P)</strong></td><td><code>0</code></td><td><code>0</code></td><td><code>1</code></td><td><code>0</code></td><td><code>1</code></td></tr>
                        </tbody>
                    </table>
                </div>

                <div class="sub-block">
                    <h4>問2　ハイブリッド暗号（HTTPS/TLS）・Web脆弱性対策・HTML/CSS分離</h4>
                    <p>続いて2人は、来場者が予約フォームへ入力した個人情報を安全に送信するための <strong>HTTPS（TLS）通信</strong>の仕組みを<strong>図A-1</strong>にまとめた。また、予約フォームの入力欄を狙う代表的なWeb攻撃への対策と、告知ページをHTMLとCSSに分離して保守性を高める設計指針についても整理した。</p>
                    <div class="svg-frame">
                        <div class="fig-cap">図A-1：HTTPS（TLS）におけるハイブリッド暗号通信の手順</div>
                        <svg viewBox="0 0 560 156" class="exam-svg" aria-label="ハイブリッド暗号の仕組み図">
                            <rect x="2" y="2" width="556" height="152" rx="10" fill="#07191A" stroke="#2DD4BF" stroke-opacity="0.45" stroke-width="1.5"/>
                            <rect x="16" y="24" width="118" height="106" rx="10" fill="#102B2E" stroke="#38BDF8" stroke-width="2"/>
                            <text x="75" y="54" text-anchor="middle" fill="#7DD3FC" font-size="12" font-weight="900">来場者ブラウザ</text>
                            <text x="75" y="75" text-anchor="middle" fill="#CBD5E1" font-size="10">① 証明書を検証</text>
                            <text x="75" y="93" text-anchor="middle" fill="#FDE047" font-size="10" font-weight="800">② 共通鍵Kを生成</text>
                            <text x="75" y="111" text-anchor="middle" fill="#99F6E4" font-size="10">③ 本体データを暗号化</text>

                            <rect x="426" y="24" width="118" height="106" rx="10" fill="#1E1B3A" stroke="#A78BFA" stroke-width="2"/>
                            <text x="485" y="54" text-anchor="middle" fill="#DDD6FE" font-size="12" font-weight="900">学校Webサーバ</text>
                            <text x="485" y="75" text-anchor="middle" fill="#F9A8D4" font-size="10" font-weight="800">公開鍵 ＆ 秘密鍵</text>
                            <text x="485" y="93" text-anchor="middle" fill="#CBD5E1" font-size="10">CA発行の証明書</text>
                            <text x="485" y="111" text-anchor="middle" fill="#99F6E4" font-size="10">秘密鍵でKを復号</text>

                            <line x1="422" y1="42" x2="140" y2="42" stroke="#A78BFA" stroke-width="2.2"/>
                            <polygon points="140,42 149,37 149,47" fill="#A78BFA"/>
                            <text x="280" y="36" text-anchor="middle" fill="#DDD6FE" font-size="10.5" font-weight="800">① サーバ証明書（サーバの公開鍵入り）を送信</text>

                            <line x1="138" y1="78" x2="420" y2="78" stroke="#FDE047" stroke-width="2.4"/>
                            <polygon points="420,78 411,73 411,83" fill="#FDE047"/>
                            <text x="280" y="71" text-anchor="middle" fill="#FEF08A" font-size="10.5" font-weight="900">② 共通鍵Kを［ サーバの公開鍵 ］で暗号化して配送</text>

                            <line x1="138" y1="116" x2="420" y2="116" stroke="#2DD4BF" stroke-width="2.6"/>
                            <polygon points="420,116 411,111 411,121" fill="#2DD4BF"/>
                            <polygon points="138,116 147,111 147,121" fill="#2DD4BF"/>
                            <text x="280" y="109" text-anchor="middle" fill="#5EEAD4" font-size="10" font-weight="900">③ 以降の大量データは［ 共通鍵K ］で高速暗号通信</text>
                        </svg>
                    </div>
                    <div class="fig-cap" style="margin-top:10px;">表A-2：文化祭Web受付システムで検証したセキュリティ攻撃事例とHTML/CSS設計方針</div>
                    <table class="exam-table compact">
                        <thead>
                            <tr><th>検証ID</th><th>想定された事象・課題</th><th>システム設計上の着眼点</th></tr>
                        </thead>
                        <tbody>
                            <tr><td>S-01</td><td>予約フォームの入力欄へ <code>' OR '1'='1</code> のような特殊文字列を入れられ、データベースから全予約情報が不正抽出されるおそれがある。</td><td>入力値をSQL文と文字列連結せず、<strong>プレースホルダ（バインド機構）</strong>で安全に分離する。</td></tr>
                            <tr><td>S-02</td><td>感想掲示板の投稿欄へ <code>&lt;script&gt;...&lt;/script&gt;</code> を書き込まれ、ページを開いた他人のブラウザ上で不正なプログラムが実行されるおそれがある。</td><td>出力時に <code>&lt;</code> や <code>&gt;</code> を文字実体参照へ無害化する<strong>HTMLエスケープ処理</strong>を徹底する。</td></tr>
                            <tr><td>S-03</td><td>告知サイト全12ページの背景色と文字サイズを直前に変更したくなったが、各HTMLタグへ直接スタイルが直書きされており全ページ手修正が必要になった。</td><td>HTMLは文書構造（見出し・段落）、<strong>外部CSS</strong>はデザインと役割を分離して一括管理する。</td></tr>
                        </tbody>
                    </table>
                    <div class="exam-dialog">
                        <div class="dlg-line"><span class="dlg-sp">ちくわさん：</span><span>図A-1のハイブリッド暗号って、なんで最初から最後まで公開鍵暗号だけで送らないんですか？その方が手順が1段階少なくてシンプルに見えるんですけど…。</span></div>
                        <div class="dlg-line"><span class="dlg-sp alt">ハムスターさん：</span><span>公開鍵暗号は計算がとても重いから、画像や予約データを丸ごと暗号化するとサーバがパンクしちゃうんだよ！だから最初の「共通鍵の安全な受け渡し」だけ公開鍵暗号を使って、本番の大量通信は超高速な共通鍵暗号に切り替えるんだね（<strong>【エ】</strong>）。</span></div>
                        <div class="dlg-line"><span class="dlg-sp teacher">先生：</span><span>完璧な理解だね！さらに手順①で認証局（CA）の署名付きサーバ証明書を検証しないと、悪意ある第三者が偽の公開鍵を送りつける「なりすまし（中間者攻撃）」を防げないよ（<strong>【オ】</strong>）。表A-2のS-01〜S-03とあわせてWeb安全設計を仕上げよう（<strong>【カ】【キ】</strong>）。</span></div>
                    </div>
                    <p class="exam-q-ref">→ 右側の空欄 <strong>【ア】【イ】【ウ】【エ】【オ】【カ】【キ】</strong> に解答せよ。</p>
                </div>

                <div class="exam-lead-box" style="margin-top:18px;">
                    <span class="exam-tag">第2問 B（配点 15点）：確定的モデルによるリボルビング払い返済シミュレーションと表計算の絶対参照</span>
                    <p>次の文章を読み、後の問い（【ク】〜【セ】）に答えよ。文化祭の軽音楽ステージ用に <strong>100,000円</strong> の音響機材を購入したい<strong>ちくわさん</strong>は、「毎月3,000円ずつ定額で払えば楽に買えるリボルビング払い（元利定額方式）を使えばいいのでは？」と考えた。会計担当の<strong>ブロッコリーさん</strong>は、利息の負担と完済までの期間を客観的に確かめるため、表計算ソフトウェアで返済シミュレーションモデル（<strong>表B-1・図B-1</strong>）を作成した。</p>
                </div>

                <div class="sub-block">
                    <div class="exam-cond-box">
                        <div class="exam-cond-title">💰 【リボルビング払い返済モデルの計算規則】（年利15%・ボーナス返済なし）</div>
                        <ol>
                            <li>初期条件として、セル <code>B1</code> に元金 <strong>100,000</strong>（円）、セル <code>B2</code> に年利 <strong>15%</strong>（<code>0.15</code>）、セル <code>B3</code> に毎月の返済額 <strong>3,000</strong>（円）を入力する。</li>
                            <li>各月の<strong>利息</strong>（C列）は、<code>前月残高 × 年利 ÷ 12</code> の小数点以下を切り捨てた整数値（表計算の <code>INT</code> 関数を使用）とする。</li>
                            <li>毎月の返済額（D列）からその月の利息を引いた残りが<strong>元金充当額</strong>（E列 ＝ <code>返済額 − 利息</code>）となり、<strong>月末残高</strong>（F列 ＝ <code>前月残高 − 元金充当額</code> ＝ <code>前月残高 + 利息 − 返済額</code>）が翌月の前月残高（B列）へ引き継がれる。</li>
                            <li>なお、<code>前月残高 + 利息</code> が毎月の返済額以下となった最終月は、その合計額を支払って残高 <code>0円</code> で完済とする。</li>
                        </ol>
                    </div>

                    <div class="exam-dialog">
                        <div class="dlg-line"><span class="dlg-sp">ちくわさん：</span><span>月々3,000円なら、100,000 ÷ 3,000 だから約33ヶ月くらいでサクッと完済できるんじゃないの？しかも毎月同じ金額を払うだけだから簡単そうだね！</span></div>
                        <div class="dlg-line"><span class="dlg-sp alt">ブロッコリーさん：</span><span>それが甘いんだよ、ちくわさん！年利15%を12で割った月利は <code>1.25%</code> だから、1ヶ月目の返済3,000円のうち、かなりの額が利息に消えてしまうんだ。まずは<strong>表B-1</strong>の1ヶ月目（<strong>【ケ】</strong>）と2ヶ月目（<strong>【サ】</strong>）を手計算して、元金がどれだけしか減らないか確かめてみて！</span></div>
                        <div class="dlg-line"><span class="dlg-sp">ちくわさん：</span><span>うわ、利息って毎月の残高に掛かり続けるのか…。表計算ソフトで6行目の数式を作って下の行（7行目、8行目…）へオートフィルで一括コピーしたいんだけど、セル <code>C6</code> に <code>=INT(B6*B2/12)</code> と入力して下にコピーしたら、7行目からとんでもない異常値になっちゃったよ！</span></div>
                        <div class="dlg-line"><span class="dlg-sp teacher">先生：</span><span>表計算で最もよくあるミスだね！相対参照のまま <code>B2</code> を下へコピーすると、7行目では <code>B3</code>（返済額の3000）を参照してしまうんだ。コピーしても常に年利セル <code>B2</code> を指し続ける参照方法へ直そう（<strong>【コ】</strong>）。さらに、毎月の返済額を <code>1,000円</code>、<code>3,000円</code>、<code>5,000円</code>、<code>10,000円</code> と変えたときに完済月数と総支払利息がどう激変するかも<strong>図B-1</strong>で比べてみよう。</span></div>
                    </div>

                    <div class="fig-cap">表B-1：リボルビング払い表計算シート（<code>B1=100000</code>, <code>B2=0.15</code>, <code>B3=3000</code>）</div>
                    <table class="exam-table compact">
                        <thead>
                            <tr><th>行番号</th><th>A列(月)</th><th>B列(前月残高)</th><th>C列(利息)</th><th>D列(返済額)</th><th>E列(元金充当)</th><th>F列(月末残高)</th></tr>
                        </thead>
                        <tbody>
                            <tr><td><strong>6行目</strong></td><td>1ヶ月目</td><td>100,000</td><td><strong>[ ? (【ケ】) ]</strong></td><td>3,000</td><td><strong>[ ? (【ケ】) ]</strong></td><td><strong>[ ? (【ケ】) ]</strong></td></tr>
                            <tr><td><strong>7行目</strong></td><td>2ヶ月目</td><td><code>=F6</code></td><td><strong>[ ? (【サ】) ]</strong></td><td>3,000</td><td><code>=D7-C7</code></td><td><strong>[ ? (【サ】) ]</strong></td></tr>
                            <tr><td><strong>8行目</strong></td><td>3ヶ月目</td><td><code>=F7</code></td><td><code>=INT(B8*&#36;B&#36;2/12)</code></td><td>3,000</td><td><code>=D8-C8</code></td><td><code>=B8-E8</code></td></tr>
                        </tbody>
                    </table>

                    <div class="svg-frame" style="margin-top:10px;">
                        <div class="fig-cap">図B-1：毎月の返済額を変えたときの「完済月数」と「総支払利息」（元金10万円・年利15%）</div>
                        <svg viewBox="0 0 560 198" class="exam-svg" aria-label="リボルビング払い返済額別の完済月数と総支払利息比較グラフ">
                            <rect x="2" y="2" width="556" height="194" rx="10" fill="#07191A" stroke="#2DD4BF" stroke-opacity="0.45" stroke-width="1.5"/>
                            <text x="140" y="24" text-anchor="middle" fill="#5EEAD4" font-size="12" font-weight="900">完済までの月数（短いほど良い）</text>
                            <line x1="36" y1="152" x2="255" y2="152" stroke="#64748B" stroke-width="1.5"/>
                            <line x1="36" y1="38" x2="36" y2="152" stroke="#64748B" stroke-width="1.5"/>
                            <text x="30" y="48" text-anchor="end" fill="#94A3B8" font-size="9.5">50</text>
                            <text x="30" y="100" text-anchor="end" fill="#94A3B8" font-size="9.5">25</text>
                            <text x="30" y="155" text-anchor="end" fill="#94A3B8" font-size="9.5">0</text>

                            <rect x="56" y="55" width="46" height="97" rx="4" fill="#F43F5E"/>
                            <text x="79" y="49" text-anchor="middle" fill="#FECDD3" font-size="10.5" font-weight="900">44ヶ月</text>
                            <text x="79" y="168" text-anchor="middle" fill="#E2E8F0" font-size="10" font-weight="800">月3,000円</text>

                            <rect x="124" y="99" width="46" height="53" rx="4" fill="#FACC15"/>
                            <text x="147" y="93" text-anchor="middle" fill="#FEF08A" font-size="10.5" font-weight="900">24ヶ月</text>
                            <text x="147" y="168" text-anchor="middle" fill="#E2E8F0" font-size="10" font-weight="800">月5,000円</text>

                            <rect x="192" y="128" width="46" height="24" rx="4" fill="#2DD4BF"/>
                            <text x="215" y="122" text-anchor="middle" fill="#99F6E4" font-size="10.5" font-weight="900">11ヶ月</text>
                            <text x="215" y="168" text-anchor="middle" fill="#E2E8F0" font-size="10" font-weight="800">月10,000円</text>
                            <text x="145" y="185" text-anchor="middle" fill="#FDA4AF" font-size="9.5" font-weight="800">※ 月1,000円は残高増加のため完済不能!</text>

                            <text x="415" y="24" text-anchor="middle" fill="#FDE047" font-size="12" font-weight="900">総支払利息（少ないほどお得）</text>
                            <line x1="305" y1="152" x2="538" y2="152" stroke="#64748B" stroke-width="1.5"/>
                            <line x1="305" y1="38" x2="305" y2="152" stroke="#64748B" stroke-width="1.5"/>
                            <text x="299" y="48" text-anchor="end" fill="#94A3B8" font-size="9.5">3万</text>
                            <text x="299" y="100" text-anchor="end" fill="#94A3B8" font-size="9.5">1.5万</text>
                            <text x="299" y="155" text-anchor="end" fill="#94A3B8" font-size="9.5">0</text>

                            <rect x="328" y="47" width="46" height="105" rx="4" fill="#F43F5E"/>
                            <text x="351" y="41" text-anchor="middle" fill="#FECDD3" font-size="10" font-weight="900">30,139円</text>
                            <text x="351" y="168" text-anchor="middle" fill="#E2E8F0" font-size="10" font-weight="800">月3,000円</text>

                            <rect x="398" y="97" width="46" height="55" rx="4" fill="#FACC15"/>
                            <text x="421" y="91" text-anchor="middle" fill="#FEF08A" font-size="10" font-weight="900">15,782円</text>
                            <text x="421" y="168" text-anchor="middle" fill="#E2E8F0" font-size="10" font-weight="800">月5,000円</text>

                            <rect x="468" y="126" width="46" height="26" rx="4" fill="#2DD4BF"/>
                            <text x="491" y="120" text-anchor="middle" fill="#99F6E4" font-size="10" font-weight="900">7,497円</text>
                            <text x="491" y="168" text-anchor="middle" fill="#E2E8F0" font-size="10" font-weight="800">月10,000円</text>
                            <text x="421" y="185" text-anchor="middle" fill="#99F6E4" font-size="9.5" font-weight="800">返済額を増やすと元金が早く減り利息も激減!</text>
                        </svg>
                    </div>
                    <div class="fig-cap" style="margin-top:10px;">表B-2：毎月の返済額別シミュレーション集計表（元金100,000円・年利15%・ボーナスなし）</div>
                    <table class="exam-table compact">
                        <thead>
                            <tr><th>毎月返済額 (B3)</th><th>1ヶ月目利息</th><th>1ヶ月目元金充当</th><th>完済までの月数</th><th>総支払利息</th><th>総支払額</th></tr>
                        </thead>
                        <tbody>
                            <tr><td>月 1,000 円</td><td>1,250 円</td><td><strong>-250 円（残高増!）</strong></td><td>完済不能（発散）</td><td>∞（増加し続ける）</td><td>完済不能</td></tr>
                            <tr><td>月 3,000 円</td><td>1,250 円</td><td>1,750 円</td><td>44 ヶ月</td><td>30,139 円</td><td>130,139 円</td></tr>
                            <tr><td>月 5,000 円</td><td>1,250 円</td><td>3,750 円</td><td>24 ヶ月</td><td>15,782 円</td><td>115,782 円</td></tr>
                            <tr><td>月 10,000 円</td><td>1,250 円</td><td>8,750 円</td><td>11 ヶ月</td><td>7,497 円</td><td>107,497 円</td></tr>
                        </tbody>
                    </table>
                    <div class="exam-dialog">
                        <div class="dlg-line"><span class="dlg-sp">ちくわさん：</span><span>表B-2と図B-1を見てゾッとしたよ…！月3,000円返済だと44ヶ月もかかって利息だけで <code>30,139円</code> も取られるし、月1,000円返済に下げたら初月の利息 <code>1,250円</code> すら払えずに借金が毎月増え続けるんだね（<strong>【シ】【ス】</strong>）！</span></div>
                        <div class="dlg-line"><span class="dlg-sp teacher">先生：</span><span>数式モデルで「発散する境界」を事前にシミュレーションしたからこそ気づけた大発見だね。最後に、こうした確定的モデルを現実のクレジットカード契約へ当てはめるとき、単純化のために省いた条件（追加利用や金利改定・遅延損害金など）をどう扱うべきかも押さえておこう（<strong>【セ】</strong>）。</span></div>
                    </div>
                    <p class="exam-q-ref">→ 右側の空欄 <strong>【ク】【ケ】【コ】【サ】【シ】【ス】【セ】</strong> に解答せよ。</p>
                </div>
            `,
            questions: [
                {
                    id: 'q2_1',
                    label: 'ア',
                    points: 2,
                    unit: '第5章：偶数パリティビットの付加ルール',
                    prompt: '7ビットのデータ「1011001」に対して、偶数パリティ方式で末尾に付加するパリティビットの値と、その理由の組合せとして正しいものを選べ。',
                    opts: [
                        '付加するビットは 0 ／ データ中の 1 が 4 個ですでに偶数のため',
                        '付加するビットは 1 ／ データ中の 0 が 3 個で奇数になっているため',
                        '付加するビットは 1 ／ 全体のビット長を 8 ビット偶数にするため',
                        '付加するビットは 0 ／ 末尾のビットが 1 なので反転させるため'
                    ],
                    ans: 0,
                    explain: '「1011001」には 1 が 4 個（すでに偶数）含まれているため、偶数パリティ方式では全体の 1 の個数を偶数のまま保つ「0」を付加する！（奇数パリティ方式なら「1」を付加）。',
                    reviewApp: { title: '回線交換 vs パケット交換（電脳郵便局）', url: `${GH_BASE}/joho1-ch5-circuit-vs-packet/` }
                },
                {
                    id: 'q2_2',
                    label: 'イ',
                    points: 2,
                    unit: '第5章：水平垂直パリティによる1ビット誤り訂正',
                    prompt: '受信した表A-1（水平垂直・偶数パリティ）について、1の個数が奇数になり誤りが検出された「行と列」および「訂正後の正しいビット値」の組合せを選べ。',
                    opts: [
                        '行1・列2 に誤りあり ／ 正しいビット値は 0',
                        '行1・列2 に誤りあり ／ 正しいビット値は 1',
                        '行2・列1 に誤りあり ／ 正しいビット値は 0',
                        '行3・列2 に誤りあり ／ 正しいビット値は 1'
                    ],
                    ans: 0,
                    explain: '各行の1の個数は 行0=2(偶), 行1=5(奇!), 行2=2(偶), 行3=2(偶)。各列は 列0=2(偶), 列1=2(偶), 列2=5(奇!), 列3=2(偶)。交点 (行1, 列2) が受信時は 1 なので、反転して 0 へ訂正すれば全行・全列が偶数に戻る！',
                    reviewApp: { title: '回線交換 vs パケット交換（電脳郵便局）', url: `${GH_BASE}/joho1-ch5-circuit-vs-packet/` }
                },
                {
                    id: 'q2_3',
                    label: 'ウ',
                    points: 3,
                    format: 'ab',
                    noShuffle: true,
                    unit: '第5章：水平垂直パリティの誤り検出・訂正の限界',
                    prompt: '水平垂直パリティ方式の誤り検出・訂正能力に関する次の記述 a・b の正誤の組合せとして正しいものを選べ。',
                    statements: {
                        a: '同じ行の中の2ビットが同時に反転した場合、その行に含まれる 1 の個数の偶奇は変化せず行パリティでは異常が出ないため、自動訂正はできない。',
                        b: 'データ部の行パリティと列パリティを両方付加していれば、通信中に3ビットや4ビット同時に反転しても、常にすべての誤り座標を一意に特定して自動訂正できる。'
                    },
                    opts: [
                        'a：正 ／ b：正',
                        'a：正 ／ b：誤',
                        'a：誤 ／ b：正',
                        'a：誤 ／ b：誤'
                    ],
                    ans: 1,
                    explain: 'a は正（同一行の2ビット同時反転では1の個数が ±2 または ±0 変化するため偶奇が変わらず行パリティをすり抜ける）。b は誤（水平垂直パリティで自動訂正できるのは1ビット誤りのみで、2ビット以上の同時誤りは座標を一意特定できない！）。',
                    reviewApp: { title: '回線交換 vs パケット交換（電脳郵便局）', url: `${GH_BASE}/joho1-ch5-circuit-vs-packet/` }
                },
                {
                    id: 'q2_4',
                    label: 'エ',
                    points: 2,
                    unit: '第5章：ハイブリッド暗号（HTTPS/TLS）',
                    prompt: '図A-1のハイブリッド暗号方式で、公開鍵暗号と共通鍵暗号を組み合わせて使う理由として最も適切なものを選べ。',
                    opts: [
                        '共通鍵の安全な受け渡しに公開鍵暗号を使い、大量のデータ本体は処理が高速な共通鍵暗号で送るため。',
                        '共通鍵暗号は盗聴に弱いためデータ本体を公開鍵暗号で送り、鍵の受け渡しだけ共通鍵暗号で行うため。',
                        '公開鍵暗号は暗号化専用で復号できないため、受信側がデータを読むためだけに共通鍵暗号を使うため。',
                        '通信経路上のすべてのルータがデータ中身を閲覧できるよう、同じ鍵を全員へ平文で配布するため。'
                    ],
                    ans: 0,
                    explain: '公開鍵暗号は鍵配送問題を解決できるが計算負荷が重く低速。一方、共通鍵暗号は超高速だが鍵の安全な受け渡しが課題。両者の長所を合体させたのがハイブリッド暗号（HTTPS/TLS）だ！',
                    reviewApp: { title: '公開鍵暗号とデジタル署名', url: `${GH_BASE}/joho1-ch5-public-key-lab/` }
                },
                {
                    id: 'q2_5',
                    label: 'オ',
                    points: 2,
                    multi: 2,
                    unit: '第5章：認証局（CA）とディジタル証明書・HTTPS',
                    prompt: '図A-1の HTTPS（TLS）通信および認証局（CA）が発行するサーバ証明書の役割として正しいものを、次の5つから 2 つ選べ（順不同・完答）。',
                    opts: [
                        'ブラウザは認証局（CA）の公開鍵を用いてサーバ証明書の署名を検証し、受け取ったサーバ公開鍵がなりすましでないことを確認する。',
                        '認証局（CA）は利用者のスマートフォンに保存された全パスワードを自動収集してバックアップする役割を担う。',
                        '手順②で来場者ブラウザが生成した共通鍵Kは、正当なサーバの秘密鍵を持つサーバ本人しか復号できないため安全に配送できる。',
                        '通信経路上のすべてのルータがデータ中身を検査できるよう、手順③の共通鍵Kは暗号化せず平文のまま送信する。',
                        'サーバ証明書が有効であれば、Webサーバ側のSQLインジェクションやXSSなどのプログラム脆弱性も自動的にすべて修復される。'
                    ],
                    ans: [0, 2],
                    explain: '正しいのは「① CA発行のサーバ証明書検証によるなりすまし（中間者攻撃）防止」と「② サーバ公開鍵で暗号化した共通鍵Kはサーバの秘密鍵でしか復号できない安全な鍵配送」の2つ！なおHTTPSは通信経路の暗号化であり、サーバアプリ自体のSQLi/XSS脆弱性は別に対策が必要。',
                    reviewApp: { title: '公開鍵暗号とデジタル署名', url: `${GH_BASE}/joho1-ch5-public-key-lab/` }
                },
                {
                    id: 'q2_6',
                    label: 'カ',
                    points: 2,
                    unit: '第5章：Web攻撃（SQLインジェクション・XSS）対策',
                    prompt: 'Webフォーム入力欄へ悪意あるデータベース命令を紛れ込ませる攻撃と、閲覧者のブラウザ上で不正スクリプトを実行させる攻撃の名称および対策の組合せを選べ。',
                    opts: [
                        'SQLインジェクション（プレースホルダ利用） ／ XSS（HTMLエスケープ処理）',
                        'DDoS攻撃（パスワード長増加） ／ フィッシング（ランレングス圧縮）',
                        'XSS（プレースホルダ利用） ／ SQLインジェクション（ブラウザのキャッシュ削除）',
                        'ブルートフォース攻撃（CAPTCHA） ／ ランサムウェア（HTMLエスケープ処理）'
                    ],
                    ans: 0,
                    explain: 'SQL文を注入してDBを不正操作するのが SQLインジェクション（対策：プレースホルダ／バインド機構）、掲示板やフォーム経由で悪意あるJSを実行させるのがクロスサイトスクリプティング（XSS：対策は < > 等のHTMLエスケープ）！',
                    reviewApp: { title: 'ねこ検疫所と要塞オフィス（情報セキュリティ）', url: `${GH_BASE}/joho1-ch5-security-office/` }
                },
                {
                    id: 'q2_7',
                    label: 'キ',
                    points: 2,
                    format: 'ab',
                    noShuffle: true,
                    unit: '第2章：HTML（文書構造）とCSS（デザイン）の分離',
                    prompt: '表A-2の検証 S-03（HTMLと外部CSSの分離設計）に関する次の記述 a・b の正誤の組合せを選べ。',
                    statements: {
                        a: 'HTMLでは見出し・段落・リストなどの文書構造（意味）を記述し、文字色や余白・レイアウトなどの見た目はCSSで定義して役割を分離するのが望ましい。',
                        b: '複数ページで共通の外部CSSファイルを読み込む設計にしておけば、1つのCSSファイルを修正するだけで全ページの配色や文字サイズを一括変更でき、保守性が高まる。'
                    },
                    opts: [
                        'a：正 ／ b：正',
                        'a：正 ／ b：誤',
                        'a：誤 ／ b：正',
                        'a：誤 ／ b：誤'
                    ],
                    ans: 0,
                    explain: 'a・b ともに正！文書構造（HTML）と見た目（CSS）を分離することで、複数ページの統一感・保守性・音声読み上げ（アクセシビリティ）のすべてが大きく向上する！',
                    reviewApp: { title: 'ハムスター＆ちくわの爆速HTML・CSSスタジオ', url: `${GH_BASE}/joho1-ch2-html-css/` }
                },
                {
                    id: 'q2_8',
                    label: 'ク',
                    points: 2,
                    unit: '第6章：確定的モデル vs 確率的モデル',
                    prompt: '第2問Bのリボルビング払い返済モデルのように、乱数を含まず初期条件と数式から将来の推移が一意に定まるモデルの分類名を選べ。',
                    opts: [
                        '確定的モデル（静的モデルではなく時間変化を追う動的・確定的モデル）',
                        '確率的モデル（実行するたびに乱数で完済月数が毎回変わるモデル）',
                        '物理的モデル（縮小模型を使って実際の硬貨の移動を観察するモデル）',
                        'ブラックボックスモデル（数式を用いず画像データのみから推定するモデル）'
                    ],
                    ans: 0,
                    explain: '乱数や確率的要素を含まず、元金・年利・返済額という入力と数式から毎回まったく同じ結果が一意に計算されるモデルを「確定的モデル」と呼ぶ（さらに月ごとの時間推移を追うため動的モデルでもある）。',
                    reviewApp: { title: 'エクセル猫の電脳決闘', url: `${GH_BASE}/joho1-ch6-excel-duel/` }
                },
                {
                    id: 'q2_9',
                    label: 'ケ',
                    points: 2,
                    unit: '第6章：リボ払い1ヶ月目の手計算検算',
                    prompt: '表B-1の6行目（1ヶ月目：前月残高 100,000円、年利 15%、返済額 3,000円）における「利息」「元金充当額」「月末残高」の組合せとして正しいものを選べ。',
                    opts: [
                        '利息 1,250 円 ／ 元金充当 1,750 円 ／ 月末残高 98,250 円',
                        '利息 1,500 円 ／ 元金充当 1,500 円 ／ 月末残高 98,500 円',
                        '利息 1,250 円 ／ 元金充当 3,000 円 ／ 月末残高 97,000 円',
                        '利息 15,000 円 ／ 元金充当 1,750 円 ／ 月末残高 112,000 円'
                    ],
                    ans: 0,
                    explain: '1ヶ月目の利息 = 100,000 × 0.15 ÷ 12 = 1,250円。返済3,000円のうち元金充当は 3,000 − 1,250 = 1,750円！よって月末残高は 100,000 − 1,750 = 98,250円となる（月利ではなく年利のまま掛けるミスに要注意）。',
                    reviewApp: { title: 'エクセル猫の電脳決闘', url: `${GH_BASE}/joho1-ch6-excel-duel/` }
                },
                {
                    id: 'q2_10',
                    label: 'コ',
                    points: 2,
                    format: 'vocab6',
                    unit: '第6章：表計算の絶対参照とオートフィル',
                    prompt: '表B-1のセル C6（1ヶ月目の利息）に入力し、7行目以降へ下方向にオートフィルでコピーしても正しく動作する数式を次の語群から選べ。',
                    opts: [
                        '=INT(B6*\u0024B\u00242/12)',
                        '=INT(\u0024B\u00246*B2/12)',
                        '=INT(B6*B2/12)',
                        '=INT(\u0024B\u00246*\u0024B\u00242/12)',
                        '=INT(B6*\u0024B\u00243/12)',
                        '=INT(B6*\u0024B\u00242*12)'
                    ],
                    ans: 0,
                    explain: '前月残高 B6 は下へコピーしたときに B7, B8... と連動させる（相対参照）一方、年利セル B2 は常に固定する必要があるため絶対参照 \u0024B\u00242 にする！よって =INT(B6*\u0024B\u00242/12) が正解。',
                    reviewApp: { title: 'エクセル猫の電脳決闘', url: `${GH_BASE}/joho1-ch6-excel-duel/` }
                },
                {
                    id: 'q2_11',
                    label: 'サ',
                    points: 2,
                    unit: '第6章：リボ払い2ヶ月目のトレース計算',
                    prompt: '表B-1の7行目（2ヶ月目：前月残高 98,250円、年利 15%、返済額 3,000円）における「利息（小数点以下切り捨て）」と「月末残高」の組合せとして正しいものを選べ。',
                    opts: [
                        '利息 1,228 円 ／ 月末残高 96,478 円',
                        '利息 1,250 円 ／ 月末残高 96,500 円',
                        '利息 1,229 円 ／ 月末残高 96,479 円',
                        '利息 1,205 円 ／ 月末残高 96,455 円'
                    ],
                    ans: 0,
                    explain: '2ヶ月目の利息 = INT(98,250 × 0.15 ÷ 12) = INT(1,228.125) = 1,228円！元金充当は 3,000 − 1,228 = 1,772円なので、月末残高は 98,250 − 1,772 = 96,478円となる（3ヶ月目の前月残高ともピタリ一致！）。',
                    reviewApp: { title: 'エクセル猫の電脳決闘', url: `${GH_BASE}/joho1-ch6-excel-duel/` }
                },
                {
                    id: 'q2_12',
                    label: 'シ',
                    points: 3,
                    unit: '第6章：数式モデルの発散条件（完済不能の罠）',
                    prompt: '元金 100,000円・年利 15% の条件で、毎月の返済額 B3 を「1,000円」に設定してシミュレーションを実行した場合に起きる結果とその理由を選べ。',
                    opts: [
                        '初月の利息（1,250円）が返済額を上回るため、元金充当が負となり残高が毎月増え続けて永久に完済できない。',
                        '利息が元金より小さいため残高は少しずつ減り続け、ちょうど100ヶ月目の最終返済で残高が0円になる。',
                        '1ヶ月目の残高は100,250円に増えるが、2ヶ月目以降は利息が自動的に免除されるため約115ヶ月で完済する。',
                        '返済額が1,000円の場合は表計算の INT 関数が利息を0円に切り捨てるため、無利息で100ヶ月完済となる。'
                    ],
                    ans: 0,
                    explain: '返済額 1,000円 ＜ 初月利息 1,250円 のため、1ヶ月目残高は 100,000 + 1,250 − 1,000 = 100,250円へ増加！翌月はさらに増えた残高に利息が掛かり 100,503円 → 100,759円…と雪だるま式に膨張して完済不能となる！',
                    reviewApp: { title: 'エクセル猫の電脳決闘', url: `${GH_BASE}/joho1-ch6-excel-duel/` }
                },
                {
                    id: 'q2_13',
                    label: 'ス',
                    points: 2,
                    unit: '第6章：パラメータ変更比較のグラフ読解',
                    prompt: '図B-1のシミュレーション比較結果（月3,000円 vs 月5,000円 vs 月10,000円）から読み取れる正しい考察を選べ。',
                    opts: [
                        '月々の返済額を3,000円から5,000円へ増やすと、完済期間は20ヶ月短縮され、総支払利息も約半分に減る。',
                        'どの返済額を選んでも借りた元金と年利が同じであるため、完済までに支払う総利息額は常に一定になる。',
                        '月々の返済額を10,000円へ増やすと完済月数は短くなるが、毎月の負担増により総支払利息は3万円を超える。',
                        '月3,000円返済の総支払額は10万円ちょうどであり、利息の合計は1万円未満に収まっている。'
                    ],
                    ans: 0,
                    explain: '月3,000円（44ヶ月・総利息30,139円）→ 月5,000円（24ヶ月・総利息15,782円）へ増やすと、完済月数は20ヶ月短縮され総利息も約48%削減！元金が早く減るほど残高に掛かる利息も急減する。',
                    reviewApp: { title: 'エクセル猫の電脳決闘', url: `${GH_BASE}/joho1-ch6-excel-duel/` }
                },
                {
                    id: 'q2_14',
                    label: 'セ',
                    points: 2,
                    format: 'ab',
                    noShuffle: true,
                    unit: '第6章：モデル化の前提条件と現実適用上の限界',
                    prompt: 'このリボルビング払いモデルを現実のクレジットカード利用へ適用する際の解釈に関する次の記述 a・b の正誤の組合せを選べ。',
                    statements: {
                        a: '確定的モデルは数式から一意に計算されるため、途中で追加の買い物をしたり金利改定や延滞が起きたりしても、図B-1の完済月数と総支払利息は絶対に変わらない。',
                        b: '現実のすべての契約規約や突発的な支出を100%完全に再現できない限り、単純化した数式モデルを作成して事前検証すること自体にはまったく意味がない。'
                    },
                    opts: [
                        'a：正 ／ b：正',
                        'a：正 ／ b：誤',
                        'a：誤 ／ b：正',
                        'a：誤 ／ b：誤'
                    ],
                    ans: 3,
                    explain: 'a・b ともに誤！モデル化とは「目的に合わせて本質を抜き出し単純化すること」であり事前予測に極めて有効だが、省いた仮定（追加利用・金利変更・遅延損害金等）が起きれば結果は変化する前提を意識して活用するのが重要！',
                    reviewApp: { title: 'エクセル猫の電脳決闘', url: `${GH_BASE}/joho1-ch6-excel-duel/` }
                }
            ]
        },

        // ====================================================================
        // 第3問（25点・DNCLプログラミング・11空欄 ア〜サ・動的トレース表3シナリオ付き）
        // ====================================================================
        {
            id: 'sec3',
            number: 3,
            shortTitle: '第3問',
            title: '第3問 プログラミング（選択ソート・挿入ソートの計算量比較 ＆ モンテカルロ法による円周率π近似）',
            scoreTotal: 25,
            targetMinutes: 17,
            castName: 'メガネハムスター師範 ＆ 卒業帽たこ焼きエンジニア',
            castQuote: '「教科書4章・6章のド定番なのに過去問まだ0回の『選択ソート＆挿入ソート』×『モンテカルロ法π近似』だハム！トレース表も3種完備！」',
            passageHtml: `
                <div class="exam-lead-box">
                    <span class="exam-tag">第3問（配点 25点 / 目安17分）：投票数データの整列アルゴリズム比較 ＆ モンテカルロ法による円周率推定</span>
                    <p>次の文章を読み、後の問い（【ア】〜【サ】）に答えよ。情報研究部の<strong>ハムスターさん</strong>と<strong>たこ焼きさん</strong>は、文化祭フォトコンテストの得票数データを昇順に並べ替える整列プログラム（<strong>選択ソート</strong>と<strong>挿入ソート</strong>）の動作と計算量を比較検証したのち、体験展示コーナー用のシミュレーション企画として、乱数を使って円周率 <code>π</code> の近似値を求める<strong>モンテカルロ法</strong>のプログラムを作成している。なお、配列の添字はすべて <code>0</code> から始まるものとする。</p>
                </div>

                <div class="sub-block">
                    <h4>問1・問2　選択ソート（最小値選択交換）と挿入ソート（右シフト差し込み）の比較</h4>
                    <p>まず2人は、要素数 <code>n = 5</code> の未整列配列 <code>Vote = [42, 15, 38, 10, 27]</code>（添字 <code>0〜4</code>）を昇順に並べ替える<strong>選択ソート</strong>（<strong>プログラム1・図3-1</strong>）を実装した。選択ソートでは、未整列部分の先頭位置を <code>i</code>（<code>0</code> から <code>n - 2</code> まで）とし、<code>i</code> 以降の未整列要素の中から最小値が入る添字 <code>min_idx</code> を探し出して、1パスにつき最大1回だけ <code>Vote[i]</code> と <code>Vote[min_idx]</code> を交換する。</p>

                    <div class="exam-dialog">
                        <div class="dlg-line"><span class="dlg-sp">ハムスターさん：</span><span>選択ソートの各パス（変数 <code>i</code>）では、まず暫定の最小値位置として <code>min_idx = i</code> を入れておいて、その右隣の要素から配列の末尾 <code>n - 1</code> まで順に比べればいいんだね（<strong>【ア】</strong>）。もし現在見ている <code>Vote[j]</code> の方が暫定最小値より小さければ <code>min_idx</code> を <code>j</code> へ更新する（<strong>【イ】</strong>）。そして内側ループが終わったあと、<code>min_idx != i</code> なら一時変数 <code>tmp</code> を使って交換するよ（<strong>【ウ】</strong>）。</span></div>
                        <div class="dlg-line"><span class="dlg-sp alt">たこ焼きさん：</span><span>なるほど！バブルソートは隣同士が逆転しているたびに何度も交換するけど、選択ソートは最小値の位置だけメモしておいて<strong>1パスで最大1回しか交換しない</strong>から、データ交換の回数がずっと少なくて済むんだね！ただ、もし最初から完全に昇順の配列を渡しても、選択ソートの比較回数って減るのかな？</span></div>
                        <div class="dlg-line"><span class="dlg-sp teacher">先生：</span><span>鋭い質問だね！選択ソートは「未整列部分の最小値を確実に探す」ために毎回末尾まで必ず比較するから、データの並び方にかかわらず比較回数は常に一定なんだ（<strong>【オ】</strong>）。一方、トランプの手札を1枚ずつ正しい位置へ差し込んでいく<strong>挿入ソート</strong>（<strong>プログラム2</strong>）は、ほぼ昇順に並んでいるデータに対して驚くほど少ない比較回数で終わる特徴があるんだよ。両者のプログラムと動作を比べてみよう！</span></div>
                        <div class="dlg-line"><span class="dlg-sp">ハムスターさん：</span><span>挿入ソートでは、左側 <code>0〜i-1</code> がすでに昇順に整列済みだとみなして、新しい要素 <code>key = A[i]</code> を左方向（<code>j = i - 1</code> から降順）へ比べていくんだね。<code>A[j] &gt; key</code> である間は <code>A[j]</code> を1つ右へずらして空きを作り、ループを抜けた直後にその空き位置へ <code>key</code> を差し込むんだ！</span></div>
                        <div class="dlg-line"><span class="dlg-sp teacher">先生：</span><span>そう！注意点として、プログラム2の08行目の繰り返し条件では、<code>j</code> が <code>0</code> より小さく（<code>-1</code> に）なって配列外参照を起こさないよう、<strong>添字の範囲チェックを左側（先）に書く</strong>のがとても大切だよ（<strong>【カ】</strong>）。さらに13〜14行目で「ループを抜ける直前に偽になった最後の1回の比較」も計上することで、ほぼ昇順データと完全昇順データの正確な比較回数をメイン処理（18〜26行目）で比べてみよう！</span></div>
                    </div>

                    <div class="svg-frame">
                        <div class="fig-cap">図3-1：選択ソートによる配列 <code>Vote = [42, 15, 38, 10, 27]</code> の整列推移（1回目パス終了まで表示）</div>
                        <svg viewBox="0 0 540 128" class="exam-svg" aria-label="選択ソート推移図">
                            <rect x="2" y="2" width="536" height="124" rx="10" fill="#07191A" stroke="#2DD4BF" stroke-opacity="0.45" stroke-width="1.5"/>
                            <text x="14" y="28" fill="#94A3B8" font-size="11" font-weight="800">初期配列:</text>
                            <g transform="translate(116, 10)">
                                <rect x="0" y="0" width="58" height="26" rx="4" fill="#F43F5E"/><text x="29" y="18" text-anchor="middle" fill="#FFF" font-size="12" font-weight="900">[0] 42</text>
                                <rect x="64" y="0" width="58" height="26" rx="4" fill="#132A2E" stroke="#64748B"/><text x="93" y="18" text-anchor="middle" fill="#E2E8F0" font-size="12" font-weight="800">[1] 15</text>
                                <rect x="128" y="0" width="58" height="26" rx="4" fill="#132A2E" stroke="#64748B"/><text x="157" y="18" text-anchor="middle" fill="#E2E8F0" font-size="12" font-weight="800">[2] 38</text>
                                <rect x="192" y="0" width="58" height="26" rx="4" fill="#FACC15"/><text x="221" y="18" text-anchor="middle" fill="#07191A" font-size="12" font-weight="900">[3] 10★</text>
                                <rect x="256" y="0" width="58" height="26" rx="4" fill="#132A2E" stroke="#64748B"/><text x="285" y="18" text-anchor="middle" fill="#E2E8F0" font-size="12" font-weight="800">[4] 27</text>
                            </g>
                            <text x="436" y="27" fill="#FEF08A" font-size="10" font-weight="800">最小[3]と[0]を交換</text>

                            <text x="14" y="68" fill="#5EEAD4" font-size="11" font-weight="900">i=0 終了後:</text>
                            <g transform="translate(116, 50)">
                                <rect x="0" y="0" width="58" height="26" rx="4" fill="#0D9488" stroke="#5EEAD4"/><text x="29" y="18" text-anchor="middle" fill="#FFF" font-size="12" font-weight="900">10確</text>
                                <rect x="64" y="0" width="58" height="26" rx="4" fill="#132A2E" stroke="#A78BFA"/><text x="93" y="18" text-anchor="middle" fill="#DDD6FE" font-size="12" font-weight="800">15</text>
                                <rect x="128" y="0" width="58" height="26" rx="4" fill="#132A2E" stroke="#64748B"/><text x="157" y="18" text-anchor="middle" fill="#E2E8F0" font-size="12" font-weight="800">38</text>
                                <rect x="192" y="0" width="58" height="26" rx="4" fill="#132A2E" stroke="#64748B"/><text x="221" y="18" text-anchor="middle" fill="#E2E8F0" font-size="12" font-weight="800">42</text>
                                <rect x="256" y="0" width="58" height="26" rx="4" fill="#132A2E" stroke="#64748B"/><text x="285" y="18" text-anchor="middle" fill="#E2E8F0" font-size="12" font-weight="800">27</text>
                            </g>
                            <text x="436" y="67" fill="#99F6E4" font-size="10" font-weight="800">比較4回・交換1回</text>

                            <text x="14" y="106" fill="#C4B5FD" font-size="11" font-weight="900">i=1 → i=2:</text>
                            <rect x="116" y="88" width="314" height="26" rx="5" fill="#1E1B3A" stroke="#A78BFA" stroke-dasharray="5,3"/>
                            <text x="273" y="105" text-anchor="middle" fill="#FEF08A" font-size="11" font-weight="900">続きを手計算トレースして【エ】を求めよ！</text>
                        </svg>
                    </div>

                    <div class="dncl-block">
                        <div class="dncl-head">プログラム1：選択ソート関数 <code>selection_sort</code>（連動配列整列＆比較・交換計測・DNCL・全26行）</div>
<pre class="dncl-code"><span class="ln">01</span> 関数 selection_sort(Vote, PhotoID) を定義する：
<span class="ln">02</span>   n = 要素数(Vote)
<span class="ln">03</span>   cmp_cnt = 0                              # 比較回数のカウンタ
<span class="ln">04</span>   swap_cnt = 0                             # 交換回数のカウンタ
<span class="ln">05</span>   i を 0 から n - 2 まで 1 ずつ増やしながら繰り返す：
<span class="ln">06</span>     min_idx = i
<span class="ln">07</span>     j を <span class="blank-chip">【 ア 】</span> から n - 1 まで 1 ずつ増やしながら繰り返す：
<span class="ln">08</span>       cmp_cnt = cmp_cnt + 1
<span class="ln">09</span>       もし <span class="blank-chip">【 イ 】</span> ならば：
<span class="ln">10</span>         min_idx = j
<span class="ln">11</span>     もし min_idx != i ならば：
<span class="ln">12</span>       tmp = Vote[i]
<span class="ln">13</span>       Vote[i] = Vote[min_idx]
<span class="ln">14</span>       <span class="blank-chip">【 ウ 】</span>
<span class="ln">15</span>       tmp_id = PhotoID[i]
<span class="ln">16</span>       PhotoID[i] = PhotoID[min_idx]
<span class="ln">17</span>       PhotoID[min_idx] = tmp_id
<span class="ln">18</span>       swap_cnt = swap_cnt + 1
<span class="ln">19</span>   [cmp_cnt, swap_cnt] を返す
<span class="ln">20</span>
<span class="ln">21</span> Vote    = [42, 15, 38, 10, 27]             # 各作品の得票数
<span class="ln">22</span> PhotoID = ["P01", "P02", "P03", "P04", "P05"]
<span class="ln">23</span> r_sel = selection_sort(Vote, PhotoID)
<span class="ln">24</span> 表示する("選択ソート比較:", r_sel[0], "回 / 交換:", r_sel[1], "回")
<span class="ln">25</span> r_asc = selection_sort([10, 15, 27, 38, 42], ["P1","P2","P3","P4","P5"])
<span class="ln">26</span> 表示する("完全昇順時の比較:", r_asc[0], "回 / 交換:", r_asc[1], "回")</pre>
                    </div>

                    <div class="dncl-block">
                        <div class="dncl-head">プログラム2：挿入ソート関数 <code>insertion_sort</code>（比較・右シフト計測＆ベンチマーク・DNCL・全26行）</div>
<pre class="dncl-code"><span class="ln">01</span> 関数 insertion_sort(A) を定義する：
<span class="ln">02</span>   n = 要素数(A)
<span class="ln">03</span>   cmp_cnt = 0                              # 要素値の比較回数
<span class="ln">04</span>   shift_cnt = 0                            # 右シフトの回数
<span class="ln">05</span>   i を 1 から n - 1 まで 1 ずつ増やしながら繰り返す：
<span class="ln">06</span>     key = A[i]
<span class="ln">07</span>     j = i - 1
<span class="ln">08</span>     <span class="blank-chip">【 カ 】</span> の間繰り返す：
<span class="ln">09</span>       cmp_cnt = cmp_cnt + 1
<span class="ln">10</span>       A[j + 1] = <span class="blank-chip">【 キ 】</span>
<span class="ln">11</span>       shift_cnt = shift_cnt + 1
<span class="ln">12</span>       j = j - 1
<span class="ln">13</span>     もし j &gt;= 0 ならば：
<span class="ln">14</span>       cmp_cnt = cmp_cnt + 1                # ループ終了時の最後の比較を計上
<span class="ln">15</span>     A[j + 1] = key
<span class="ln">16</span>   [cmp_cnt, shift_cnt] を返す
<span class="ln">17</span>
<span class="ln">18</span> Near = [10, 15, 27, 38, 30]                # ほぼ昇順の配列
<span class="ln">19</span> r_near = insertion_sort(Near)
<span class="ln">20</span> 表示する("ほぼ昇順 → 比較:", r_near[0], "回 / 右シフト:", r_near[1], "回")
<span class="ln">21</span>
<span class="ln">22</span> Asc = [10, 15, 27, 30, 38]                 # 完全昇順の配列
<span class="ln">23</span> r_asc = insertion_sort(Asc)
<span class="ln">24</span> 表示する("完全昇順 → 比較:", r_asc[0], "回 / 右シフト:", r_asc[1], "回")
<span class="ln">25</span> diff = 10 - r_near[0]
<span class="ln">26</span> 表示する("選択ソート(10回)との比較回数差:", diff, "回")</pre>
                    </div>
                    <p class="exam-q-ref">→ 右側の空欄 <strong>【ア】【イ】【ウ】【エ】【オ】【カ】【キ】【ク】</strong> に解答せよ。</p>
                </div>

                <div class="sub-block">
                    <h4>問3　モンテカルロ法による円周率 π の近似プログラムと収束検証</h4>
                    <p>続いて2人は、一辺の長さが <code>1</code> の正方形領域（<code>0 &lt;= x &lt; 1, 0 &lt;= y &lt; 1</code>：面積 <code>1</code>）の中に、関数 <code>乱数()</code>（<code>0</code> 以上 <code>1</code> 未満の一様乱数を返す）を使ってランダムな点 <code>(x, y)</code> を <code>N</code> 個打ち、原点 <code>(0, 0)</code> を中心とする半径 <code>1</code> の四分円（面積 <code>π / 4</code>）の内側または周上に落ちた点の個数 <code>cnt</code> から円周率 <code>π</code> を推定する<strong>モンテカルロ法</strong>のプログラム（<strong>プログラム3・図3-2</strong>）を実装した。</p>

                    <div class="exam-dialog">
                        <div class="dlg-line"><span class="dlg-sp alt">たこ焼きさん：</span><span>点 <code>(x, y)</code> が原点からの距離 <code>1</code> 以内にあるかどうかは、三平方の定理で <code>x² + y² &lt;= 1²</code> を判定すればいいんだね！平方根（ルート）を計算しなくても2乗のまま比べられるから高速だ！（<strong>【ケ】</strong>）</span></div>
                        <div class="dlg-line"><span class="dlg-sp">ハムスターさん：</span><span>正方形の面積が <code>1</code> で、四分円の面積が <code>π / 4</code> だから、たくさん点を打つと「四分円内に入った割合 <code>cnt / N</code>」が <code>π / 4</code> に近づくはずだね。だから円周率の推定値 <code>pi_est</code> を出すには <code>cnt / N</code> に何を掛ければいいかな？（<strong>【コ】</strong>）</span></div>
                        <div class="dlg-line"><span class="dlg-sp teacher">先生：</span><span>試しに <code>N = 8</code> 点だけ手で判定してみよう。もし <code>N = 100</code>, <code>1,000</code>, <code>10,000</code>, <code>100,000</code> と試行回数を増やして複数回実験した<strong>図3-2</strong>を見ると、試行回数と推定精度の関係や「確率的シミュレーションならではの揺らぎ」がよく分かるよ（<strong>【サ】</strong>）。</span></div>
                    </div>

                    <div class="dual-visual-grid">
                        <div class="svg-frame">
                            <div class="fig-cap">図3-2(左)：正方形と四分円のモンテカルロ配置（8点例）</div>
                            <svg viewBox="0 0 240 210" class="exam-svg" aria-label="モンテカルロ法の四分円プロット">
                                <rect x="2" y="2" width="236" height="206" rx="10" fill="#07191A" stroke="#2DD4BF" stroke-opacity="0.45" stroke-width="1.5"/>
                                <rect x="38" y="22" width="160" height="160" fill="#0E2427" stroke="#64748B" stroke-width="1.5"/>
                                <path d="M 38 182 L 198 182 A 160 160 0 0 0 38 22 Z" fill="#0D9488" fill-opacity="0.28" stroke="#2DD4BF" stroke-width="2.2"/>
                                <text x="32" y="195" fill="#94A3B8" font-size="9.5" text-anchor="middle">0</text>
                                <text x="198" y="195" fill="#94A3B8" font-size="9.5" text-anchor="middle">1 (x)</text>
                                <text x="26" y="26" fill="#94A3B8" font-size="9.5" text-anchor="end">1 (y)</text>
                                <!-- 内側6点 (緑黄) -->
                                <circle cx="70" cy="134" r="4.5" fill="#FDE047"/>
                                <circle cx="118" cy="102" r="4.5" fill="#FDE047"/>
                                <circle cx="54" cy="38" r="4.5" fill="#FDE047"/>
                                <circle cx="134" cy="86" r="4.5" fill="#FDE047"/>
                                <circle cx="102" cy="54" r="4.5" fill="#FDE047"/>
                                <circle cx="86" cy="38" r="4.5" fill="#FDE047"/>
                                <!-- 外側2点 (赤) -->
                                <circle cx="166" cy="70" r="4.5" fill="#F43F5E"/>
                                <circle cx="182" cy="86" r="4.5" fill="#F43F5E"/>
                                <text x="118" y="168" text-anchor="middle" fill="#99F6E4" font-size="10" font-weight="900">四分円（面積 π/4）</text>
                                <text x="164" y="42" text-anchor="middle" fill="#FDA4AF" font-size="9.5" font-weight="800">外側</text>
                            </svg>
                        </div>
                        <div class="svg-frame">
                            <div class="fig-cap">図3-2(右)：試行回数 N と推定値 π の推移（3試行）</div>
                            <svg viewBox="0 0 280 210" class="exam-svg" aria-label="モンテカルロ法の試行回数と円周率の収束グラフ">
                                <rect x="2" y="2" width="276" height="206" rx="10" fill="#07191A" stroke="#A78BFA" stroke-opacity="0.5" stroke-width="1.5"/>
                                <line x1="46" y1="24" x2="46" y2="174" stroke="#64748B" stroke-width="1.5"/>
                                <line x1="46" y1="174" x2="262" y2="174" stroke="#64748B" stroke-width="1.5"/>
                                <!-- 真値 pi=3.1416 -->
                                <line x1="46" y1="98" x2="262" y2="98" stroke="#FACC15" stroke-width="1.8" stroke-dasharray="5,3"/>
                                <text x="260" y="83" text-anchor="end" fill="#FEF08A" font-size="9.5" font-weight="900">真値 π ≈ 3.1416</text>
                                <g fill="#94A3B8" font-size="9.5" text-anchor="end">
                                    <text x="41" y="34">3.6</text>
                                    <text x="41" y="101" fill="#FEF08A">3.14</text>
                                    <text x="41" y="170">2.7</text>
                                </g>
                                <g fill="#94A3B8" font-size="9" text-anchor="middle">
                                    <text x="72" y="189">N=100</text>
                                    <text x="128" y="189">1,000</text>
                                    <text x="184" y="189">1万</text>
                                    <text x="242" y="189">10万</text>
                                </g>
                                <polyline points="72,46 128,118 184,94 242,99" fill="none" stroke="#2DD4BF" stroke-width="2.2"/>
                                <polyline points="72,152 128,84 184,104 242,97" fill="none" stroke="#F472B6" stroke-width="2.2"/>
                                <polyline points="72,96 128,110 184,96 242,98" fill="none" stroke="#A78BFA" stroke-width="2.2"/>
                                <text x="154" y="164" text-anchor="middle" fill="#CBD5E1" font-size="9.5">Nが大きいほどばらつきが小さく真値付近へ収束</text>
                            </svg>
                        </div>
                    </div>

                    <div class="dncl-block">
                        <div class="dncl-head">プログラム3：モンテカルロ法 <code>sim_pi(N)</code> ＆ 4段階N×3試行の収束・誤差検証メイン（DNCL・全28行）</div>
<pre class="dncl-code"><span class="ln">01</span> 関数 sim_pi(N) を定義する：
<span class="ln">02</span>   cnt = 0
<span class="ln">03</span>   i を 1 から N まで 1 ずつ増やしながら繰り返す：
<span class="ln">04</span>     x = 乱数()                             # 0 以上 1 未満の一様実数乱数
<span class="ln">05</span>     y = 乱数()
<span class="ln">06</span>     もし <span class="blank-chip">【 ケ 】</span> ならば：
<span class="ln">07</span>       cnt = cnt + 1
<span class="ln">08</span>   pi_est = <span class="blank-chip">【 コ 】</span>
<span class="ln">09</span>   pi_est を返す
<span class="ln">10</span>
<span class="ln">11</span> PI_TRUE = 3.141593                         # 比較用の円周率（小数第6位）
<span class="ln">12</span> N_list = [100, 1000, 10000, 100000]        # 検証する4段階の試行回数
<span class="ln">13</span> trials = 3                                 # 各Nあたりの独立実験回数
<span class="ln">14</span> k を 0 から 要素数(N_list) - 1 まで 1 ずつ増やしながら繰り返す：
<span class="ln">15</span>   N = N_list[k]
<span class="ln">16</span>   sum_pi = 0
<span class="ln">17</span>   max_err = 0
<span class="ln">18</span>   t を 1 から trials まで 1 ずつ増やしながら繰り返す：
<span class="ln">19</span>     est = sim_pi(N)
<span class="ln">20</span>     sum_pi = sum_pi + est
<span class="ln">21</span>     err = est - PI_TRUE
<span class="ln">22</span>     もし err &lt; 0 ならば：
<span class="ln">23</span>       err = -err                           # 絶対誤差 |est - π| を算出
<span class="ln">24</span>     もし err &gt; max_err ならば：
<span class="ln">25</span>       max_err = err
<span class="ln">26</span>   avg_pi = sum_pi / trials
<span class="ln">27</span>   表示する("N=", N, " / 3試行平均:", avg_pi, " / 最大誤差:", max_err)
<span class="ln">28</span> 表示する("8点手動デモ例 (cnt=6):", 4 * 6 / 8)</pre>
                    </div>
                    <p class="exam-q-ref">→ 右側の空欄 <strong>【ケ】【コ】【サ】</strong> に解答せよ。</p>
                </div>
            `,
            questions: [
                {
                    id: 'q3_1',
                    label: 'ア',
                    points: 2,
                    format: 'vocab6',
                    unit: '第4章：選択ソート内側ループ開始位置',
                    prompt: 'プログラム1（選択ソート）の 07 行目【ア】に入る、未整列部分の最小値を探索する内側ループ j の開始値を次の語群から選べ。',
                    opts: [
                        'i + 1',
                        '0',
                        'i - 1',
                        '1',
                        'n - 1',
                        'min_idx'
                    ],
                    ans: 0,
                    explain: '06行目で暫定最小値の位置を min_idx = i にセットしているため、比較対象はその右隣の添字 i + 1 から末尾 n - 1 まで調べればよい！0から回すとすでに確定済みの左側要素と誤って比較してしまう。',
                    reviewApp: { title: 'トレジャーハンター猫と魔宮のアルゴリズム', url: `${GH_BASE}/joho1-ch4-treasure-algo/` }
                },
                {
                    id: 'q3_2',
                    label: 'イ',
                    points: 2,
                    unit: '第4章：選択ソートの最小値更新条件',
                    prompt: 'プログラム1の 09 行目【イ】に入る、昇順整列のために最小値位置 min_idx を更新する条件式を選べ。',
                    opts: [
                        'Vote[j] < Vote[min_idx]',
                        'Vote[j] > Vote[min_idx]',
                        'Vote[j] < Vote[i]',
                        'j < min_idx'
                    ],
                    ans: 0,
                    explain: '現在までの暫定最小値 Vote[min_idx] よりもさらに小さい要素 Vote[j] が見つかったら min_idx = j に更新する！Vote[i] と比べると途中で見つけたもっと小さい値を上書きしてしまう定番ミスに注意。',
                    reviewApp: { title: 'トレジャーハンター猫と魔宮のアルゴリズム', url: `${GH_BASE}/joho1-ch4-treasure-algo/` }
                },
                {
                    id: 'q3_3',
                    label: 'ウ',
                    points: 2,
                    unit: '第4章：一時変数を用いた配列要素交換（スワップ）',
                    prompt: 'プログラム1の 14 行目【ウ】に入る、Vote[i] と Vote[min_idx] の値を正しく入れ替える処理を選べ。',
                    opts: [
                        'Vote[min_idx] = tmp',
                        'Vote[i] = tmp',
                        'tmp = Vote[min_idx]',
                        'Vote[min_idx] = Vote[i]'
                    ],
                    ans: 0,
                    explain: '12行目で元の Vote[i] を tmp へ退避し、13行目で Vote[i] に最小値を代入したため、14行目では退避していた tmp を Vote[min_idx] へ戻せば交換完了（続く15〜17行目で連動配列 PhotoID も同様にスワップする）！',
                    reviewApp: { title: 'ねこ宅配・配列パニック（配列演習）', url: `${GH_BASE}/joho1-ch4-array-panic/` }
                },
                {
                    id: 'q3_4',
                    label: 'エ',
                    points: 2,
                    unit: '第4章：選択ソートの途中状態トレース',
                    prompt: '図3-1の初期配列 Vote = [42, 15, 38, 10, 27] にプログラム1を実行したとき、i = 2（3回目のパス）が終了した直後の配列 Vote の内容を選べ。',
                    opts: [
                        '[10, 15, 27, 42, 38]',
                        '[10, 15, 38, 42, 27]',
                        '[10, 15, 27, 38, 42]',
                        '[10, 27, 15, 38, 42]'
                    ],
                    ans: 0,
                    explain: 'i=0: [3]10と[0]42交換 → [10,15,38,42,27]。i=1: 最小は[1]15なので交換なし → [10,15,38,42,27]。i=2: [2..4]の最小は[4]27なので[2]38と交換 → [10, 15, 27, 42, 38]！',
                    reviewApp: { title: 'トレジャーハンター猫と魔宮のアルゴリズム', url: `${GH_BASE}/joho1-ch4-treasure-algo/` }
                },
                {
                    id: 'q3_5',
                    label: 'オ',
                    points: 3,
                    unit: '第4章：選択ソートの比較回数・交換回数特性',
                    prompt: '要素数 n = 5 の配列に対する選択ソート（プログラム1）の計算量特性として、最も適切な記述を選べ。',
                    opts: [
                        '比較回数は並び方によらず常に 10 回だが、交換回数は最大 4 回（本例では 3 回）と少ない。',
                        '配列が最初から完全昇順であれば、比較回数も 4 回へ激減し交換回数は 0 回になる。',
                        '比較回数は常に 5 回で済むが、1パスごとに最大 4 回の要素交換が発生する。',
                        '配列が完全降順のときは比較回数が 20 回に増え、交換回数も 10 回に増加する。'
                    ],
                    ans: 0,
                    explain: '選択ソートの比較回数は常に n(n-1)÷2 = 4+3+2+1 = 10回で一定（完全昇順でも減らない）。一方、交換は1パス最大1回（最大 n-1 = 4回、本例はi=1で自己交換を省くため3回）と少ないのが大きな長所！',
                    reviewApp: { title: 'トレジャーハンター猫と魔宮のアルゴリズム', url: `${GH_BASE}/joho1-ch4-treasure-algo/` }
                },
                {
                    id: 'q3_6',
                    label: 'カ',
                    points: 3,
                    format: 'vocab6',
                    unit: '第4章：挿入ソートのwhile継続条件と短絡評価',
                    prompt: 'プログラム2（挿入ソート）の 08 行目【カ】に入る、配列の範囲外参照を防ぎつつ key より大きい要素を右へずらす継続条件式を次の語群から選べ。',
                    opts: [
                        'j >= 0 かつ A[j] > key',
                        'j > 0 かつ A[j] < key',
                        'j >= 0 または A[j] > key',
                        'j <= n - 1 かつ A[j] == key',
                        'j > 0 かつ A[j] > key',
                        'j >= 0 かつ A[j] < key'
                    ],
                    ans: 0,
                    explain: '先頭要素 A[0] まで比較する必要があるため「j >= 0」が必須（j > 0 だと A[0] を調べ落とす！）。さらに「かつ」で A[j] > key と繋ぎ、j >= 0 を先に書くことで j = -1 のときの配列外参照を防ぐ！',
                    reviewApp: { title: 'ループ・オブ・ザ・デッド（条件反復＆break）', url: `${GH_BASE}/joho1-ch4-zombie-loop/` }
                },
                {
                    id: 'q3_7',
                    label: 'キ',
                    points: 2,
                    unit: '第4章：挿入ソートの右シフト操作',
                    prompt: 'プログラム2の 10 行目【キ】に入る、key の挿入場所を空けるために要素を1つ右へずらす右辺の式を選べ。',
                    opts: [
                        'A[j]',
                        'A[j + 2]',
                        'key',
                        'A[i]'
                    ],
                    ans: 0,
                    explain: 'key より大きい要素 A[j] を1つ右の枠 A[j + 1] へずらす処理なので「A[j + 1] = A[j]」！こうして空いた位置 A[j + 1] に15行目で key を差し込む。',
                    reviewApp: { title: 'ねこ宅配・配列パニック（配列演習）', url: `${GH_BASE}/joho1-ch4-array-panic/` }
                },
                {
                    id: 'q3_8',
                    label: 'ク',
                    points: 2,
                    unit: '第4章：ほぼ整列済み配列での挿入ソートの高速性',
                    prompt: 'ほぼ昇順に並んだ5要素配列 A = [10, 15, 27, 38, 30] に対して挿入ソート（プログラム2）を実行したときの、要素値（A[j] > key）の合計比較回数と、完全昇順のときの比較回数の組合せを選べ。',
                    opts: [
                        '本配列では 5 回 ／ 完全昇順なら 4 回（選択ソートの10回より大幅に少ない）',
                        '本配列では 10 回 ／ 完全昇順でも常に 10 回（選択ソートと同じ）',
                        '本配列では 4 回 ／ 完全昇順なら 0 回（ループを1回も実行しない）',
                        '本配列では 8 回 ／ 完全昇順なら 6 回（要素数より必ず多くなる）'
                    ],
                    ans: 0,
                    explain: 'i=1(15): 10>15偽(1回)、i=2(27): 15>27偽(1回)、i=3(38): 27>38偽(1回)、i=4(30): 38>30真→27>30偽(2回)で合計わずか 5回！完全昇順なら各パス1回ずつ計 n-1 = 4回（O(n)）で終わるのが挿入ソート最大の強み！',
                    reviewApp: { title: '二分カラテ師範とバブル相撲部屋', url: `${GH_BASE}/joho1-ch4-karate-sumo/` }
                },
                {
                    id: 'q3_9',
                    label: 'ケ',
                    points: 2,
                    unit: '第6章：モンテカルロ法の四分円内判定条件',
                    prompt: 'プログラム3（モンテカルロ法）の 06 行目【ケ】に入る、点 (x, y) が原点中心・半径1の四分円の内側または周上にあるかを判定する条件式を選べ。',
                    opts: [
                        'x * x + y * y <= 1',
                        'x + y <= 1',
                        'x * x + y * y >= 1',
                        'x * y <= 1'
                    ],
                    ans: 0,
                    explain: '原点 (0,0) から点 (x,y) までの距離が1以下 ⇔ √(x² + y²) <= 1 ⇔ 両辺を2乗して x * x + y * y <= 1！x + y <= 1 だと直線で切り取った直角三角形（面積 0.5）になってしまうので要注意！',
                    reviewApp: { title: 'サイコロ神社の豪運猫', url: `${GH_BASE}/joho1-ch6-dice-shrine/` }
                },
                {
                    id: 'q3_10',
                    label: 'コ',
                    points: 2,
                    unit: '第6章：モンテカルロ法の円周率推定式と手計算',
                    prompt: 'プログラム3の 08 行目【コ】に入る円周率の推定式と、図3-2(左)のように N = 8 点打って四分円内に cnt = 6 点入ったときの推定値 pi_est の組合せを選べ。',
                    opts: [
                        '4 * cnt / N ／ 推定値は 3.0',
                        'cnt / N ／ 推定値は 0.75',
                        '2 * cnt / N ／ 推定値は 1.5',
                        '4 * N / cnt ／ 推定値は 5.33'
                    ],
                    ans: 0,
                    explain: '正方形(面積1)に対する四分円(面積 π/4)の面積比が cnt/N に近づくため、π/4 ≈ cnt/N → π ≈ 4 * cnt / N！N=8, cnt=6 なら 4 × 6 ÷ 8 = 3.0 となる。',
                    reviewApp: { title: 'サイコロ神社の豪運猫', url: `${GH_BASE}/joho1-ch6-dice-shrine/` }
                },
                {
                    id: 'q3_11',
                    label: 'サ',
                    points: 3,
                    format: 'ab',
                    noShuffle: true,
                    unit: '第6章：大数の法則・確率的ゆらぎと試行回数',
                    prompt: 'プログラム3と図3-2(右)の実験結果（N = 100 〜 100,000）から読み取れるモンテカルロ法の統計的性質に関する次の記述 a・b の正誤の組合せを選べ。',
                    statements: {
                        a: '試行回数 N を増やすほど推定値のばらつきは小さく真値 π 付近へ収束する傾向があるが、確率的ゆらぎがあるため毎回必ず単調に誤差が減るとは限らない。',
                        b: '試行回数を N = 100,000 まで増やせば、有限回のモンテカルロ法シミュレーションだけで円周率の厳密な値を小数第100位まで誤差なく確定できる。'
                    },
                    opts: [
                        'a：正 ／ b：正',
                        'a：正 ／ b：誤',
                        'a：誤 ／ b：正',
                        'a：誤 ／ b：誤'
                    ],
                    ans: 1,
                    explain: 'a は正（大数の法則で N が大きいほど分散は縮小するが、紫線のように一時的に真値から離れる試行もあり得る）。b は誤（モンテカルロ法は乱数に基づく近似推定であり、有限試行で小数第100位まで厳密確定することはできない！）。',
                    reviewApp: { title: 'サイコロ神社の豪運猫', url: `${GH_BASE}/joho1-ch6-dice-shrine/` }
                }
            ],

            // 第3問 動的ステップトレース表データ（3シナリオ）
            traceScenarios: [
                {
                    id: 'tr_sel',
                    title: '① 選択ソート（比較10回・交換わずか3回）',
                    desc: 'Vote = [42, 15, 38, 10, 27] の未整列部分から最小値位置 min_idx を探して先頭 i と交換する全ステップ！',
                    cols: ['パス (i)', '比較範囲 j', '比較回数', '最小値 min_idx', '交換実行？', 'パス終了後の Vote'],
                    rows: [
                        ['開始前', '-', '0回', '-', '-', '[42, 15, 38, 10, 27]'],
                        ['i = 0', 'j = 1〜4', '4回', 'min_idx = 3 (値10)', 'あり ([0]⇄[3])', '[10, 15, 38, 42, 27]'],
                        ['i = 1', 'j = 2〜4', '3回', 'min_idx = 1 (値15)', 'なし (min_idx==i)', '[10, 15, 38, 42, 27]'],
                        ['i = 2', 'j = 3〜4', '2回', 'min_idx = 4 (値27)', 'あり ([2]⇄[4])', '[10, 15, 27, 42, 38]'],
                        ['i = 3', 'j = 4のみ', '1回', 'min_idx = 4 (値38)', 'あり ([3]⇄[4])', '[10, 15, 27, 38, 42]（完了！）']
                    ]
                },
                {
                    id: 'tr_ins',
                    title: '② 挿入ソート（ほぼ昇順なら比較わずか5回！）',
                    desc: 'A = [10, 15, 27, 38, 30] にプログラム2を実行したとき、右シフトと比較回数がどう抑えられるか追跡！',
                    cols: ['パス (i)', '取り出す key', '比較した要素 A[j]', '比較回数', '右シフト数', '差し込み後の A'],
                    rows: [
                        ['開始前', '-', '-', '0回', '0回', '[10, 15, 27, 38, 30]'],
                        ['i = 1', 'key = 15', 'A[0]=10 > 15? → 偽', '1回', '0回', '[10, 15, 27, 38, 30]'],
                        ['i = 2', 'key = 27', 'A[1]=15 > 27? → 偽', '1回', '0回', '[10, 15, 27, 38, 30]'],
                        ['i = 3', 'key = 38', 'A[2]=27 > 38? → 偽', '1回', '0回', '[10, 15, 27, 38, 30]'],
                        ['i = 4', 'key = 30', '38>30(真→シフト), 27>30(偽)', '2回', '1回', '[10, 15, 27, 30, 38]（計5回で完了！）']
                    ]
                },
                {
                    id: 'tr_mc',
                    title: '③ モンテカルロ法 8点判定トレース（π ≈ 3.0）',
                    desc: '図3-2(左)の8点それぞれについて x² + y² <= 1 を判定し、推定円周率 4 * cnt / i が変化する様子！',
                    cols: ['点番号 i', '乱数 (x, y)', 'x² + y² の値', '四分円内？', '累積 cnt', '途中推定 4*cnt/i'],
                    rows: [
                        ['1点目', '(0.2, 0.3)', '0.04 + 0.09 = 0.13', '⭕ 内側 (<=1)', '1', '4.00'],
                        ['2点目', '(0.8, 0.7)', '0.64 + 0.49 = 1.13', '❌ 外側 (>1)', '1', '2.00'],
                        ['3点目', '(0.5, 0.5)', '0.25 + 0.25 = 0.50', '⭕ 内側 (<=1)', '2', '2.67'],
                        ['4点目', '(0.9, 0.6)', '0.81 + 0.36 = 1.17', '❌ 外側 (>1)', '2', '2.00'],
                        ['5点目', '(0.1, 0.9)', '0.01 + 0.81 = 0.82', '⭕ 内側 (<=1)', '3', '2.40'],
                        ['6点目', '(0.6, 0.6)', '0.36 + 0.36 = 0.72', '⭕ 内側 (<=1)', '4', '2.67'],
                        ['7点目', '(0.4, 0.8)', '0.16 + 0.64 = 0.80', '⭕ 内側 (<=1)', '5', '2.86'],
                        ['8点目', '(0.3, 0.9)', '0.09 + 0.81 = 0.90', '⭕ 内側 (<=1)', '6', '3.00（6/8 × 4）']
                    ]
                }
            ]
        },

        // ====================================================================
        // 第4問（25点・データの活用・11空欄 ア〜サ・完全未出題統計フルコース）
        // ====================================================================
        {
            id: 'sec4',
            number: 4,
            shortTitle: '第4問',
            title: '第4問 データの活用（クロス集計＆シンプソンのパラドックス・標準化/偏差値・重回帰/決定係数・尺度水準）',
            scoreTotal: 25,
            targetMinutes: 15,
            castName: '電卓ブロッコリー分析官 ＆ ストップウォッチおにぎり',
            castQuote: '「シンプソンのパラドックスで結論が真逆になる瞬間と、素点vs偏差値の逆転、さらに重回帰と4つの尺度水準まで完全制覇だブロ！」',
            passageHtml: `
                <div class="exam-lead-box">
                    <span class="exam-tag">第4問（配点 25点 / 目安15分）：文化祭試食アンケートの層別分析・テスト標準化・模擬店売上の重回帰モデル</span>
                    <p>次の文章を読み、後の問い（【ア】〜【サ】）に答えよ。データサイエンス班の<strong>ブロッコリーさん</strong>と<strong>おにぎりさん</strong>は、文化祭の新メニュー試食アンケート（計200名）のクロス集計分析、自分の定期テスト結果の科目間比較（標準化と偏差値）、および過去の模擬店データを用いた売上の<strong>重回帰分析</strong>とデータの<strong>尺度水準</strong>の検討を行っている。</p>
                </div>

                <div class="sub-block">
                    <h4>問1　クロス集計表と層別分析（シンプソンのパラドックスの検証）</h4>
                    <p>実行委員会は、新メニュー候補の「<strong>A案（激辛ちくわ）</strong>」と「<strong>B案（チーズちくわ）</strong>」のどちらを本番で採用するか決めるため、1年生と3年生の計200名へ試食アンケート（各案100名ずつ）を実施した（<strong>表4-1・図4-1</strong>）。</p>
                    <div class="exam-dialog">
                        <div class="dlg-line"><span class="dlg-sp">おにぎりさん：</span><span>表4-1の「全体合計」を見て！A案は100人中76人が満足（<code>76.0%</code>）、B案は100人中64人が満足（<code>64.0%</code>）だから、12ポイント差でA案の圧勝だね！もう激辛ちくわ（A案）に即決しちゃおうよ！</span></div>
                        <div class="dlg-line"><span class="dlg-sp alt">ブロッコリーさん：</span><span>ちょっと待っておにぎりさん！表4-1の下半分にある「<strong>学年別（3年生・1年生）に層別したクロス集計</strong>」をよく計算してみて！3年生の満足率でも、1年生の満足率でも、なんと全体の結論とは<strong>真逆の結果</strong>になっているじゃないか！！</span></div>
                        <div class="dlg-line"><span class="dlg-sp teacher">先生：</span><span>素晴らしい発見だね！全体を集計したときの優劣と、グループ（層）ごとに分けたときの優劣がすべての層で逆転する有名な統計現象だよ。なぜそんな不思議な逆転が起きたのか、各メニューを試食した「3年生と1年生の人数比」に注目して仕組みを解き明かそう（<strong>【ア】【イ】【ウ】</strong>）。</span></div>
                    </div>

                    <div class="fig-cap">表4-1：新メニュー試食アンケートの全体集計および学年別クロス集計（計200名）</div>
                    <table class="exam-table compact">
                        <thead>
                            <tr><th>集計区分</th><th>A案（激辛ちくわ）：満足 / 試食数（満足率）</th><th>B案（チーズちくわ）：満足 / 試食数（満足率）</th></tr>
                        </thead>
                        <tbody>
                            <tr><td><strong>全体合計（計200名）</strong></td><td>76 / 100 名（<strong>76.0%</strong>）</td><td>64 / 100 名（<strong>64.0%</strong>）</td></tr>
                            <tr><td>層別：<strong>3年生</strong>（計100名）</td><td>72 / 90 名（<strong>[ ? (【ア】) ]</strong>）</td><td>9 / 10 名（<strong>[ ? (【ア】) ]</strong>）</td></tr>
                            <tr><td>層別：<strong>1年生</strong>（計100名）</td><td>4 / 10 名（<strong>[ ? (【ア】) ]</strong>）</td><td>55 / 90 名（<strong>[ ? (【ア】) ]</strong>）</td></tr>
                        </tbody>
                    </table>

                    <div class="svg-frame" style="margin-top:8px;">
                        <div class="fig-cap">図4-1：全体満足率 vs 学年別（層別）満足率の逆転グラフ</div>
                        <svg viewBox="0 0 540 162" class="exam-svg" aria-label="シンプソンのパラドックス棒グラフ">
                            <rect x="2" y="2" width="536" height="158" rx="10" fill="#07191A" stroke="#2DD4BF" stroke-opacity="0.45" stroke-width="1.5"/>
                            <line x1="48" y1="24" x2="48" y2="128" stroke="#64748B" stroke-width="1.5"/>
                            <line x1="48" y1="128" x2="516" y2="128" stroke="#64748B" stroke-width="1.5"/>
                            <g fill="#94A3B8" font-size="9.5" text-anchor="end">
                                <text x="42" y="31">100%</text>
                                <text x="42" y="80">50%</text>
                                <text x="42" y="131">0%</text>
                            </g>
                            <!-- 全体 -->
                            <rect x="76" y="52" width="40" height="76" rx="4" fill="#F43F5E"/>
                            <text x="96" y="46" text-anchor="middle" fill="#FECDD3" font-size="10" font-weight="900">A:76%</text>
                            <rect x="122" y="64" width="40" height="64" rx="4" fill="#2DD4BF"/>
                            <text x="142" y="58" text-anchor="middle" fill="#99F6E4" font-size="10" font-weight="900">B:64%</text>
                            <text x="119" y="145" text-anchor="middle" fill="#FEF08A" font-size="10.5" font-weight="900">全体 (A優位!)</text>

                            <line x1="192" y1="26" x2="192" y2="146" stroke="#334155" stroke-dasharray="4,4"/>

                            <!-- 3年生 -->
                            <rect x="220" y="48" width="40" height="80" rx="4" fill="#F43F5E"/>
                            <text x="240" y="42" text-anchor="middle" fill="#FECDD3" font-size="10" font-weight="900">A:?%</text>
                            <rect x="266" y="38" width="40" height="90" rx="4" fill="#2DD4BF"/>
                            <text x="286" y="32" text-anchor="middle" fill="#99F6E4" font-size="10" font-weight="900">B:?%</text>
                            <text x="263" y="145" text-anchor="middle" fill="#5EEAD4" font-size="10.5" font-weight="900">3年生 (B優位!)</text>

                            <!-- 1年生 -->
                            <rect x="372" y="88" width="40" height="40" rx="4" fill="#F43F5E"/>
                            <text x="392" y="82" text-anchor="middle" fill="#FECDD3" font-size="10" font-weight="900">A:?%</text>
                            <rect x="418" y="67" width="40" height="61" rx="4" fill="#2DD4BF"/>
                            <text x="438" y="61" text-anchor="middle" fill="#99F6E4" font-size="10" font-weight="900">B:?%</text>
                            <text x="415" y="145" text-anchor="middle" fill="#5EEAD4" font-size="10.5" font-weight="900">1年生 (B優位!)</text>
                        </svg>
                    </div>
                    <div class="exam-cond-box" style="margin-top:8px;">
                        <div class="exam-cond-title">🔎 【層別分析と交絡因子（シンプソンのパラドックス）の確認メモ】</div>
                        <ul>
                            <li>試食人数構成：A案（激辛）は「3年生90名・1年生10名」、B案（チーズ）は「3年生10名・1年生90名」と<strong>学年構成比が大きく偏っている</strong>。</li>
                            <li>全体比較だけで即断すると、属性（学年）という<strong>交絡因子</strong>の影響に騙され、どの学年でも評価が高い案を見落としてしまう。</li>
                        </ul>
                    </div>
                    <p class="exam-q-ref">→ 右側の空欄 <strong>【ア】【イ】【ウ】</strong> に解答せよ。</p>
                </div>

                <div class="sub-block">
                    <h4>問2　データの標準化（Zスコア）と偏差値による異なる科目の公平な比較</h4>
                    <p>次に、おにぎりさんは返却された定期テストの2科目（<strong>情報Ⅰ</strong>と<strong>英語</strong>）の結果（<strong>表4-2</strong>）を見て、「素点は英語の方が4点高いから、英語の方が学年順位が上のはずだ」と考えた。しかし2科目の平均点と散らばり（標準偏差）が異なるため、各データを平均 <code>0</code>・標準偏差 <code>1</code> へ揃える<strong>標準化（Zスコア：<code>Z = (得点 − 平均値) ÷ 標準偏差</code>）</strong>と、<strong>偏差値（<code>50 + 10 × Z</code>）</strong>を用いて比較することにした。</p>
                    <div class="fig-cap">表4-2：おにぎりさんの定期テスト得点と学年統計量</div>
                    <table class="exam-table compact">
                        <thead>
                            <tr><th>科目</th><th>おにぎりさんの得点</th><th>学年平均値</th><th>学年標準偏差</th><th>平均との差</th></tr>
                        </thead>
                        <tbody>
                            <tr><td><strong>情報Ⅰ</strong></td><td>78 点</td><td>66 点</td><td>8 点</td><td>+12 点</td></tr>
                            <tr><td><strong>英語</strong></td><td>82 点</td><td>70 点</td><td>12 点</td><td>+12 点</td></tr>
                        </tbody>
                    </table>
                    <div class="exam-dialog">
                        <div class="dlg-line"><span class="dlg-sp">おにぎりさん：</span><span>表4-2を見てよ！英語は82点で情報Ⅰは78点だし、どちらも学年平均よりちょうど <code>+12点</code> 高いよね。素点が4点も高い英語の方が当然すごいはずだよね？</span></div>
                        <div class="dlg-line"><span class="dlg-sp alt">ブロッコリーさん：</span><span>いや、<strong>図4-2</strong>の2つの分布の山を見比べてごらん！情報Ⅰは標準偏差が <code>8点</code> でみんな平均66点の周りにギュッと密集しているから、そこから <code>+12点</code> 飛び出すのはかなり上位なんだよ。一方、英語は標準偏差が <code>12点</code> で裾野が広いから、<code>+12点</code> はちょうど標準偏差1個分（<code>+1.0σ</code>）の位置なんだ（<strong>【エ】【オ】</strong>）。</span></div>
                        <div class="dlg-line"><span class="dlg-sp teacher">先生：</span><span>素晴らしい図解だね！標準化（Zスコア）に変換するとどんなテストも「平均 <code>0</code>・標準偏差 <code>1</code>」の共通のものさしに揃うんだ。さらに正規分布に従う集団で、平均 <code>±1σ</code>・<code>±2σ</code>・<code>±3σ</code> の範囲にデータが何％くらい収まるかもセットで押さえておこう（<strong>【カ】</strong>）。</span></div>
                    </div>
                    <div class="svg-frame">
                        <div class="fig-cap">図4-2：情報Ⅰ（平均66・σ=8）vs 英語（平均70・σ=12）の分布と標準化位置（Zスコア）比較</div>
                        <svg viewBox="0 0 540 164" class="exam-svg" aria-label="情報Iと英語の標準偏差と偏差値比較図">
                            <rect x="2" y="2" width="536" height="160" rx="10" fill="#07191A" stroke="#2DD4BF" stroke-opacity="0.45" stroke-width="1.5"/>
                            <!-- 左：情報I -->
                            <text x="138" y="22" text-anchor="middle" fill="#5EEAD4" font-size="11.5" font-weight="900">情報Ⅰ（平均 66 / σ = 8）</text>
                            <line x1="24" y1="126" x2="252" y2="126" stroke="#64748B" stroke-width="1.5"/>
                            <path d="M 38 126 Q 92 124 114 78 Q 138 30 162 78 Q 184 124 238 126" fill="#0D9488" fill-opacity="0.28" stroke="#2DD4BF" stroke-width="2.2"/>
                            <line x1="138" y1="42" x2="138" y2="126" stroke="#94A3B8" stroke-dasharray="4,3"/>
                            <line x1="186" y1="48" x2="186" y2="126" stroke="#FDE047" stroke-width="2.2"/>
                            <circle cx="186" cy="96" r="4.5" fill="#FDE047"/>
                            <text x="138" y="142" text-anchor="middle" fill="#94A3B8" font-size="9.5">平均 66</text>
                            <text x="192" y="142" text-anchor="middle" fill="#FEF08A" font-size="9.5" font-weight="900">78点 (+12点)</text>
                            <text x="193" y="64" text-anchor="start" fill="#FEF08A" font-size="9.5" font-weight="900">山が鋭い!</text>

                            <line x1="270" y1="20" x2="270" y2="148" stroke="#334155" stroke-dasharray="4,4"/>

                            <!-- 右：英語 -->
                            <text x="404" y="22" text-anchor="middle" fill="#DDD6FE" font-size="11.5" font-weight="900">英語（平均 70 / σ = 12）</text>
                            <line x1="290" y1="126" x2="518" y2="126" stroke="#64748B" stroke-width="1.5"/>
                            <path d="M 296 126 Q 344 118 372 86 Q 404 54 436 86 Q 464 118 512 126" fill="#7C3AED" fill-opacity="0.25" stroke="#A78BFA" stroke-width="2.2"/>
                            <line x1="404" y1="54" x2="404" y2="126" stroke="#94A3B8" stroke-dasharray="4,3"/>
                            <line x1="448" y1="60" x2="448" y2="126" stroke="#FB7185" stroke-width="2.2"/>
                            <circle cx="448" cy="96" r="4.5" fill="#FB7185"/>
                            <text x="404" y="142" text-anchor="middle" fill="#94A3B8" font-size="9.5">平均 70</text>
                            <text x="456" y="142" text-anchor="middle" fill="#FECDD3" font-size="9.5" font-weight="900">82点 (+12点)</text>
                            <text x="455" y="72" text-anchor="start" fill="#DDD6FE" font-size="9.5" font-weight="900">裾が広い!</text>
                        </svg>
                    </div>
                    <p class="exam-q-ref">→ 右側の空欄 <strong>【エ】【オ】【カ】</strong> に解答せよ。</p>
                </div>

                <div class="sub-block">
                    <h4>問3　重回帰分析・決定係数 R² と 4つの尺度水準</h4>
                    <p>最後に2人は、過去20日間の模擬店データから日別売上 <code>y</code>（千円）を予測するモデルを構築した。まず「当日の最高気温 <code>x₁</code>（℃）」だけを説明変数にした<strong>単回帰分析</strong>を行ったところ、気温と売上の相関係数は <code>r = 0.60</code> であった。次に説明変数を2つに増やし、「最高気温 <code>x₁</code>（℃）」と「宣伝SNS投稿回数 <code>x₂</code>（回）」から売上を予測する<strong>重回帰分析</strong>を行ったところ、重回帰式 <strong><code>y = 1.5 x₁ + 4.0 x₂ + 10</code></strong> が得られ、モデルの当てはまりの良さを示す<strong>決定係数 <code>R²</code></strong> は <strong><code>0.81</code></strong> へと大きく向上した（<strong>表4-3</strong>）。</p>
                    <div class="fig-cap">表4-3：模擬店データに含まれる4変数の内容と回帰モデルの比較</div>
                    <table class="exam-table compact">
                        <thead>
                            <tr><th>変数名</th><th>データの内容と例</th><th>モデル比較メモ</th></tr>
                        </thead>
                        <tbody>
                            <tr><td>クラス番号</td><td>1組=101, 2組=102, 3組=103（区別のラベル）</td><td rowspan="2"><strong>単回帰モデル</strong>（<code>x₁</code>のみ）<br>相関係数 <code>r = 0.60</code><br>決定係数 <code>R² = [ ? (【キ】) ]</code></td></tr>
                            <tr><td>満足度ランク</td><td>1:不満, 2:やや不満, 3:普通, 4:満足, 5:大変満足</td></tr>
                            <tr><td>最高気温 <code>x₁</code></td><td>当日の気温（単位：摂氏 ℃、例：10℃, 20℃）</td><td rowspan="2"><strong>重回帰モデル</strong>（<code>x₁, x₂</code>）<br><code>y = 1.5 x₁ + 4.0 x₂ + 10</code><br>決定係数 <code>R² = 0.81</code></td></tr>
                            <tr><td>日別売上 <code>y</code></td><td>当日の売上合計（単位：千円、0円＝売上なし）</td></tr>
                        </tbody>
                    </table>
                    <div class="svg-frame" style="margin-top:8px;">
                        <div class="fig-cap">図4-3：単回帰モデル（<code>x₁</code>のみ）vs 重回帰モデル（<code>x₁, x₂</code>）の決定係数 R²（説明力）の比較</div>
                        <svg viewBox="0 0 540 124" class="exam-svg" aria-label="単回帰と重回帰の決定係数R2比較バー">
                            <rect x="2" y="2" width="536" height="120" rx="10" fill="#07191A" stroke="#A78BFA" stroke-opacity="0.5" stroke-width="1.5"/>
                            <text x="16" y="42" fill="#BAE6FD" font-size="11" font-weight="900">単回帰 (x₁のみ)</text>
                            <rect x="130" y="24" width="136" height="28" rx="5" fill="#0284C7"/>
                            <text x="198" y="42" text-anchor="middle" fill="#FFFFFF" font-size="10.5" font-weight="900">説明分 R² = ?%</text>
                            <rect x="268" y="24" width="244" height="28" rx="5" fill="#1E293B" stroke="#475569"/>
                            <text x="390" y="42" text-anchor="middle" fill="#94A3B8" font-size="10" font-weight="800">残差（未説明の変動）</text>

                            <text x="16" y="90" fill="#5EEAD4" font-size="11" font-weight="900">重回帰 (x₁, x₂)</text>
                            <rect x="130" y="72" width="308" height="28" rx="5" fill="#0D9488"/>
                            <text x="284" y="90" text-anchor="middle" fill="#FFFFFF" font-size="10.5" font-weight="900">説明分 R² = 0.81（81%を説明!）</text>
                            <rect x="440" y="72" width="72" height="28" rx="5" fill="#1E293B" stroke="#475569"/>
                            <text x="476" y="90" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-weight="800">19%</text>
                        </svg>
                    </div>
                    <div class="fig-cap" style="margin-top:8px;">表4-4：データの4つの尺度水準と許容される演算・代表値の整理</div>
                    <table class="exam-table compact">
                        <thead>
                            <tr><th>尺度水準</th><th>分類（＝ / ≠）</th><th>大小順序（＜ / ＞）</th><th>差の加減（＋ / −）</th><th>倍率比較（× / ÷）</th><th>具体例</th></tr>
                        </thead>
                        <tbody>
                            <tr><td>名義尺度</td><td>○</td><td>×</td><td>×</td><td>×</td><td>血液型・クラス番号</td></tr>
                            <tr><td>順序尺度</td><td>○</td><td>○</td><td>×</td><td>×</td><td>5段階満足度・順位</td></tr>
                            <tr><td>間隔尺度</td><td>○</td><td>○</td><td>○</td><td>×</td><td>摂氏温度(℃)・西暦年</td></tr>
                            <tr><td>比例尺度</td><td>○</td><td>○</td><td>○</td><td>○</td><td>売上金額・身長・時間</td></tr>
                        </tbody>
                    </table>
                    <div class="exam-dialog">
                        <div class="dlg-line"><span class="dlg-sp">おにぎりさん：</span><span>わあ、図4-3みたいに決定係数 <code>R²</code> が大きく上がったね！じゃあ明日の予報が最高気温 <code>24℃</code>、SNS投稿 <code>5回</code> のとき、予測売上は何千円になるんだろう（<strong>【ク】</strong>）？それなら説明変数を10個も20個も手当たり次第に増やせば、未来の売上を100%完璧に当てられるのかな？</span></div>
                        <div class="dlg-line"><span class="dlg-sp teacher">先生：</span><span>そこが重回帰分析の落とし穴だよ！無関係な変数を増やしすぎると過去データだけに過剰適合（過学習）するし、最高気温と体感温度のように互いに強く相関する変数同士を同時に入れると係数の推定が不安定になる（多重共線性）んだ（<strong>【ケ】</strong>）。</span></div>
                        <div class="dlg-line"><span class="dlg-sp alt">ブロッコリーさん：</span><span>それとさっきおにぎりさんが言っていた「最高気温が <code>10℃</code> の日より <code>20℃</code> の日の方がちょうど2倍暖かい」という表現も要注意だよ！表4-4の<strong>4つの尺度水準</strong>で確認すると、摂氏温度（℃）の <code>0℃</code> は「熱エネルギーが完全ゼロ（無）」じゃなくて水が凍る基準点に過ぎないからね！（<strong>【コ】【サ】</strong>）</span></div>
                    </div>
                    <p class="exam-q-ref">→ 右側の空欄 <strong>【キ】【ク】【ケ】【コ】【サ】</strong> に解答せよ。</p>
                </div>
            `,
            questions: [
                {
                    id: 'q4_1',
                    label: 'ア',
                    points: 2,
                    unit: '第6章：クロス集計表の条件付き割合（層別満足率）',
                    prompt: '表4-1の層別クロス集計から計算される「3年生の満足率（A案 vs B案）」と「1年生の満足率（A案 vs B案）」の組合せとして正しいものを選べ。',
                    opts: [
                        '3年生：A 80.0% vs B 90.0% ／ 1年生：A 40.0% vs B 約61.1%',
                        '3年生：A 72.0% vs B 9.0% ／ 1年生：A 4.0% vs B 55.0%',
                        '3年生：A 90.0% vs B 80.0% ／ 1年生：A 61.1% vs B 40.0%',
                        '3年生：A 76.0% vs B 64.0% ／ 1年生：A 76.0% vs B 64.0%'
                    ],
                    ans: 0,
                    explain: '3年生：A=72÷90=80.0%、B=9÷10=90.0%（B勝ち！）。1年生：A=4÷10=40.0%、B=55÷90≈61.1%（B勝ち！）。全体ではA 76% > B 64% なのに、どちらの学年でもB案の方が満足率が高い！',
                    reviewApp: { title: 'ねこ税務署・お小遣い帳の査察', url: `${GH_BASE}/joho1-ch6-stats-audit/` }
                },
                {
                    id: 'q4_2',
                    label: 'イ',
                    points: 3,
                    unit: '第6章：シンプソンのパラドックスと交絡因子',
                    prompt: '表4-1・図4-1のように全体集計ではA案が優位なのに、3年生・1年生のどちらの層でもB案が優位に逆転した現象名と原因の組合せを選べ。',
                    opts: [
                        'シンプソンのパラドックス ／ もともと満足率の高い3年生がA案に偏り、厳しめの1年生がB案に偏って集計されたため',
                        '大数の法則 ／ 試食人数が200名と多すぎるために、偶然の乱数誤差が全体集計にだけ集中したため',
                        'オーバーフロー現象 ／ クロス集計の比率を足し合わせた結果が100%を超えて逆転したため',
                        'フィルターバブル ／ アンケート回答者のうち3年生のデータが全体合計から除外されていたため'
                    ],
                    ans: 0,
                    explain: '全体と層別で傾向が逆転する現象が「シンプソンのパラドックス」！A案は満足率の高い3年生が90%を占め、B案は厳しめ評価の1年生が90%を占めたという「学年（交絡因子）の人数構成の偏り」が原因だ！',
                    reviewApp: { title: 'ねこ税務署・お小遣い帳の査察', url: `${GH_BASE}/joho1-ch6-stats-audit/` }
                },
                {
                    id: 'q4_3',
                    label: 'ウ',
                    points: 2,
                    multi: 2,
                    unit: '第6章：クロス集計と層別分析の実践的留意点',
                    prompt: '今回のシンプソンのパラドックスを踏まえ、アンケートや調査データのクロス集計を分析・解釈する際の適切な態度として正しいものを、次の5つから 2 つ選べ（順不同・完答）。',
                    opts: [
                        '全体合計の単純比較だけで結論を急がず、属性（学年・性別など）ごとの人数構成比に偏りがないか確認する。',
                        '層別すると結論が複雑になって見づらいため、今後は常に全体合計の度数だけを見て多数決で判断する。',
                        '満足人数が72名と最も多い「3年生のA案」だけを残し、評価が厳しかった1年生のデータは外れ値として削除する。',
                        '交絡因子が疑われる属性ごとに層別クロス集計を行い、各層ごとの条件付き割合（満足率など）を並べて比較する。',
                        '割合（%）を使わず実数の差だけで比較すれば交絡因子の影響は常に消えるため、パーセント計算は行わない。'
                    ],
                    ans: [0, 3],
                    explain: '正しい態度は「① 属性ごとの人数構成比の偏りを確認すること」と「② 交絡因子となり得る属性別に層別クロス集計を行い、各層の条件付き割合を比較すること」の2つ！都合の悪い層を削除する恣意的操作はNG。',
                    reviewApp: { title: 'ねこ税務署・お小遣い帳の査察', url: `${GH_BASE}/joho1-ch6-stats-audit/` }
                },
                {
                    id: 'q4_4',
                    label: 'エ',
                    points: 2,
                    format: 'vocab6',
                    unit: '第6章：標準化（Zスコア）と偏差値の計算',
                    prompt: '表4-2・図4-2から計算される、おにぎりさんの「情報Ⅰ」と「英語」の標準化得点（Zスコア）および偏差値の組合せを次の語群から選べ。',
                    opts: [
                        '情報Ⅰ：Z = +1.50（偏差値 65.0） ／ 英語：Z = +1.00（偏差値 60.0）',
                        '情報Ⅰ：Z = +1.00（偏差値 60.0） ／ 英語：Z = +1.50（偏差値 65.0）',
                        '情報Ⅰ：Z = +1.20（偏差値 62.0） ／ 英語：Z = +1.20（偏差値 62.0）',
                        '情報Ⅰ：Z = +1.50（偏差値 51.5） ／ 英語：Z = +1.00（偏差値 51.0）',
                        '情報Ⅰ：Z = +0.67（偏差値 56.7） ／ 英語：Z = +1.00（偏差値 60.0）',
                        '情報Ⅰ：Z = +1.50（偏差値 62.0） ／ 英語：Z = +1.00（偏差値 62.0）'
                    ],
                    ans: 0,
                    explain: '情報Ⅰ：Z = (78−66) ÷ 8 = +1.50 → 偏差値 = 50 + 10×1.50 = 65.0！英語：Z = (82−70) ÷ 12 = +1.00 → 偏差値 = 50 + 10×1.00 = 60.0！素点とは逆転して情報Ⅰの方が高評価となる！',
                    reviewApp: { title: 'データクリーニング工場', url: `${GH_BASE}/joho1-ch6-data-cleaning/` }
                },
                {
                    id: 'q4_5',
                    label: 'オ',
                    points: 2,
                    unit: '第6章：標準偏差の違いと相対位置の解釈',
                    prompt: '表4-2で2科目とも平均点との差が同じ「+12点」であり、素点では英語の方が高いにもかかわらず、偏差値では情報Ⅰの方が高くなる理由を選べ。',
                    opts: [
                        '情報Ⅰは標準偏差が小さく周囲の点数が平均付近に密集しているため、+12点上回る希少価値が高いから。',
                        '情報Ⅰは学年平均点が66点と低いため、平均点が低い科目ほど常に無条件で偏差値が加算されるから。',
                        '英語の標準偏差が12点と大きい場合、平均点より高い生徒の偏差値は必ず50未満に反転するから。',
                        '偏差値は元の得点が80点を超えると上限で切り捨てられる仕様になっているから。'
                    ],
                    ans: 0,
                    explain: '標準偏差が小さい（8点）集団で平均から+12点抜け出すことは標準偏差1.5個分の上位に位置する大健闘！一方、散らばりが大きい（12点）英語での+12点は標準偏差1.0個分にとどまる。',
                    reviewApp: { title: 'データクリーニング工場', url: `${GH_BASE}/joho1-ch6-data-cleaning/` }
                },
                {
                    id: 'q4_6',
                    label: 'カ',
                    points: 2,
                    format: 'vocab6',
                    unit: '第6章：標準化後の統計量と正規分布の目安',
                    prompt: '任意の量的データを標準化（Zスコア変換）した後のデータ群が常に持つ「平均値と標準偏差」、および正規分布における「平均 ± 2σ（偏差値30〜70）」の範囲に収まるデータ割合の目安を次の語群から選べ。',
                    opts: [
                        '平均 0・標準偏差 1 ／ 約 95% が収まる',
                        '平均 50・標準偏差 10 ／ 約 50% が収まる',
                        '平均 0・標準偏差 1 ／ 約 68% が収まる',
                        '平均 1・標準偏差 0 ／ 約 99.7% が収まる',
                        '平均 0・標準偏差 1 ／ 約 99.7% が収まる',
                        '平均 50・標準偏差 10 ／ 約 95% が収まる'
                    ],
                    ans: 0,
                    explain: 'Zスコアへ標準化すると常に「平均 0・標準偏差 1」になる（偏差値はさらに 50+10Z で平均50・標準偏差10へ変換したもの）。正規分布では ±1σ に約68%、±2σ に約95%、±3σ に約99.7% が収まる！',
                    reviewApp: { title: 'データ分析刑事・一匹狼の事件簿', url: `${GH_BASE}/joho1-ch6-data-detective/` }
                },
                {
                    id: 'q4_7',
                    label: 'キ',
                    points: 2,
                    unit: '第6章：単回帰の相関係数 r と決定係数 R²',
                    prompt: '表4-3の単回帰モデル（相関係数 r = 0.60）における決定係数（寄与率）R² の値と、その数値が意味する解釈の組合せを選べ。',
                    opts: [
                        'R² = 0.36 ／ 売上の変動のうち約 36% を気温だけで説明できることを示す',
                        'R² = 0.60 ／ 気温が1℃上がるごとに売上が必ず 60% ずつ増加することを示す',
                        'R² = 0.77 ／ 売上のデータのうち 77% が外れ値として除外されたことを示す',
                        'R² = 0.12 ／ 気温と売上には負の相関関係が存在することを示す'
                    ],
                    ans: 0,
                    explain: '単回帰分析における決定係数（寄与率）R² は相関係数 r の2乗（0.60² = 0.36）に等しい！目的変数（売上）のばらつきのうち約36%を説明変数（気温）で説明できることを表す指標である。',
                    reviewApp: { title: 'データ分析刑事・一匹狼の事件簿', url: `${GH_BASE}/joho1-ch6-data-detective/` }
                },
                {
                    id: 'q4_8',
                    label: 'ク',
                    points: 3,
                    unit: '第6章：重回帰式の予測計算と偏回帰係数の意味',
                    prompt: '重回帰式 y = 1.5 x₁ + 4.0 x₂ + 10 について、最高気温 x₁ = 24℃・SNS投稿 x₂ = 5回 のときの予測売上 y と、係数 4.0 の意味の組合せを選べ。',
                    opts: [
                        '予測売上 66 千円 ／ 気温を一定にしたままSNS投稿を1回増やすと売上が平均 4.0 千円増える',
                        '予測売上 56 千円 ／ 気温を無視してSNS投稿を4回増やすと売上が常に 10 千円増える',
                        '予測売上 66 千円 ／ 気温が1℃上がるごとにSNS投稿回数が自動的に 4.0 回増える',
                        '予測売上 76 千円 ／ 売上が1千円増えるごとに気温が 4.0℃ 上昇する因果関係がある'
                    ],
                    ans: 0,
                    explain: 'y = 1.5×24 + 4.0×5 + 10 = 36 + 20 + 10 = 66（千円）！重回帰式の偏回帰係数 4.0 は「他の説明変数（気温 x₁）の条件を一定に保ったまま、x₂ を1単位増やしたときの y の平均変化量」を意味する！',
                    reviewApp: { title: 'データ分析刑事・一匹狼の事件簿', url: `${GH_BASE}/joho1-ch6-data-detective/` }
                },
                {
                    id: 'q4_9',
                    label: 'ケ',
                    points: 2,
                    format: 'ab',
                    noShuffle: true,
                    unit: '第6章：重回帰の精度向上と過学習・多重共線性リスク',
                    prompt: '重回帰分析において説明変数を追加する際の評価・注意点に関する次の記述 a・b の正誤の組合せを選べ。',
                    statements: {
                        a: '説明変数の個数を増やせば増やすほど、未知の未来データに対する予測精度は例外なく向上し、変数が十分多ければ予測誤差は完全に 0 になる。',
                        b: '互いに強く相関する説明変数同士を同時にモデルへ組み込むと、個々の偏回帰係数の推定値が不安定になる「多重共線性」という問題が生じ得る。'
                    },
                    opts: [
                        'a：正 ／ b：正',
                        'a：正 ／ b：誤',
                        'a：誤 ／ b：正',
                        'a：誤 ／ b：誤'
                    ],
                    ans: 2,
                    explain: 'a は誤（無闇に説明変数を増やすと過去データだけに過剰適合する「過学習」が起き、かえって未知データへの予測精度が悪化する！）。b は正（相関が非常に高い変数同士を両方入れると多重共線性で係数推定が不安定になる）。',
                    reviewApp: { title: 'データ分析刑事・一匹狼の事件簿', url: `${GH_BASE}/joho1-ch6-data-detective/` }
                },
                {
                    id: 'q4_10',
                    label: 'コ',
                    points: 2,
                    unit: '第6章：データの4つの尺度水準の分類',
                    prompt: '表4-3にある4つの変数（クラス番号・満足度ランク・最高気温℃・日別売上千円）の尺度水準の組合せとして正しいものを選べ。',
                    opts: [
                        'クラス番号=名義尺度 ／ 満足度=順序尺度 ／ 最高気温℃=間隔尺度 ／ 日別売上=比例尺度',
                        'クラス番号=順序尺度 ／ 満足度=名義尺度 ／ 最高気温℃=比例尺度 ／ 日別売上=間隔尺度',
                        'クラス番号=名義尺度 ／ 満足度=間隔尺度 ／ 最高気温℃=順序尺度 ／ 日別売上=比例尺度',
                        'クラス番号=比例尺度 ／ 満足度=順序尺度 ／ 最高気温℃=間隔尺度 ／ 日別売上=名義尺度'
                    ],
                    ans: 0,
                    explain: '分類ラベルのみの「クラス番号」＝名義尺度、大小順序のみの「5段階満足度」＝順序尺度、差に意味はあるが0が無ではない「摂氏℃」＝間隔尺度、絶対零度があり倍率計算もできる「売上金額」＝比例尺度！',
                    reviewApp: { title: 'ねこ税務署・お小遣い帳の査察', url: `${GH_BASE}/joho1-ch6-stats-audit/` }
                },
                {
                    id: 'q4_11',
                    label: 'サ',
                    points: 3,
                    unit: '第6章：間隔尺度と比例尺度の計算可否（0の意味）',
                    prompt: 'おにぎりさんの「摂氏20℃は10℃の2倍暖かい」という主張が統計学的に誤りである数理的理由と、その主張（倍率の比較）が許容される尺度の組合せを選べ。',
                    opts: [
                        '摂氏温度の 0℃ は熱が完全に無い状態（絶対零度）ではなく便宜上の基準点に過ぎないため ／ 倍率比較できるのは比例尺度のみ',
                        '摂氏温度は質的データであり数値同士の引き算（温度差）すら一切定義できないため ／ 倍率比較できるのは順序尺度のみ',
                        '摂氏温度は負の値をとることができず常に最小値が0に固定されているため ／ 倍率比較できるのは名義尺度のみ',
                        '摂氏温度は小数点を含む連続量であり整数で割り切れない場合があるため ／ 倍率比較できるのは間隔尺度のみ'
                    ],
                    ans: 0,
                    explain: '間隔尺度（摂氏℃・西暦年・偏差値など）は「差（20℃−10℃=10℃差）」には意味があるが、0が「無（絶対零度）」を意味しないため「2倍」という比の計算は成立しない！倍率比較ができるのは絶対零度を持つ比例尺度（売上・長さ・絶対温度Kなど）だけだ！',
                    reviewApp: { title: 'ねこ税務署・お小遣い帳の査察', url: `${GH_BASE}/joho1-ch6-stats-audit/` }
                }
            ]
        }
    ]
};
