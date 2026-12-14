window.FIGURE_QUIZ_DATA = [
  // =========================================================
  // 1. 心電図（10問）
  // =========================================================
  {
    id: "q61_am03", cat: "ecg", catLabel: "心電図", year: "第61回 午前 3",
    difficulty: 2, multiSelect: false, image: "images/q61_am03.png",
    question: "54歳の男性。事務職。仕事中に胸痛と冷汗が出現し20分以上持続した。救急外来を受診し入院となった。入院時の心電図を示す。考えられる疾患はどれか。",
    choices: ["1. 心房細動", "2. 急性心筋梗塞", "3. 心室性期外収縮", "4. 発作性上室頻拍", "5. 完全房室ブロック"],
    answers: [1],
    explanation: "20分以上持続する胸痛・冷汗に加え、心電図（V2誘導など）でST上昇と異常Q波を認めるため急性心筋梗塞です。心筋梗塞は「陰性T波→ST上昇→異常Q波」の順に変化します。"
  },
  {
    id: "q60_pm09", cat: "ecg", catLabel: "心電図", year: "第60回 午後 9",
    difficulty: 2, multiSelect: false, image: "images/q60_pm09.png",
    question: "心電図の所見で正しいのはどれか。",
    choices: ["1. 心室細動", "2. 心室頻拍", "3. 心房細動", "4. 心室性期外収縮", "5. 完全房室ブロック"],
    answers: [2],
    explanation: "P波が消失して基線に細かいf波（細動波）がみられ、RR間隔が不規則で、正常なQRS波が認められるため心房細動（AF）です。"
  },
  {
    id: "q58_pm03", cat: "ecg", catLabel: "心電図", year: "第58回 午後 3",
    difficulty: 2, multiSelect: false, image: "images/q58_pm03.png",
    question: "80歳の男性。入院リハビリテーション中に胸部不快感を訴えたため心電図を施行した。入院時の心電図(A)と発作時の心電図(B)を示す。考えられるのはどれか。",
    choices: ["1. 著変なし", "2. 徐脈", "3. 狭心症", "4. 心房細動", "5. 左室肥大"],
    answers: [2],
    explanation: "発作時の心電図(B)ではⅡ誘導などに明らかなST低下が認められます。労作や胸部不快感に伴う一過性のST低下は狭心症（心筋虚血）の典型的所見です。"
  },
  {
    id: "q56_am05", cat: "ecg", catLabel: "心電図", year: "第56回 午前 5",
    difficulty: 2, multiSelect: false, image: "images/q56_am05.png",
    question: "75歳の男性。糖尿病でインスリン療法中。胸部不快感で受診した。半年前と今回の心電図を示す。今回発症したと考えられる病態はどれか。",
    choices: ["1. 狭心症", "2. 心筋梗塞", "3. 心房細動", "4. 房室ブロック", "5. 心室性期外収縮"],
    answers: [1],
    explanation: "半年前の心電図と比較してST上昇や異常Q波の出現がみられるため心筋梗塞です。糖尿病患者は自律神経障害により胸痛が目立たない（無痛性心筋梗塞）ことがあります。"
  },
  {
    id: "q50_am23", cat: "ecg", catLabel: "心電図", year: "第50回 午前 23",
    difficulty: 1, multiSelect: false, image: "images/q50_am23.png",
    question: "心電図を示す。この患者に最も生じやすいのはどれか。",
    choices: ["1. 脳出血", "2. 脳血栓", "3. 脳塞栓", "4. ラクナ梗塞", "5. くも膜下出血"],
    answers: [2],
    explanation: "心電図はP波消失・f波出現・RR間隔不整を示す「心房細動」です。心房内の血液うっ滞により左心耳などに血栓が形成され、脳動脈へ飛ぶ「心原性脳塞栓症」を最も起こしやすいです。"
  },
  {
    id: "q49_am06", cat: "ecg", catLabel: "心電図", year: "第49回 午前 6",
    difficulty: 2, multiSelect: true, image: "images/q49_am06.png",
    question: "70歳の男性。急性心筋梗塞を発症した。心電図を示す。所見として考えられるのはどれか。2つ選べ。",
    choices: ["1. PQ延長", "2. ST上昇", "3. 冠性T波", "4. 異常Q波", "5. 心室期外収縮"],
    answers: [1, 3],
    explanation: "急性心筋梗塞では心筋傷害を示す「ST上昇」と、心筋壊死を示す深い「異常Q波」が特徴的です。"
  },
  {
    id: "q46_am04", cat: "ecg", catLabel: "心電図", year: "第46回 午前 4",
    difficulty: 2, multiSelect: false, image: "images/q46_am04.png",
    question: "動悸を訴えた患者の心電図を示す。考えられるのはどれか。",
    choices: ["1. 心房細動", "2. 心房粗動", "3. 心室細動", "4. 心室粗動", "5. 心室頻拍"],
    answers: [0],
    explanation: "P波がなく細かなf波と不規則なRR間隔が認められる心房細動の波形です。"
  },
  {
    id: "q46_pm93", cat: "ecg", catLabel: "心電図", year: "第46回 午後 93",
    difficulty: 2, multiSelect: false, image: "images/q46_pm93.png",
    question: "同一患者の異なる時刻における心電図モニターを示す。認められるのはどれか。",
    choices: ["1. 洞頻脈", "2. 心房粗動", "3. 心室性頻拍", "4. 洞房ブロック", "5. 完全左脚ブロック"],
    answers: [3],
    explanation: "先行するT波の後にP波が出現しない長い休止期が認められます。P波そのものが脱落しているため洞房結節から心房への伝導が途絶える「洞房ブロック」です。"
  },
  {
    id: "q44_pm70", cat: "ecg", catLabel: "心電図", year: "第44回 午後 70",
    difficulty: 2, multiSelect: false, image: "images/q44_pm70.png",
    question: "心電図（①～⑤）を示す。正しいのはどれか。",
    choices: ["1. ①正常洞調律", "2. ②洞性徐脈", "3. ③発作性上室性頻拍", "4. ④心室性期外収縮", "5. ⑤心房細動"],
    answers: [1],
    explanation: "②はP波・QRS波・T波の順序と形は正常で、心拍数が60拍/分未満（RR間隔が広い）となっている洞性徐脈です（①心房細動、③心室性期外収縮、④心房性期外収縮、⑤心室細動）。"
  },
  {
    id: "q43_pm69", cat: "ecg", catLabel: "心電図", year: "第43回 午後 69",
    difficulty: 2, multiSelect: true, image: "images/q43_pm69.png",
    question: "心電図を示す。心電図について正しいのはどれか。2つ選べ。",
    choices: ["1. ①心室性期外収縮", "2. ②洞不全症候群", "3. ③正常洞調律", "4. ④心房性期外収縮", "5. ⑤完全房室ブロック"],
    answers: [2, 4],
    explanation: "③は規則正しいP-QRS-T波の正常洞調律、⑤はP波とQRS波がそれぞれ独立して不規則に出現する完全房室ブロックです（①心房性期外収縮、②心室性期外収縮、④心室細動）。"
  },

  // =========================================================
  // 2. 頭部CT・頭部MRI（12問）
  // =========================================================
  {
    id: "q61_am02", cat: "brain", catLabel: "頭部CT", year: "第61回 午前 2",
    difficulty: 2, multiSelect: false, image: "images/q61_am02.png",
    question: "72歳の女性。右利き。突然発症した頭痛で救急搬送された。搬入時頭部CT画像を示す。この患者の症状で最も見られるのはどれか。",
    choices: ["1. 失算", "2. 運動失語", "3. 着衣失行", "4. 身体部位失認", "5. 左半側視空間失認"],
    answers: [0],
    explanation: "CTで左大脳半球の頭頂葉（角回付近）に高吸収域（脳出血）を認めます。優位半球（左）頭頂葉・角回の損傷ではGerstmann症候群（失算・失書・左右失認・手指失認）がみられます。"
  },
  {
    id: "q60_am09", cat: "brain", catLabel: "頭部CT", year: "第60回 午前 9",
    difficulty: 2, multiSelect: false, image: "images/q60_am09.png",
    question: "68歳の女性。2か月前に頭部打撲歴あり。10日前から歩行障害が出現し徐々に悪化した。穿頭血腫ドレナージ術後、症状は改善した。次に示す頭部CT画像のうち、この患者の術前の頭部CT画像はどれか。",
    choices: ["1. ①", "2. ②", "3. ③", "4. ④", "5. ⑤"],
    answers: [3],
    explanation: "頭部打撲から1〜2か月後に歩行障害や認知症症状が進行する慢性硬膜下血腫は、CTで頭蓋骨内板に沿って三日月状の血腫を呈する④が正解です（①水頭症、②脳梗塞、③脳出血、⑤くも膜下出血）。"
  },
  {
    id: "q59_pm08", cat: "brain", catLabel: "心電図＋MRI", year: "第59回 午後 8",
    difficulty: 3, multiSelect: false, image: "images/q59_pm08.png",
    question: "80歳の男性。糖尿病で治療中。意識混濁と呂律緩慢のため救急車で搬入された。初診時の心電図(A)と頭部MRI拡散強調像(B)を示す。この疾患の再発予防に使用される最も適した薬剤はどれか。",
    choices: ["1. 硝酸薬", "2. β遮断薬", "3. 抗凝固薬", "4. ステロイド薬", "5. 抗てんかん薬"],
    answers: [2],
    explanation: "心電図(A)で心房細動、頭部MRI拡散強調像(B)で急性期脳梗塞（高信号）がみられるため心原性脳塞栓症です。心原性脳塞栓症の再発予防には「抗凝固薬」が用いられます。"
  },
  {
    id: "q58_am05", cat: "brain", catLabel: "頭部MRI", year: "第58回 午前 5",
    difficulty: 2, multiSelect: false, image: "images/q58_am05.png",
    question: "42歳の女性。最近、手の震え、歩行時のふらつきがひどくなり、神経内科を受診した。精査の結果、脊髄小脳変性症と診断された。頭部MRIの画像で正しいのはどれか。",
    choices: ["1. ①", "2. ②", "3. ③", "4. ④", "5. ⑤"],
    answers: [3],
    explanation: "脊髄小脳変性症の頭部MRIでは、小脳や脳幹の著明な萎縮（小脳溝の拡大など）を認める④が正解です（①正常、②小脳梗塞、③小脳腫瘍、⑤小脳出血）。"
  },
  {
    id: "q56_pm90", cat: "brain", catLabel: "頭部CT", year: "第56回 午後 90",
    difficulty: 1, multiSelect: false, image: "images/q56_pm90.png",
    question: "頭部CTを示す。出血部位はどれか。",
    choices: ["1. 後頭葉皮質下", "2. 頭頂葉皮質下", "3. 尾状核", "4. 被殻", "5. 視床"],
    answers: [4],
    explanation: "第3脳室に隣接する内側の深部灰白質に高吸収域（白く映る出血巣）が認められるため「視床出血」です。被殻出血はその外側に位置します。"
  },
  {
    id: "q52_am26", cat: "brain", catLabel: "頭部CT", year: "第52回 午前 26",
    difficulty: 2, multiSelect: false, image: "images/q52_am26.png",
    question: "右利きの患者の頭部CTを示す。最も考えられる症状はどれか。",
    choices: ["1. 左半側空間無視", "2. 視覚失認", "3. 着衣失行", "4. 左右失認", "5. 片麻痺"],
    answers: [3],
    explanation: "CTで左大脳半球の頭頂-後頭葉移行部に病巣が認められます。優位半球（左）頭頂葉の病変ではGerstmann症候群の1つである「左右失認」が出現します。"
  },
  {
    id: "q52_am77", cat: "brain", catLabel: "頭部MRI", year: "第52回 午前 77",
    difficulty: 2, multiSelect: false, image: "images/q52_am77.png",
    question: "頭部MRIのT1強調冠状断像を示す。矢印の部位はどれか。",
    choices: ["1. 前頭弁蓋", "2. 帯状回", "3. 尾状核", "4. 海馬", "5. 島"],
    answers: [3],
    explanation: "側頭葉内側の側脳室下角に接して位置する記憶の中枢「海馬」を示しています。Alzheimer型認知症では早期から海馬の萎縮がみられます。"
  },
  {
    id: "q50_pm77", cat: "brain", catLabel: "頭部CT", year: "第50回 午後 77",
    difficulty: 1, multiSelect: false, image: "images/q50_pm77.png",
    question: "頭部CTを示す。出血部位はどれか。",
    choices: ["1. 頭頂葉皮質下", "2. 放線冠", "3. 被殼", "4. 視床", "5. 橋"],
    answers: [2],
    explanation: "大脳基底核の外側（レンズ核部）に高吸収域（白く映る出血巣）を認めるため「被殻出血」です。対側の片麻痺や共同偏視（病巣側を向く）を生じます。"
  },
  {
    id: "q49_am03", cat: "brain", catLabel: "頭部MRI", year: "第49回 午前 3",
    difficulty: 2, multiSelect: false, image: "images/q49_am03.png",
    question: "82歳の男性。右利き。突然の意識消失のため救急搬入された。入院後意識は回復した。発症後2時間のMRI拡散強調像を示す。今後この患者に生じる可能性の高い症状はどれか。",
    choices: ["1. 観念失行", "2. 左右失認", "3. 運動性失語", "4. 観念運動失行", "5. 左半側空間無視"],
    answers: [2],
    explanation: "MRI拡散強調像で左前頭葉（下前頭回のBroca領域付近）に高信号域（急性期脳梗塞）を認めるため、発話は非流暢だが理解は比較的保たれる「運動性失語」が生じます。"
  },
  {
    id: "q49_am89", cat: "brain", catLabel: "頭部CT", year: "第49回 午前 89",
    difficulty: 1, multiSelect: false, image: "images/q49_am89.png",
    question: "頭部CTを示す。最も考えられるのはどれか。",
    choices: ["1. 脳梗塞", "2. くも膜下出血", "3. 脳内出血", "4. 慢性硬膜下血腫", "5. 硬膜外血腫"],
    answers: [4],
    explanation: "頭蓋骨内板と硬膜の間に血液が貯留するため、脳実質側へ凸に膨らむ「両凸レンズ型」の高吸収域を呈する「硬膜外血腫」です（硬膜下血腫は三日月型）。"
  },
  {
    id: "q47_pm77", cat: "brain", catLabel: "頭部CT", year: "第47回 午後 77",
    difficulty: 2, multiSelect: false, image: "images/q47_pm77.png",
    question: "頭部CTを示す。所見として考えられるのはどれか。",
    choices: ["1. 脳梗塞", "2. 被殻出血", "3. 尾状核出血", "4. くも膜下出血", "5. 頭頂葉皮質下出血"],
    answers: [1],
    explanation: "CTで高吸収域（白く映る所見）は出血を示し、基底核レベルの外側に位置しているため「被殻出血」です。"
  },
  {
    id: "q46_pm04", cat: "brain", catLabel: "頭部MRI", year: "第46回 午後 4",
    difficulty: 2, multiSelect: false, image: "images/q46_pm04.png",
    question: "多発性硬化症患者の頭部MRIを示す。矢印で示す病変部位と症状との組合せで正しいのはどれか。",
    choices: ["1. ①―左運動失調", "2. ②―Lhermitte徴候", "3. ③―右聴覚障害", "4. ④―左同名半盲", "5. ⑤―右片麻痺"],
    answers: [0],
    explanation: "①は左小脳半球の脱髄病変（T2強調像で高信号）を示しており、小脳障害は病巣と同側に出現するため「左運動失調」を生じます。"
  },

  // =========================================================
  // 3. 胸部X線・CT・脊椎MRI・骨関節・その他（11問）
  // =========================================================
  {
    id: "q60_am02", cat: "other", catLabel: "頸椎MRI", year: "第60回 午前 2",
    difficulty: 2, multiSelect: false, image: "images/q60_am02.png",
    question: "56歳の男性。昨日、自宅で転倒して突然に麻痺を呈した。頸髄損傷と診断され、主な損傷部位以下の機能はASIA機能障害尺度〈AIS〉でBである。頸椎MRIを示す。正しいのはどれか。",
    choices: [
      "1. 横隔膜の麻痺がある。",
      "2. 肩をすくめることができる。",
      "3. 頸部の感覚機能障害を認める。",
      "4. スプーンを握り食事ができる。",
      "5. 棚の上の物をとることができる。"
    ],
    answers: [1],
    explanation: "頸椎MRIから損傷高位（C5付近の圧迫）を読み取ります。C2〜4支配の僧帽筋上部線維（肩すくめ）やC4支配の横隔膜は残存しているため2が正解です。"
  },
  {
    {
    id: "q44_am15", cat: "other", catLabel: "手の図版", year: "第44回 午前 15",
    difficulty: 2, multiSelect: true, image: "images/q44_am15.png",
    question: "52歳の女性。関節リウマチ。SteinbrockerのステージⅢ、クラスⅡである。図のような手の変形がみられる。手指の変形の種類はどれか。2つ選べ。",
    choices: ["1. 槌指", "2. Z変形", "3. 尺側偏位", "4. スワンネック変形", "5. ボタンホール変形"],
    answers: [1, 2],
    explanation: "図では母指のIP関節過伸展・MP関節屈曲による「Z変形」と、第2〜5指のMP関節が尺側へ傾く「尺側偏位」が認められます。スワンネック変形やボタンホール変形も関節リウマチに特徴的な変形ですが、この図の所見ではありません。"
  },
  },
  {
    id: "q53_pm76", cat: "other", catLabel: "胸部X線", year: "第53回 午後 76",
    difficulty: 2, multiSelect: false, image: "images/q53_pm76.png",
    question: "訓練開始時に熱感があり、体温は38.5℃であった。胸部を聴診したところ右下肺野に水泡音が聞かれた。この患者の胸部エックス線写真を示す。最も考えられるのはどれか。",
    choices: ["1. 喘息", "2. 大葉性肺炎", "3. 特発性肺線維症", "4. 慢性閉塞性肺疾患", "5. びまん性汎細気管支炎"],
    answers: [1],
    explanation: "高熱（38.5℃）、右下肺野の水泡音、胸部X線で一肺葉全体に広がる均等で濃厚な浸潤影（気管支透亮像を伴う）を認めるため細菌性の大葉性肺炎です。"
  },
  {
    id: "q51_pm95", cat: "other", catLabel: "胸部CT", year: "第51回 午後 95",
    difficulty: 2, multiSelect: false, image: "images/q51_pm95.png",
    question: "胸部CTを示す。矢印の所見はどれか。",
    choices: ["1. 肺炎", "2. 胸水", "3. 肺癌", "4. 肺塞栓", "5. 心嚢液貯留"],
    answers: [1],
    explanation: "胸部CTで背側・胸郭辺縁部に三日月状の低吸収域（液体貯留）が認められるため「胸水」です。"
  },
  {
    id: "q50_pm07", cat: "other", catLabel: "胸部X線", year: "第50回 午後 7",
    difficulty: 2, multiSelect: false, image: "images/q50_pm07.png",
    question: "74歳の女性。慢性閉塞性肺疾患。スパイログラムで1秒率は60%であった。胸部エックス線写真を示す。この患者の1回換気量は500mL、予備吸気量は1,700mL、予備呼気量は800mLであった。1秒量はどれか。",
    choices: ["1. 900mL", "2. 1,500mL", "3. 1,800mL", "4. 2,100mL", "5. 2,400mL"],
    answers: [2],
    explanation: "肺活量（VC）＝1回換気量(500)＋予備吸気量(1,700)＋予備呼気量(800)＝3,000mL。1秒率が60%なので、1秒量＝3,000mL×0.60＝1,800mLとなります（胸部X線では肺過膨張・横隔膜低位を認めます）。"
  },
  {
    id: "q49_am08", cat: "other", catLabel: "手の写真", year: "第49回 午前 8",
    difficulty: 2, multiSelect: false, image: "images/q49_am08.png",
    question: "48歳の女性。上肢の麻痺を訴え受診した。患者が、手関節と手指を、軽度屈曲位にした状態から伸展しようとしたときの手の写真を示す。この病態の原因はどれか。",
    choices: ["1. 橈骨神経上位麻痺", "2. Guyon管症候群", "3. 前骨間神経麻痺", "4. 後骨間神経麻痺", "5. 肘部管症候群"],
    answers: [3],
    explanation: "写真では手関節の背屈は可能（長橈側手根伸筋は残存）ですが、手指MP関節の伸展ができない「下垂指」を呈しているため、橈骨神経深枝である「後骨間神経麻痺」です。"
  },
  {
    id: "q48_am85", cat: "other", catLabel: "腰部MRI", year: "第48回 午前 85",
    difficulty: 2, multiSelect: false, image: "images/q48_am85.png",
    question: "腰部MRIを図に示す。この画像で認められるのはどれか。",
    choices: ["1. 骨粗鬆症", "2. 腰椎圧迫骨折", "3. 腰椎すべり症", "4. 後縦靱帯骨化症", "5. 椎間板ヘルニア"],
    answers: [4],
    explanation: "腰部MRIのT2強調矢状断像で、下位腰椎（L4/5・L5/S1付近）の椎間板が変性して黒く（低信号に）なり、後方へ突出して脊柱管・馬尾を圧迫する「椎間板ヘルニア」を認めます。"
  },
  {
    id: "q47_am08", cat: "other", catLabel: "手の写真", year: "第47回 午前 8",
    difficulty: 2, multiSelect: false, image: "images/q47_am08.png",
    question: "78歳の女性。関節リウマチ。SteinbrockerのステージⅣ、クラス3。右手の写真を示す。中指は写真のような変形をきたしている。数年前、PIP関節の腫れと痛みがあったという。この変形の発生機序はどれか。",
    choices: ["1. 掌側板の緩み", "2. 手内筋の緊張亢進", "3. 側索の背側転移", "4. 中央索の断裂", "5. 終止腱の断裂"],
    answers: [3],
    explanation: "PIP関節屈曲・DIP関節過伸展を呈する「ボタン穴変形」です。PIP関節の滑膜炎により指背腱膜の「中央索が断裂」し、側索が掌側へ偏位することで生じます。"
  },
  {
    id: "q46_am77", cat: "other", catLabel: "病理標本", year: "第46回 午前 77",
    difficulty: 1, multiSelect: false, image: "images/q46_am77.png",
    question: "骨格筋の病理組織標本を示す。矢印で示すのはどれか。",
    choices: ["1. 核", "2. 赤血球", "3. リンパ球", "4. 末梢神経", "5. 毛細血管"],
    answers: [0],
    explanation: "骨格筋線維は多核細胞であり、筋鞘（細胞膜）のすぐ内側の辺縁部に多数の「核」が位置しています（心筋は細胞中央に1〜2個の核）。"
  },
  {
    id: "q44_pm64", cat: "other", catLabel: "前腕X線", year: "第44回 午後 64",
    difficulty: 1, multiSelect: false, image: "images/q44_pm64.png",
    question: "エックス線写真を示す。この病態の原因で最も多いのはどれか。",
    choices: ["1. 外傷", "2. 腫瘍", "3. 糖尿病", "4. 閉塞性血栓血管炎（Buerger病）", "5. 閉塞性動脈硬化症"],
    answers: [0],
    explanation: "エックス線写真は前腕の切断断端を示しています。下肢切断は血管原性（糖尿病・ASO等）が多いのに対し、上肢切断の原因で最も多いのは労働災害・交通事故などの「外傷」です。"
  },
  {
    id: "q44_pm80", cat: "other", catLabel: "頸椎CT", year: "第44回 午後 80",
    difficulty: 2, multiSelect: true, image: "images/q44_pm80.png",
    question: "CTを示す。この症例でみられるのはどれか。2つ選べ。",
    choices: ["1. 筋線維束攣縮", "2. 上腕三頭筋反射の低下", "3. Hoffmann反射陽性", "4. Babinski反射陽性", "5. 舌の萎縮"],
    answers: [2, 3],
    explanation: "CTでC2〜4椎体後面に骨化巣（頸椎後縦靱帯骨化症：OPLL）による脊髄圧迫を認めます。圧迫部位より下位の上位運動ニューロン障害（錐体路徴候）としてHoffmann反射・Babinski反射が陽性となります。"
  }
];
