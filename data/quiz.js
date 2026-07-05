const GRI_QUIZ = [
  // =====================================================================
  // GRI 1: 基礎（ベース） (~30 questions)
  // =====================================================================
  {
    id: "q1",
    standard: "gri-1",
    topic: "報告原則",
    type: "multiple-choice",
    question: "GRI 1で定められている報告原則は何か？",
    options: [
      "正確性、均衡性、明確性、比較可能性、網羅性、サステナビリティ文脈、適時性、検証可能性",
      "正確性、透明性、誠実性、比較可能性、網羅性、サステナビリティ文脈、適時性、検証可能性",
      "正確性、均衡性、明確性、比較可能性、独立性、サステナビリティ文脈、適時性、検証可能性",
      "正確性、均衡性、明確性、比較可能性、網羅性、重要性、適時性、検証可能性"
    ],
    correctAnswer: 0,
    explanation: "GRI 1では8つの報告原則を定めている：正確性、均衡性、明確性、比較可能性、網羅性、サステナビリティ文脈、適時性、検証可能性。",
    difficulty: "medium"
  },
  {
    id: "q2",
    standard: "gri-1",
    topic: "報告原則",
    type: "multiple-choice",
    question: "「報告対象期間の前後で情報を比較できるようにする」ことを求める報告原則はどれか？",
    options: [
      "正確性（Accuracy）",
      "比較可能性（Comparability）",
      "網羅性（Completeness）",
      "均衡性（Balance）"
    ],
    correctAnswer: 1,
    explanation: "比較可能性の原則は、組織が経時的に情報を比較できるようにすることを求めており、また他組織との比較も可能にすることを目的としている。",
    difficulty: "easy"
  },
  {
    id: "q3",
    standard: "gri-1",
    topic: "報告原則",
    type: "multiple-choice",
    question: "「情報が事実に基づいており、正確かつ詳細であること」を求める報告原則はどれか？",
    options: [
      "明確性（Clarity）",
      "検証可能性（Verifiability）",
      "正確性（Accuracy）",
      "均衡性（Balance）"
    ],
    correctAnswer: 2,
    explanation: "正確性の原則は、情報が事実に基づき、正確かつ十分な詳細さを持つことを要求する。",
    difficulty: "easy"
  },
  {
    id: "q4",
    standard: "gri-1",
    topic: "報告原則",
    type: "multiple-choice",
    question: "「情報を、理解しやすくアクセスしやすい形で提供すること」を求める報告原則はどれか？",
    options: [
      "明確性（Clarity）",
      "網羅性（Completeness）",
      "適時性（Timeliness）",
      "均衡性（Balance）"
    ],
    correctAnswer: 0,
    explanation: "明確性の原則は、情報が理解しやすく、かつ入手しやすい形で提供されることを求めている。",
    difficulty: "easy"
  },
  {
    id: "q5",
    standard: "gri-1",
    topic: "報告原則",
    type: "multiple-choice",
    question: "「報告書の内容が、組織のマイナス面とプラス面の両方を反映していること」を求める報告原則はどれか？",
    options: [
      "網羅性（Completeness）",
      "均衡性（Balance）",
      "検証可能性（Verifiability）",
      "サステナビリティ文脈（Sustainability Context）"
    ],
    correctAnswer: 1,
    explanation: "均衡性の原則は、報告書が否定的な側面と肯定的な側面の両方を公正に提示することを求めている。",
    difficulty: "easy"
  },
  {
    id: "q6",
    standard: "gri-1",
    topic: "報告原則",
    type: "multiple-choice",
    question: "「報告する情報が、持続可能な開発のためのより広範な条件に関連していること」を求める報告原則はどれか？",
    options: [
      "比較可能性（Comparability）",
      "網羅性（Completeness）",
      "サステナビリティ文脈（Sustainability Context）",
      "適時性（Timeliness）"
    ],
    correctAnswer: 2,
    explanation: "サステナビリティ文脈の原則は、組織の活動がより広範な持続可能性の条件にどのように関連するかを考慮して報告することを求める。",
    difficulty: "medium"
  },
  {
    id: "q7",
    standard: "gri-1",
    topic: "報告原則",
    type: "multiple-choice",
    question: "「情報が適切なタイミングで利用可能になること」を求める報告原則はどれか？",
    options: [
      "正確性（Accuracy）",
      "適時性（Timeliness）",
      "検証可能性（Verifiability）",
      "明確性（Clarity）"
    ],
    correctAnswer: 1,
    explanation: "適時性の原則は、情報利用者が十分な時間を持って情報に基づいた判断を下せるよう、定期的かつ適切なタイミングで情報を提供することを求める。",
    difficulty: "easy"
  },
  {
    id: "q8",
    standard: "gri-1",
    topic: "報告原則",
    type: "multiple-choice",
    question: "「情報が、報告の境界内のすべての重要な項目を網羅していること」を求める報告原則はどれか？",
    options: [
      "網羅性（Completeness）",
      "正確性（Accuracy）",
      "均衡性（Balance）",
      "明確性（Clarity）"
    ],
    correctAnswer: 0,
    explanation: "網羅性の原則は、報告の境界内において、情報利用者の評価や意思決定に必要なすべての重要な項目が十分に網羅されていることを求める。",
    difficulty: "easy"
  },
  {
    id: "q9",
    standard: "gri-1",
    topic: "報告原則",
    type: "multiple-choice",
    question: "「内部統制または外部保証によって品質が保証され得ること」を求める報告原則はどれか？",
    options: [
      "検証可能性（Verifiability）",
      "正確性（Accuracy）",
      "均衡性（Balance）",
      "明確性（Clarity）"
    ],
    correctAnswer: 0,
    explanation: "検証可能性の原則は、報告書に記載された情報が、内部統制や外部保証によってその品質が検証可能であることを求める。",
    difficulty: "medium"
  },
  {
    id: "q10",
    standard: "gri-1",
    topic: "インパクトの概念",
    type: "multiple-choice",
    question: "GRI 1における「インパクト」の定義として正しいものはどれか？",
    options: [
      "組織が環境に与えるマイナスの影響のみを指す",
      "組織が経済に与えるプラスの影響のみを指す",
      "組織が環境・社会・経済に与える影響で、プラスとマイナスの両方を含む",
      "組織の財務業績のみを指す"
    ],
    correctAnswer: 2,
    explanation: "GRIにおける「インパクト」は、組織が環境・社会・経済に与えるプラスとマイナスの両方の影響を指す。",
    difficulty: "easy"
  },
  {
    id: "q11",
    standard: "gri-1",
    topic: "マテリアリティ",
    type: "multiple-choice",
    question: "GRIにおける「マテリアルな項目」の定義として正しいものはどれか？",
    options: [
      "組織の財務的に重要な項目",
      "組織の最も収益性の高い事業分野",
      "組織の環境・社会・経済へのインパクトを反映し、かつステークホルダーの評価や意思決定に実質的に影響を与える項目",
      "法律で開示が義務付けられている項目のみ"
    ],
    correctAnswer: 2,
    explanation: "マテリアルな項目とは、組織の環境・社会・経済へのインパクトを反映し、かつステークホルダーの評価や意思決定に実質的に影響を与える項目と定義される。",
    difficulty: "medium"
  },
  {
    id: "q12",
    standard: "gri-1",
    topic: "マテリアリティ",
    type: "true-false",
    question: "GRIにおいて、マテリアリティはインパクトの重要性のみに基づいて判断される。",
    options: ["正しい", "正しくない"],
    correctAnswer: 1,
    explanation: "マテリアリティは、インパクトの重要性とステークホルダーへの影響の両方を考慮して判断される。",
    difficulty: "medium"
  },
  {
    id: "q13",
    standard: "gri-1",
    topic: "デューディリジェンス",
    type: "multiple-choice",
    question: "GRI 1で言及されている「デューディリジェンス」のプロセスに関する記述として正しいものはどれか？",
    options: [
      "組織が財務リスクのみを評価するプロセスである",
      "組織が実際のインパクトおよび潜在的なインパクトを特定・評価・防止・軽減・対処するための継続的なプロセスである",
      "年に一度のみ実施すればよいプロセスである",
      "外部監査人のみが実施するプロセスである"
    ],
    correctAnswer: 1,
    explanation: "デューディリジェンスは、組織が実際および潜在的なインパクトを特定し、防止・軽減・対処するための継続的なプロセスである。",
    difficulty: "hard"
  },
  {
    id: "q14",
    standard: "gri-1",
    topic: "9つの要求事項",
    type: "multiple-choice",
    question: "GRI 1が定める報告書の9つの要求事項のうち、「報告組織の事業活動と労働者の記載」に関する要求事項はGRI 2のどの開示事項群に対応するか？",
    options: [
      "開示事項2-1から2-8",
      "開示事項2-9から2-14",
      "開示事項2-15から2-21",
      "開示事項2-22から2-30"
    ],
    correctAnswer: 0,
    explanation: "「報告組織の事業活動と労働者の記載」は開示事項2-1から2-8に対応し、組織のプロフィールや活動、労働者に関する情報が含まれる。",
    difficulty: "hard"
  },
  {
    id: "q15",
    standard: "gri-1",
    topic: "9つの要求事項",
    type: "multiple-choice",
    question: "GRI 1が定める報告書の9つの要求事項に含まれないものはどれか？",
    options: [
      "ガバナンス",
      "ステークホルダー・エンゲージメント",
      "製品の価格設定方針",
      "マテリアルな項目の管理"
    ],
    correctAnswer: 2,
    explanation: "9つの要求事項は、1) 報告組織の事業活動と労働者、2) ガバナンス、3) 方針、4) ステークホルダー・エンゲージメント、5) デューディリジェンス、6) 是正措置メカニズム、7) マテリアルな項目、8) マテリアルな項目の管理、9) レビューと報告である。",
    difficulty: "hard"
  },
  {
    id: "q16",
    standard: "gri-1",
    topic: "発効日",
    type: "multiple-choice",
    question: "GRI 1（2021年版）の発効日はいつか？",
    options: [
      "2021年1月1日",
      "2023年1月1日",
      "2022年1月1日",
      "2024年1月1日"
    ],
    correctAnswer: 1,
    explanation: "GRI 1（2021年版）は2023年1月1日以降に発行される報告書から適用される。",
    difficulty: "medium"
  },
  {
    id: "q17",
    standard: "gri-1",
    topic: "報告原則",
    type: "true-false",
    question: "GRI 1の8つの報告原則には「透明性（Transparency）」が含まれる。",
    options: ["正しい", "正しくない"],
    correctAnswer: 1,
    explanation: "GRI 1の8つの報告原則は、正確性、均衡性、明確性、比較可能性、網羅性、サステナビリティ文脈、適時性、検証可能性であり、透明性は含まれない。",
    difficulty: "medium"
  },
  {
    id: "q18",
    standard: "gri-1",
    topic: "報告原則",
    type: "fill-blank",
    question: "GRI 1で定められている報告原則の数は_____つである。",
    options: [],
    correctAnswer: "8",
    explanation: "GRI 1は8つの報告原則を定めている：正確性、均衡性、明確性、比較可能性、網羅性、サステナビリティ文脈、適時性、検証可能性。",
    difficulty: "easy"
  },
  {
    id: "q19",
    standard: "gri-1",
    topic: "デューディリジェンス",
    type: "true-false",
    question: "GRI 1によれば、デューディリジェンスは人権への影響のみを対象とする。",
    options: ["正しい", "正しくない"],
    correctAnswer: 1,
    explanation: "デューディリジェンスは人権に限らず、環境や社会などすべての分野における実際および潜在的なインパクトを対象とする。",
    difficulty: "medium"
  },
  {
    id: "q20",
    standard: "gri-1",
    topic: "インパクトの概念",
    type: "multiple-choice",
    question: "GRIにおける「インパクト」にはどのような種類があるか？",
    options: [
      "実際のインパクトと潜在的なインパクトのみ",
      "プラスのインパクトとマイナスのインパクトのみ",
      "実際のインパクト、潜在的なインパクト、プラスのインパクト、マイナスのインパクトのすべて",
      "直接的なインパクトのみ"
    ],
    correctAnswer: 2,
    explanation: "GRIにおけるインパクトには、実際のインパクトと潜在的なインパクト、およびプラスのインパクトとマイナスのインパクトが含まれる。",
    difficulty: "medium"
  },
  {
    id: "q21",
    standard: "gri-1",
    topic: "9つの要求事項",
    type: "multiple-choice",
    question: "GRI 1が定める報告書の9つの要求事項のうち、「ガバナンス」に関する開示事項はGRI 2のどの範囲か？",
    options: [
      "開示事項2-1から2-8",
      "開示事項2-9から2-14",
      "開示事項2-15から2-21",
      "開示事項2-22から2-30"
    ],
    correctAnswer: 1,
    explanation: "「ガバナンス」は開示事項2-9から2-14に対応し、ガバナンス構造、取締役会の構成、指名プロセスなどが含まれる。",
    difficulty: "hard"
  },
  {
    id: "q22",
    standard: "gri-1",
    topic: "9つの要求事項",
    type: "multiple-choice",
    question: "GRI 1が定める報告書の9つの要求事項のうち、「ステークホルダー・エンゲージメント」に関する開示事項はGRI 2のどの範囲か？",
    options: [
      "開示事項2-9から2-14",
      "開示事項2-15から2-21",
      "開示事項2-22から2-30",
      "開示事項2-1から2-8"
    ],
    correctAnswer: 1,
    explanation: "「ステークホルダー・エンゲージメント」は開示事項2-15から2-21に対応し、ステークホルダーの特定・特定基準・エンゲージメントの方法などが含まれる。",
    difficulty: "hard"
  },
  {
    id: "q23",
    standard: "gri-1",
    topic: "9つの要求事項",
    type: "multiple-choice",
    question: "GRI 1が定める報告書の9つの要求事項のうち、「方針」に関する開示事項はGRI 2のどの範囲か？",
    options: [
      "開示事項2-22から2-30",
      "開示事項2-15から2-21",
      "開示事項2-9から2-14",
      "開示事項2-1から2-8"
    ],
    correctAnswer: 0,
    explanation: "「方針」は開示事項2-22から2-30に対応し、持続可能な開発に関する方針の表明、コミットメント、是正措置メカニズムなどが含まれる。",
    difficulty: "hard"
  },
  {
    id: "q24",
    standard: "gri-1",
    topic: "報告原則",
    type: "fill-blank",
    question: "報告原則のうち、「情報が事実に基づいており、正確かつ詳細であること」を求める原則は「_____性」である。",
    options: [],
    correctAnswer: "正確",
    explanation: "正確性（Accuracy）の原則は、情報が事実に基づき、正確かつ十分な詳細さを持つことを要求する。",
    difficulty: "easy"
  },
  {
    id: "q25",
    standard: "gri-1",
    topic: "マテリアリティ",
    type: "true-false",
    question: "GRI基準に準拠して報告書を作成する場合、組織はマテリアルな項目のみを報告する必要がある。",
    options: ["正しい", "正しくない"],
    correctAnswer: 0,
    explanation: "GRI基準では、マテリアルな項目のみを報告することが求められる。非マテリアルな項目は報告する必要がない。",
    difficulty: "medium"
  },
  {
    id: "q26",
    standard: "gri-1",
    topic: "報告原則",
    type: "multiple-choice",
    question: "「組織の中長期的な戦略が持続可能な開発の課題にどのように関連しているか」を示すことを求める報告原則はどれか？",
    options: [
      "サステナビリティ文脈（Sustainability Context）",
      "比較可能性（Comparability）",
      "網羅性（Completeness）",
      "明確性（Clarity）"
    ],
    correctAnswer: 0,
    explanation: "サステナビリティ文脈の原則は、組織の活動をより広範な持続可能性の条件に位置づけ、戦略と持続可能な開発の関連性を示すことを求める。",
    difficulty: "hard"
  },
  {
    id: "q27",
    standard: "gri-1",
    topic: "GRIの目的",
    type: "multiple-choice",
    question: "GRIのミッションとして最も適切なものはどれか？",
    options: [
      "企業の利益最大化を支援すること",
      "持続可能な開発に向けた意思決定のための共通言語としてのサステナビリティ報告の世界的な実践を可能にすること",
      "環境規制の遵守を促進すること",
      "投資家向けの財務報告の基準を提供すること"
    ],
    correctAnswer: 1,
    explanation: "GRIのミッションは、持続可能な開発に向けた意思決定のための共通言語として、サステナビリティ報告の世界的な実践を可能にすることである。",
    difficulty: "easy"
  },
  {
    id: "q28",
    standard: "gri-1",
    topic: "GRI基準の構成",
    type: "multiple-choice",
    question: "GRIユニバーサル・スタンダードに含まれるものはどれか？",
    options: [
      "GRI 1、GRI 2、GRI 3",
      "GRI 101、GRI 102、GRI 103",
      "GRI 1、GRI 2、GRI 3、GRI 201",
      "GRI 1のみ"
    ],
    correctAnswer: 0,
    explanation: "GRIユニバーサル・スタンダードは、GRI 1（基礎）、GRI 2（一般開示事項）、GRI 3（マテリアルな項目）の3つから構成される。",
    difficulty: "easy"
  },
  {
    id: "q29",
    standard: "gri-1",
    topic: "GRI基準の構成",
    type: "multiple-choice",
    question: "GRI基準の3つのシリーズとは何か？",
    options: [
      "ユニバーサル・スタンダード、セクター・スタンダード、トピック・スタンダード",
      "ユニバーサル・スタンダード、地域スタンダード、トピック・スタンダード",
      "国際スタンダード、セクター・スタンダード、国内スタンダード",
      "コア・スタンダード、セクター・スタンダード、トピック・スタンダード"
    ],
    correctAnswer: 0,
    explanation: "GRI基準は、ユニバーサル・スタンダード（GRI 1/2/3）、セクター・スタンダード（GRI 11/12/13/14等）、トピック・スタンダード（GRI 201/205/207/301/302/303等）の3シリーズで構成される。",
    difficulty: "easy"
  },
  {
    id: "q30",
    standard: "gri-1",
    topic: "報告原則",
    type: "fill-blank",
    question: "GRI 1が定める報告原則のうち、報告内容が否定的側面と肯定的側面の両方を公正に提示することを求める原則は「_____性」である。",
    options: [],
    correctAnswer: "均衡",
    explanation: "均衡性（Balance）の原則は、報告書が否定的な側面と肯定的な側面の両方を公正に提示することを求める。",
    difficulty: "easy"
  },

  // =====================================================================
  // GRI 2: 一般開示事項 (~15 questions)
  // =====================================================================
  {
    id: "q31",
    standard: "gri-2",
    topic: "組織のプロフィール",
    type: "multiple-choice",
    question: "GRI 2のどの開示事項で報告組織の活動と労働者が記載されるか？",
    options: [
      "開示事項2-1から2-8",
      "開示事項2-9から2-14",
      "開示事項2-15から2-21",
      "開示事項2-22から2-30"
    ],
    correctAnswer: 0,
    explanation: "開示事項2-1（組織の詳細）から2-8（組織の労働者に関する情報）までが「報告組織の事業活動と労働者」に該当する。",
    difficulty: "medium"
  },
  {
    id: "q32",
    standard: "gri-2",
    topic: "ガバナンス",
    type: "multiple-choice",
    question: "GRI 2において、最高統治機関の構成と指名に関する開示事項はどれか？",
    options: [
      "開示事項2-9",
      "開示事項2-10",
      "開示事項2-11",
      "開示事項2-12"
    ],
    correctAnswer: 0,
    explanation: "開示事項2-9は最高統治機関の構成と指名に関する情報を要求する。",
    difficulty: "hard"
  },
  {
    id: "q33",
    standard: "gri-2",
    topic: "ステークホルダー・エンゲージメント",
    type: "multiple-choice",
    question: "GRI 2の開示事項2-19で要求されるものは何か？",
    options: [
      "ステークホルダーとの協議に関する情報",
      "役員報酬に関する方針",
      "マテリアルな項目の決定プロセス",
      "是正措置メカニズム"
    ],
    correctAnswer: 1,
    explanation: "開示事項2-19は「役員報酬に関する方針（Remuneration policies）」に関する開示を要求する。",
    difficulty: "hard"
  },
  {
    id: "q34",
    standard: "gri-2",
    topic: "方針とコミットメント",
    type: "multiple-choice",
    question: "GRI 2の開示事項2-23で要求されるものは何か？",
    options: [
      "組織の詳細情報",
      "持続可能な開発に関する方針のコミットメント",
      "労働者の詳細",
      "ガバナンス構造"
    ],
    correctAnswer: 1,
    explanation: "開示事項2-23は「持続可能な開発に関する方針のコミットメント（Policy commitments）」に関する開示を要求する。",
    difficulty: "hard"
  },
  {
    id: "q35",
    standard: "gri-2",
    topic: "是正措置メカニズム",
    type: "multiple-choice",
    question: "GRI 2の開示事項2-25で要求されるものは何か？",
    options: [
      "是正措置メカニズム（苦情処理メカニズム）",
      "方針のコミットメント",
      "ステークホルダー特定基準",
      "サプライチェーンに関する情報"
    ],
    correctAnswer: 0,
    explanation: "開示事項2-25は「是正措置メカニズム（Remediation mechanisms）」に関する開示を要求する。",
    difficulty: "hard"
  },
  {
    id: "q36",
    standard: "gri-2",
    topic: "ステークホルダー・エンゲージメント",
    type: "fill-blank",
    question: "GRI 2の開示事項2-_____で「ステークホルダーとの協議（Stakeholder consultation）」が要求される。",
    options: [],
    correctAnswer: "16",
    explanation: "開示事項2-16は「ステークホルダーとの協議」に関する開示事項である。",
    difficulty: "hard"
  },
  {
    id: "q37",
    standard: "gri-2",
    topic: "組織のプロフィール",
    type: "multiple-choice",
    question: "GRI 2の開示事項2-6で要求されるものは何か？",
    options: [
      "組織の法形態",
      "活動、バリューチェーン、その他の事業関係",
      "本社の所在地",
      "従業員数"
    ],
    correctAnswer: 1,
    explanation: "開示事項2-6は「活動、バリューチェーン、その他の事業関係」に関する情報を要求する。",
    difficulty: "medium"
  },
  {
    id: "q38",
    standard: "gri-2",
    topic: "組織のプロフィール",
    type: "multiple-choice",
    question: "GRI 2において、サプライチェーンに関する情報を開示するための開示事項はどれか？",
    options: [
      "開示事項2-6",
      "開示事項2-7",
      "開示事項2-8",
      "開示事項2-4"
    ],
    correctAnswer: 0,
    explanation: "開示事項2-6「活動、バリューチェーン、その他の事業関係」には、サプライチェーンに関する情報の開示が含まれる。",
    difficulty: "medium"
  },
  {
    id: "q39",
    standard: "gri-2",
    topic: "組織のプロフィール",
    type: "true-false",
    question: "GRI 2の開示事項2-1では、組織の本社所在地の開示が要求される。",
    options: ["正しい", "正しくない"],
    correctAnswer: 0,
    explanation: "開示事項2-1「組織の詳細」には、組織の名称、所在地、所有形態、法形態などの開示が含まれる。",
    difficulty: "easy"
  },
  {
    id: "q40",
    standard: "gri-2",
    topic: "ガバナンス",
    type: "multiple-choice",
    question: "GRI 2の開示事項2-12で要求されるものは何か？",
    options: [
      "最高統治機関の構成",
      "最高統治機関の役割と責務",
      "最高統治機関の議長",
      "役員報酬"
    ],
    correctAnswer: 1,
    explanation: "開示事項2-12は「最高統治機関の役割と責務」に関する開示を要求する。",
    difficulty: "hard"
  },
  {
    id: "q41",
    standard: "gri-2",
    topic: "方針とコミットメント",
    type: "multiple-choice",
    question: "GRI 2の開示事項2-24で要求されるものは何か？",
    options: [
      "方針コミットメントの実現方法",
      "是正措置メカニズム",
      "ステークホルダー特定方法",
      "マテリアルな項目のリスト"
    ],
    correctAnswer: 0,
    explanation: "開示事項2-24は「方針コミットメントの実現方法（Embedding policy commitments）」に関する開示を要求する。",
    difficulty: "hard"
  },
  {
    id: "q42",
    standard: "gri-2",
    topic: "ステークホルダー・エンゲージメント",
    type: "multiple-choice",
    question: "GRI 2の開示事項2-29で要求されるものは何か？",
    options: [
      "ステークホルダー・エンゲージメントへのアプローチ",
      "マテリアルな項目のリスト",
      "ガバナンス構造",
      "環境パフォーマンス"
    ],
    correctAnswer: 0,
    explanation: "開示事項2-29は「ステークホルダー・エンゲージメントへのアプローチ」に関する開示を要求する。",
    difficulty: "hard"
  },
  {
    id: "q43",
    standard: "gri-2",
    topic: "組織のプロフィール",
    type: "fill-blank",
    question: "GRI 2の開示事項2-7では、組織の_____に関する情報の開示が要求される。",
    options: [],
    correctAnswer: "従業員",
    explanation: "開示事項2-7は「従業員（Employees）」に関する情報、すなわち従業員数や雇用形態などの開示を要求する。",
    difficulty: "medium"
  },
  {
    id: "q44",
    standard: "gri-2",
    topic: "是正措置メカニズム",
    type: "true-false",
    question: "GRI 2では、是正措置メカニズム（苦情処理メカニズム）に関する開示は開示事項2-25で要求される。",
    options: ["正しい", "正しくない"],
    correctAnswer: 0,
    explanation: "開示事項2-25「是正措置メカニズム」で苦情処理メカニズムに関する開示が要求される。",
    difficulty: "medium"
  },
  {
    id: "q45",
    standard: "gri-2",
    topic: "方針とコミットメント",
    type: "multiple-choice",
    question: "GRI 2の開示事項2-26で要求されるものは何か？",
    options: [
      "方針コミットメントの実現方法",
      "助言や懸念を提起するためのメカニズム",
      "ステークホルダー・エンゲージメントへのアプローチ",
      "役員報酬の方針"
    ],
    correctAnswer: 1,
    explanation: "開示事項2-26は「助言や懸念を提起するためのメカニズム（Mechanisms for seeking advice and raising concerns）」に関する開示を要求する。",
    difficulty: "hard"
  },

  // =====================================================================
  // GRI 3: マテリアルな項目 (~5 questions)
  // =====================================================================
  {
    id: "q46",
    standard: "gri-3",
    topic: "マテリアルな項目の決定プロセス",
    type: "multiple-choice",
    question: "GRI 3で定められているマテリアルな項目の決定プロセスの4つのステップの順序として正しいものはどれか？",
    options: [
      "特定→優先順位付け→検証→レビュー",
      "特定→優先順位付け→レビュー→報告",
      "特定→評価→優先順位付け→レビュー",
      "優先順位付け→特定→検証→レビュー"
    ],
    correctAnswer: 0,
    explanation: "GRI 3のマテリアルな項目の決定プロセスは、①特定（Identification）、②優先順位付け（Prioritization）、③検証（Validation）、④レビュー（Review）の4ステップである。",
    difficulty: "hard"
  },
  {
    id: "q47",
    standard: "gri-3",
    topic: "マテリアルな項目の決定プロセス",
    type: "multiple-choice",
    question: "GRI 3において、マテリアルな項目を決定する際に考慮すべき要素は何か？",
    options: [
      "組織の財務業績のみ",
      "組織の環境・社会・経済へのインパクトの重要性と、ステークホルダーの評価や意思決定への影響の両方",
      "業界の同業他社が報告している項目のみ",
      "法令で要求されている項目のみ"
    ],
    correctAnswer: 1,
    explanation: "マテリアルな項目の決定には、インパクトの重要性とステークホルダーの評価・意思決定への影響の両方を考慮する。",
    difficulty: "medium"
  },
  {
    id: "q48",
    standard: "gri-3",
    topic: "マテリアルな項目",
    type: "multiple-choice",
    question: "GRI 3の開示事項3-1で要求されるものは何か？",
    options: [
      "マテリアルな項目を決定するためのプロセス",
      "マテリアルな項目のリスト",
      "マテリアルな項目の管理方法",
      "マテリアルな項目のレビュープロセス"
    ],
    correctAnswer: 0,
    explanation: "開示事項3-1は「マテリアルな項目を決定するためのプロセス（Process for determining material topics）」に関する開示を要求する。",
    difficulty: "hard"
  },
  {
    id: "q49",
    standard: "gri-3",
    topic: "マテリアルな項目",
    type: "multiple-choice",
    question: "GRI 3の開示事項3-2で要求されるものは何か？",
    options: [
      "マテリアルな項目の決定プロセス",
      "マテリアルな項目のリスト",
      "マテリアルな項目の管理方法",
      "ステークホルダー・エンゲージメントの方法"
    ],
    correctAnswer: 1,
    explanation: "開示事項3-2は「マテリアルな項目のリスト（List of material topics）」に関する開示を要求する。",
    difficulty: "hard"
  },
  {
    id: "q50",
    standard: "gri-3",
    topic: "マテリアルな項目",
    type: "multiple-choice",
    question: "GRI 3の開示事項3-3で要求されるものは何か？",
    options: [
      "マテリアルな項目のリスト",
      "マテリアルな項目の管理方法",
      "マテリアルな項目の決定プロセス",
      "マテリアルな項目のレビュー結果"
    ],
    correctAnswer: 1,
    explanation: "開示事項3-3は「マテリアルな項目の管理（Management of material topics）」に関する開示を要求する。",
    difficulty: "hard"
  },

  // =====================================================================
  // セクター・スタンダード (~10 questions)
  // =====================================================================
  {
    id: "q51",
    standard: "gri-11",
    topic: "セクター・スタンダード",
    type: "multiple-choice",
    question: "GRI 11はどのセクターを対象としているか？",
    options: [
      "金融セクター",
      "石油・ガスセクター",
      "鉱業セクター",
      "建設・建材セクター"
    ],
    correctAnswer: 2,
    explanation: "GRI 11は「石油・ガスおよび鉱業（Oil and Gas and Coal）」セクターを対象としている。GRI 11は石油・ガスセクターと鉱業セクターの両方をカバーする。",
    difficulty: "medium"
  },
  {
    id: "q52",
    standard: "gri-12",
    topic: "セクター・スタンダード",
    type: "multiple-choice",
    question: "GRI 12はどのセクターを対象としているか？",
    options: [
      "鉱業セクター",
      "金融セクター",
      "石油・ガスセクター",
      "農業セクター"
    ],
    correctAnswer: 1,
    explanation: "GRI 12は「金融（Financial Services）」セクターを対象としている。",
    difficulty: "medium"
  },
  {
    id: "q53",
    standard: "gri-13",
    topic: "セクター・スタンダード",
    type: "multiple-choice",
    question: "GRI 13はどのセクターを対象としているか？",
    options: [
      "金融セクター",
      "農業・水産・食料セクター",
      "建設セクター",
      "運輸セクター"
    ],
    correctAnswer: 1,
    explanation: "GRI 13は「農業、水産、食料（Agriculture, Aquaculture and Fishing）」セクターを対象としている。",
    difficulty: "medium"
  },
  {
    id: "q54",
    standard: "gri-14",
    topic: "セクター・スタンダード",
    type: "multiple-choice",
    question: "GRI 14はどのセクターを対象としているか？",
    options: [
      "金融セクター",
      "農業セクター",
      "石油・ガスセクター",
      "建設・建材セクター"
    ],
    correctAnswer: 3,
    explanation: "GRI 14は「建設・建材（Construction and Building Materials）」セクターを対象としている。",
    difficulty: "medium"
  },
  {
    id: "q55",
    standard: "general",
    topic: "セクター・スタンダード",
    type: "multiple-choice",
    question: "セクター・スタンダードの主な目的は何か？",
    options: [
      "すべての業種に共通の開示事項を提供すること",
      "特定のセクターにとってマテリアルである可能性が高い項目を特定すること",
      "財務報告の基準を提供すること",
      "環境規制の要件を詳細に説明すること"
    ],
    correctAnswer: 1,
    explanation: "セクター・スタンダードは、特定のセクターにとってマテリアルである可能性が高い項目を特定し、組織がマテリアルな項目を決定する際の参考を提供する。",
    difficulty: "medium"
  },
  {
    id: "q56",
    standard: "gri-11",
    topic: "セクター・スタンダード",
    type: "true-false",
    question: "GRI 11は石油・ガスセクターと鉱業セクターの両方を対象としている。",
    options: ["正しい", "正しくない"],
    correctAnswer: 0,
    explanation: "GRI 11「石油・ガスおよび鉱業（Oil and Gas and Coal）」は、石油・ガスセクターと鉱業セクターの両方を対象とする。",
    difficulty: "easy"
  },
  {
    id: "q57",
    standard: "gri-12",
    topic: "セクター・スタンダード",
    type: "multiple-choice",
    question: "GRI 12（金融セクター）で取り上げられる可能性が高いトピックはどれか？",
    options: [
      "採掘廃棄物の管理",
      "農業用水の使用",
      "責任ある融資・投資活動",
      "建設材料のライフサイクル"
    ],
    correctAnswer: 2,
    explanation: "金融セクターでは、責任ある融資・投資活動（Responsible lending and investment）が重要なトピックとなる。",
    difficulty: "medium"
  },
  {
    id: "q58",
    standard: "gri-13",
    topic: "セクター・スタンダード",
    type: "multiple-choice",
    question: "GRI 13（農業・水産・食料セクター）で取り上げられる可能性が高いトピックはどれか？",
    options: [
      "金融包摂",
      "採掘廃棄物",
      "食料安全保障と栄養",
      "都市開発"
    ],
    correctAnswer: 2,
    explanation: "農業・水産・食料セクターでは、食料安全保障と栄養（Food security and nutrition）が重要なトピックとなる。",
    difficulty: "medium"
  },
  {
    id: "q59",
    standard: "gri-14",
    topic: "セクター・スタンダード",
    type: "multiple-choice",
    question: "GRI 14（建設・建材セクター）で取り上げられる可能性が高いトピックはどれか？",
    options: [
      "農業用水の使用",
      "建設廃棄物と材料効率",
      "金融包摂",
      "漁業資源の管理"
    ],
    correctAnswer: 1,
    explanation: "建設・建材セクターでは、建設廃棄物と材料効率（Construction waste and material efficiency）が重要なトピックとなる。",
    difficulty: "medium"
  },
  {
    id: "q60",
    standard: "general",
    topic: "セクター・スタンダード",
    type: "fill-blank",
    question: "セクター・スタンダードはGRI ___からGRI 14までが現在公開されている。",
    options: [],
    correctAnswer: "11",
    explanation: "現在公開されているセクター・スタンダードはGRI 11からGRI 14までである。",
    difficulty: "medium"
  },

  // =====================================================================
  // 環境トピック (~15 questions)
  // =====================================================================
  {
    id: "q61",
    standard: "gri-301",
    topic: "環境：材料",
    type: "multiple-choice",
    question: "GRI 301（材料）の開示事項301-1で要求されるものは何か？",
    options: [
      "リサイクル材料の割合",
      "使用材料の重量または体積",
      "有害物質の排出量",
      "材料の調達先の詳細"
    ],
    correctAnswer: 1,
    explanation: "開示事項301-1は「使用材料の重量または体積（Materials used by weight or volume）」に関する開示を要求する。",
    difficulty: "medium"
  },
  {
    id: "q62",
    standard: "gri-302",
    topic: "環境：エネルギー",
    type: "multiple-choice",
    question: "GRI 302（エネルギー）の開示事項302-1で要求されるものは何か？",
    options: [
      "エネルギー削減目標",
      "組織内のエネルギー消費量",
      "再生可能エネルギーの使用割合",
      "エネルギー原単位"
    ],
    correctAnswer: 1,
    explanation: "開示事項302-1は「組織内のエネルギー消費量（Energy consumption within the organization）」に関する開示を要求する。",
    difficulty: "medium"
  },
  {
    id: "q63",
    standard: "gri-303",
    topic: "環境：水と廃水",
    type: "multiple-choice",
    question: "GRI 303（水と廃水）は、従来のGRI 303（2016年版）からどのように拡張されたか？",
    options: [
      "水使用量のみに焦点を当てるようになった",
      "水域への影響評価を追加し、水使用・消費・排水の全側面をカバーするようになった",
      "排水の開示要件が削除された",
      "農業セクターのみに適用されるようになった"
    ],
    correctAnswer: 1,
    explanation: "GRI 303（2018年版）は、水使用量に加えて水域への影響評価、水消費、排水など水に関する全側面をカバーするように拡張された。",
    difficulty: "hard"
  },
  {
    id: "q64",
    standard: "gri-303",
    topic: "環境：水と廃水",
    type: "multiple-choice",
    question: "GRI 303の開示事項303-3で要求されるものは何か？",
    options: [
      "水源別の取水量",
      "排水量と水質",
      "水域への影響評価",
      "水使用量の削減目標"
    ],
    correctAnswer: 0,
    explanation: "開示事項303-3は「水源別の取水量（Water withdrawal）」に関する開示を要求する。",
    difficulty: "hard"
  },
  {
    id: "q65",
    standard: "gri-305",
    topic: "環境：排出",
    type: "multiple-choice",
    question: "GRI 305（排出）の開示事項305-1で要求されるものは何か？",
    options: [
      "間接的温室効果ガス（GHG）排出量（スコープ2）",
      "直接的温室効果ガス（GHG）排出量（スコープ1）",
      "その他の間接的温室効果ガス（GHG）排出量（スコープ3）",
      "GHG排出原単位"
    ],
    correctAnswer: 1,
    explanation: "開示事項305-1は「直接的温室効果ガス（GHG）排出量（Direct GHG emissions / Scope 1）」に関する開示を要求する。",
    difficulty: "medium"
  },
  {
    id: "q66",
    standard: "gri-305",
    topic: "環境：排出",
    type: "multiple-choice",
    question: "GRI 305の開示事項305-2で要求されるものは何か？",
    options: [
      "直接的温室効果ガス（GHG）排出量（スコープ1）",
      "間接的温室効果ガス（GHG）排出量（スコープ2）",
      "その他の間接的温室効果ガス（GHG）排出量（スコープ3）",
      "GHG排出削減目標"
    ],
    correctAnswer: 1,
    explanation: "開示事項305-2は「間接的温室効果ガス（GHG）排出量（Energy indirect GHG emissions / Scope 2）」に関する開示を要求する。",
    difficulty: "medium"
  },
  {
    id: "q67",
    standard: "gri-305",
    topic: "環境：排出",
    type: "multiple-choice",
    question: "GRI 305の開示事項305-3で要求されるものは何か？",
    options: [
      "直接的なGHG排出量（スコープ1）",
      "間接的なGHG排出量（スコープ2）",
      "その他の間接的GHG排出量（スコープ3）",
      "GHG排出量の削減実績"
    ],
    correctAnswer: 2,
    explanation: "開示事項305-3は「その他の間接的温室効果ガス（GHG）排出量（Other indirect GHG emissions / Scope 3）」に関する開示を要求する。",
    difficulty: "medium"
  },
  {
    id: "q68",
    standard: "gri-306",
    topic: "環境：廃棄物",
    type: "multiple-choice",
    question: "GRI 306（廃棄物）の開示事項306-3で要求されるものは何か？",
    options: [
      "廃棄物の総量と内訳",
      "有害廃棄物の輸送",
      "発生した廃棄物",
      "廃棄物の削減目標"
    ],
    correctAnswer: 2,
    explanation: "開示事項306-3は「発生した廃棄物（Waste generated）」に関する開示を要求する。",
    difficulty: "hard"
  },
  {
    id: "q69",
    standard: "gri-306",
    topic: "環境：廃棄物",
    type: "multiple-choice",
    question: "GRI 306の開示事項306-4で要求されるものは何か？",
    options: [
      "発生した廃棄物の総量",
      "処分方法別の廃棄物の内訳",
      "有害廃棄物の輸送",
      "廃棄物の発生源"
    ],
    correctAnswer: 1,
    explanation: "開示事項306-4は「処分方法別の廃棄物の内訳（Waste diverted from disposal）」に関する開示を要求する。",
    difficulty: "hard"
  },
  {
    id: "q70",
    standard: "gri-101",
    topic: "環境：生物多様性",
    type: "multiple-choice",
    question: "GRI 304（生物多様性）の開示事項304-1で要求されるものは何か？",
    options: [
      "生物多様性に影響を与える活動の説明",
      "保護地域内または隣接地域に所有・賃貸・管理している事業サイト",
      "絶滅危惧種に与える影響",
      "生物多様性に関する方針"
    ],
    correctAnswer: 1,
    explanation: "開示事項304-1は「保護地域内または隣接地域に所有・賃貸・管理している事業サイト（Operational sites owned, leased, managed in, or adjacent to, protected areas and areas of high biodiversity value outside protected areas）」に関する開示を要求する。",
    difficulty: "hard"
  },
  {
    id: "q71",
    standard: "gri-305",
    topic: "環境：排出",
    type: "true-false",
    question: "GRI 305では、GHG排出量はCO2換算トンで報告することが求められる。",
    options: ["正しい", "正しくない"],
    correctAnswer: 0,
    explanation: "GRI 305では、温室効果ガスの排出量をCO2換算トン（metric tons of CO2 equivalent）で報告することが要求される。",
    difficulty: "easy"
  },
  {
    id: "q72",
    standard: "gri-301",
    topic: "環境：材料",
    type: "fill-blank",
    question: "GRI 301の開示事項301-2では、使用した_____材料の割合に関する開示が要求される。",
    options: [],
    correctAnswer: "再生",
    explanation: "開示事項301-2は「使用した再生材料（Recycled input materials used）」の割合に関する開示を要求する。",
    difficulty: "medium"
  },
  {
    id: "q73",
    standard: "gri-302",
    topic: "環境：エネルギー",
    type: "multiple-choice",
    question: "GRI 302の開示事項302-3で要求されるものは何か？",
    options: [
      "エネルギー消費量の削減目標",
      "エネルギー原単位（Energy intensity）",
      "再生可能エネルギーの使用量",
      "組織外のエネルギー消費量"
    ],
    correctAnswer: 1,
    explanation: "開示事項302-3は「エネルギー原単位（Energy intensity）」に関する開示を要求する。",
    difficulty: "hard"
  },
  {
    id: "q74",
    standard: "gri-306",
    topic: "環境：廃棄物",
    type: "true-false",
    question: "GRI 306（2020年版）は、廃棄物の発生防止と管理に焦点を当てている。",
    options: ["正しい", "正しくない"],
    correctAnswer: 0,
    explanation: "GRI 306（2020年版）は、「廃棄物（Waste）」に焦点を当て、廃棄物の発生防止と管理に関する開示を求める。",
    difficulty: "medium"
  },
  {
    id: "q75",
    standard: "general",
    topic: "環境トピック",
    type: "multiple-choice",
    question: "GRIの環境トピック・スタンダードに含まれないものはどれか？",
    options: [
      "GRI 301（材料）",
      "GRI 303（水と廃水）",
      "GRI 401（雇用）",
      "GRI 305（排出）"
    ],
    correctAnswer: 2,
    explanation: "GRI 401（雇用）は社会トピック・スタンダードに分類される。環境トピック・スタンダードにはGRI 301、302、303、304、305、306、308などがある。",
    difficulty: "easy"
  },

  // =====================================================================
  // 経済トピック (~10 questions)
  // =====================================================================
  {
    id: "q76",
    standard: "gri-201",
    topic: "経済：経済パフォーマンス",
    type: "multiple-choice",
    question: "GRI 201（経済パフォーマンス）の開示事項201-1で要求されるものは何か？",
    options: [
      "気候変動による財務上の影響",
      "創出・分配した直接的経済価値",
      "確定給付型年金制度の負担",
      "政府からの補助金"
    ],
    correctAnswer: 1,
    explanation: "開示事項201-1は「創出・分配した直接的経済価値（Direct economic value generated and distributed）」に関する開示を要求する。",
    difficulty: "medium"
  },
  {
    id: "q77",
    standard: "gri-201",
    topic: "経済：経済パフォーマンス",
    type: "multiple-choice",
    question: "GRI 201の開示事項201-2で要求されるものは何か？",
    options: [
      "創出・分配した直接的経済価値",
      "気候変動による財務上の影響およびその他のリスクと機会",
      "政府からの補助金",
      "確定給付型年金制度の負担"
    ],
    correctAnswer: 1,
    explanation: "開示事項201-2は「気候変動による財務上の影響およびその他のリスクと機会（Financial implications and other risks and opportunities due to climate change）」に関する開示を要求する。",
    difficulty: "hard"
  },
  {
    id: "q78",
    standard: "gri-201",
    topic: "経済：経済パフォーマンス",
    type: "multiple-choice",
    question: "GRI 201の開示事項201-4で要求されるものは何か？",
    options: [
      "気候変動による財務上の影響",
      "政府からの補助金",
      "確定給付型年金制度の負担",
      "創出・分配した直接的経済価値"
    ],
    correctAnswer: 1,
    explanation: "開示事項201-4は「政府からの補助金（Financial assistance received from government）」に関する開示を要求する。",
    difficulty: "hard"
  },
  {
    id: "q79",
    standard: "gri-205",
    topic: "経済：腐敗防止",
    type: "multiple-choice",
    question: "GRI 205（腐敗防止）の開示事項205-1で要求されるものは何か？",
    options: [
      "腐敗防止方針に関する社内体制の整備状況",
      "腐敗に関する社員研修の実績",
      "腐敗に関するリスク評価を実施した事業所の割合",
      "確認された腐敗事例と是正措置"
    ],
    correctAnswer: 2,
    explanation: "開示事項205-1は「腐敗に関するリスク評価を実施した事業所の割合（Operations assessed for risks related to corruption）」に関する開示を要求する。",
    difficulty: "hard"
  },
  {
    id: "q80",
    standard: "gri-205",
    topic: "経済：腐敗防止",
    type: "multiple-choice",
    question: "GRI 205の開示事項205-2で要求されるものは何か？",
    options: [
      "腐敗に関するリスク評価の結果",
      "腐敗防止方針と手順に関する研修の実績",
      "確認された腐敗事例の件数",
      "腐敗防止に関する苦情処理メカニズム"
    ],
    correctAnswer: 1,
    explanation: "開示事項205-2は「腐敗防止方針と手順に関する研修の実績（Communication and training about anti-corruption policies and procedures）」に関する開示を要求する。",
    difficulty: "hard"
  },
  {
    id: "q81",
    standard: "gri-205",
    topic: "経済：腐敗防止",
    type: "true-false",
    question: "GRI 205の開示事項205-3では、確認された腐敗事例の数とそれを踏まえて実施した是正措置の開示が要求される。",
    options: ["正しい", "正しくない"],
    correctAnswer: 0,
    explanation: "開示事項205-3は「確認された腐敗事例と実施した是正措置（Confirmed incidents of corruption and actions taken）」に関する開示を要求する。",
    difficulty: "medium"
  },
  {
    id: "q82",
    standard: "gri-207",
    topic: "経済：税金",
    type: "multiple-choice",
    question: "GRI 207（税金）の開示事項207-1で要求されるものは何か？",
    options: [
      "タックス・ガバナンスおよびコントロールの枠組み",
      "タックス・リスク管理体制",
      "国別報告事項",
      "税務方針へのアプローチ"
    ],
    correctAnswer: 3,
    explanation: "開示事項207-1は「税務方針へのアプローチ（Approach to tax）」に関する開示を要求する。",
    difficulty: "hard"
  },
  {
    id: "q83",
    standard: "gri-207",
    topic: "経済：税金",
    type: "multiple-choice",
    question: "GRI 207の開示事項207-4で要求されるものは何か？",
    options: [
      "タックス・ガバナンスの枠組み",
      "ステークホルダーの関与と懸念への対応",
      "国別報告事項（Country-by-country reporting）",
      "税務上のリスク管理"
    ],
    correctAnswer: 2,
    explanation: "開示事項207-4は「国別報告事項（Country-by-country reporting）」に関する開示を要求する。",
    difficulty: "hard"
  },
  {
    id: "q84",
    standard: "gri-207",
    topic: "経済：税金",
    type: "multiple-choice",
    question: "GRI 207（税金）が発行された年はいつか？",
    options: [
      "2016年",
      "2018年",
      "2019年",
      "2020年"
    ],
    correctAnswer: 2,
    explanation: "GRI 207（税金）は2019年に発行された。",
    difficulty: "hard"
  },
  {
    id: "q85",
    standard: "general",
    topic: "経済トピック",
    type: "fill-blank",
    question: "GRI 201（経済パフォーマンス）の開示事項201-1は「創出・分配した直接的_____価値」に関する開示を要求する。",
    options: [],
    correctAnswer: "経済",
    explanation: "開示事項201-1は「創出・分配した直接的経済価値（Direct economic value generated and distributed）」に関する開示を要求する。",
    difficulty: "easy"
  },

  // =====================================================================
  // 社会トピック (~25 questions)
  // =====================================================================
  {
    id: "q86",
    standard: "gri-401",
    topic: "社会：雇用",
    type: "multiple-choice",
    question: "GRI 401（雇用）の開示事項401-1で要求されるものは何か？",
    options: [
      "正社員と非正規社員の比率",
      "新規従業員の採用と従業員の離職",
      "復職率と定着率",
      "福利厚生の内容"
    ],
    correctAnswer: 1,
    explanation: "開示事項401-1は「新規従業員の採用と従業員の離職（New employee hires and employee turnover）」に関する開示を要求する。",
    difficulty: "medium"
  },
  {
    id: "q87",
    standard: "gri-401",
    topic: "社会：雇用",
    type: "multiple-choice",
    question: "GRI 401の開示事項401-3で要求されるものは何か？",
    options: [
      "新規採用者数",
      "離職率",
      "育児休暇取得者と復帰率",
      "福利厚生の提供状況"
    ],
    correctAnswer: 2,
    explanation: "開示事項401-3は「育児休暇（Parental leave）」に関する開示を要求する。",
    difficulty: "hard"
  },
  {
    id: "q88",
    standard: "gri-403",
    topic: "社会：労働安全衛生",
    type: "multiple-choice",
    question: "GRI 403（労働安全衛生）の開示事項403-1で要求されるものは何か？",
    options: [
      "労働安全衛生マネジメントシステム",
      "業務上疾病の発生率",
      "安全衛生関連の研修実績",
      "労働災害の発生率"
    ],
    correctAnswer: 0,
    explanation: "開示事項403-1は「労働安全衛生マネジメントシステム（Occupational health and safety management system）」に関する開示を要求する。",
    difficulty: "hard"
  },
  {
    id: "q89",
    standard: "gri-403",
    topic: "社会：労働安全衛生",
    type: "multiple-choice",
    question: "GRI 403の開示事項403-9で要求されるものは何か？",
    options: [
      "労働安全衛生マネジメントシステムの対象範囲",
      "安全衛生に関連する研修の実績",
      "業務に関連する傷害（労働災害）の発生率",
      "労働衛生に関するリスク評価の結果"
    ],
    correctAnswer: 2,
    explanation: "開示事項403-9は「業務に関連する傷害（Work-related injuries）」に関する開示を要求する。",
    difficulty: "hard"
  },
  {
    id: "q90",
    standard: "gri-403",
    topic: "社会：労働安全衛生",
    type: "multiple-choice",
    question: "GRI 403の開示事項403-10で要求されるものは何か？",
    options: [
      "業務に関連する傷害の発生率",
      "業務に関連する疾病の発生率",
      "労働災害による死亡者数",
      "安全衛生研修の受講率"
    ],
    correctAnswer: 1,
    explanation: "開示事項403-10は「業務に関連する疾病（Work-related ill health）」に関する開示を要求する。",
    difficulty: "hard"
  },
  {
    id: "q91",
    standard: "gri-404",
    topic: "社会：研修と教育",
    type: "multiple-choice",
    question: "GRI 404（研修と教育）の開示事項404-1で要求されるものは何か？",
    options: [
      "従業員一人あたりの年間平均研修時間",
      "キャリア開発プログラムの内容",
      "スキル向上プログラムの実績",
      "研修の予算額"
    ],
    correctAnswer: 0,
    explanation: "開示事項404-1は「従業員一人あたりの年間平均研修時間（Average hours of training per year per employee）」に関する開示を要求する。",
    difficulty: "medium"
  },
  {
    id: "q92",
    standard: "gri-404",
    topic: "社会：研修と教育",
    type: "multiple-choice",
    question: "GRI 404の開示事項404-3で要求されるものは何か？",
    options: [
      "年間平均研修時間",
      "スキル向上とキャリア開発のためのプログラム",
      "定期的な業績評価とキャリア開発を受ける従業員の割合",
      "研修の受講率"
    ],
    correctAnswer: 2,
    explanation: "開示事項404-3は「定期的な業績評価とキャリア開発を受ける従業員の割合（Percentage of employees receiving regular performance and career development reviews）」に関する開示を要求する。",
    difficulty: "hard"
  },
  {
    id: "q93",
    standard: "gri-405",
    topic: "社会：ダイバーシティ",
    type: "multiple-choice",
    question: "GRI 405（ダイバーシティと機会均等）の開示事項405-1で要求されるものは何か？",
    options: [
      "ダイバーシティに関する方針",
      "ガバナンス機関の構成および従業員のダイバーシティ",
      "機会均等に関する研修の実績",
      "ダイバーシティ目標の達成状況"
    ],
    correctAnswer: 1,
    explanation: "開示事項405-1は「ガバナンス機関の構成および従業員のダイバーシティ（Diversity of governance bodies and employees）」に関する開示を要求する。",
    difficulty: "medium"
  },
  {
    id: "q94",
    standard: "gri-405",
    topic: "社会：ダイバーシティ",
    type: "multiple-choice",
    question: "GRI 405の開示事項405-2で要求されるものは何か？",
    options: [
      "ガバナンス機関のダイバーシティ",
      "従業員のダイバーシティ",
      "女性の基本給と報酬の男性比",
      "ダイバーシティ推進プログラム"
    ],
    correctAnswer: 2,
    explanation: "開示事項405-2は「女性の基本給と報酬の男性比（Ratio of basic salary and remuneration of women to men）」に関する開示を要求する。",
    difficulty: "hard"
  },
  {
    id: "q95",
    standard: "gri-406",
    topic: "社会：差別防止",
    type: "multiple-choice",
    question: "GRI 406（差別の防止）の開示事項406-1で要求されるものは何か？",
    options: [
      "差別防止に関する方針",
      "差別防止に関する研修の実績",
      "差別事例と実施した是正措置",
      "差別に関する苦情処理メカニズム"
    ],
    correctAnswer: 2,
    explanation: "開示事項406-1は「差別事例と実施した是正措置（Incidents of discrimination and corrective actions taken）」に関する開示を要求する。",
    difficulty: "medium"
  },
  {
    id: "q96",
    standard: "gri-406",
    topic: "社会：差別防止",
    type: "true-false",
    question: "GRI 406では、差別事例の報告件数のみが開示事項として要求される。",
    options: ["正しい", "正しくない"],
    correctAnswer: 1,
    explanation: "GRI 406-1では、差別事例の総数だけでなく、事例の状況や実施した是正措置の開示も要求される。",
    difficulty: "medium"
  },
  {
    id: "q97",
    standard: "gri-408",
    topic: "社会：児童労働",
    type: "multiple-choice",
    question: "GRI 408（児童労働）の開示事項408-1で要求されるものは何か？",
    options: [
      "児童労働のリスクがある事業所",
      "児童労働防止方針の内容",
      "児童労働の事例と実施した是正措置",
      "児童労働に関する研修の実績"
    ],
    correctAnswer: 0,
    explanation: "開示事項408-1は「児童労働のリスクがあると特定された事業所およびサプライヤー（Operations and suppliers at significant risk for incidents of child labor）」に関する開示を要求する。",
    difficulty: "hard"
  },
  {
    id: "q98",
    standard: "gri-409",
    topic: "社会：強制労働",
    type: "multiple-choice",
    question: "GRI 409（強制労働）の開示事項409-1で要求されるものは何か？",
    options: [
      "強制労働防止に関する方針",
      "強制労働のリスクがあると特定された事業所およびサプライヤー",
      "強制労働の事例と是正措置",
      "強制労働に関する研修の実績"
    ],
    correctAnswer: 1,
    explanation: "開示事項409-1は「強制労働のリスクがあると特定された事業所およびサプライヤー（Operations and suppliers at significant risk for incidents of forced or compulsory labor）」に関する開示を要求する。",
    difficulty: "hard"
  },
  {
    id: "q99",
    standard: "gri-413",
    topic: "社会：地域コミュニティ",
    type: "multiple-choice",
    question: "GRI 413（地域コミュニティ）の開示事項413-1で要求されるものは何か？",
    options: [
      "地域コミュニティとの協議の頻度",
      "地域コミュニティ・エンゲージメントのプログラム",
      "地域コミュニティとのエンゲージメント、インパクト評価、開発プログラムを実施している事業所",
      "地域コミュニティからの苦情件数"
    ],
    correctAnswer: 2,
    explanation: "開示事項413-1は「地域コミュニティとのエンゲージメント、インパクト評価、開発プログラムを実施している事業所（Operations with local community engagement, impact assessments, and development programs）」に関する開示を要求する。",
    difficulty: "hard"
  },
  {
    id: "q100",
    standard: "gri-413",
    topic: "社会：地域コミュニティ",
    type: "true-false",
    question: "GRI 413-2では、地域コミュニティに重大な実質的または潜在的なマイナスのインパクトを及ぼす事業所に関する開示が要求される。",
    options: ["正しい", "正しくない"],
    correctAnswer: 0,
    explanation: "開示事項413-2は「地域コミュニティに重大な実質的または潜在的なマイナスのインパクトを及ぼす事業所（Operations with significant actual and potential negative impacts on local communities）」に関する開示を要求する。",
    difficulty: "hard"
  },
  {
    id: "q101",
    standard: "gri-403",
    topic: "社会：労働安全衛生",
    type: "true-false",
    question: "GRI 403（労働安全衛生）は、2018年に大幅に改訂され、労働者の参加や協議の要素が強化された。",
    options: ["正しい", "正しくない"],
    correctAnswer: 0,
    explanation: "GRI 403（2018年版）では、労働者の参加や協議の要素が大幅に強化され、労働安全衛生マネジメントシステムへの労働者の関与が重視されている。",
    difficulty: "medium"
  },
  {
    id: "q102",
    standard: "gri-401",
    topic: "社会：雇用",
    type: "fill-blank",
    question: "GRI 401の開示事項401-1では、新規従業員の採用と従業員の_____に関する開示が要求される。",
    options: [],
    correctAnswer: "離職",
    explanation: "開示事項401-1は「新規従業員の採用と従業員の離職（New employee hires and employee turnover）」に関する開示を要求する。",
    difficulty: "easy"
  },
  {
    id: "q103",
    standard: "gri-404",
    topic: "社会：研修と教育",
    type: "multiple-choice",
    question: "GRI 404の開示事項404-2で要求されるものは何か？",
    options: [
      "従業員一人あたりの年間平均研修時間",
      "スキル向上とキャリア開発のためのプログラム",
      "定期的な業績評価を受ける従業員の割合",
      "役員研修の実績"
    ],
    correctAnswer: 1,
    explanation: "開示事項404-2は「スキル向上とキャリア開発のためのプログラム（Programs for upgrading employee skills and transition assistance programs）」に関する開示を要求する。",
    difficulty: "hard"
  },
  {
    id: "q104",
    standard: "gri-408",
    topic: "社会：児童労働",
    type: "true-false",
    question: "GRI 408（児童労働）は、ILO条約に基づいて定義される「児童労働」の概念を参照している。",
    options: ["正しい", "正しくない"],
    correctAnswer: 0,
    explanation: "GRI 408は、ILO（国際労働機関）の条約に基づく児童労働の定義を参照し、それに沿った開示を要求する。",
    difficulty: "medium"
  },
  {
    id: "q105",
    standard: "general",
    topic: "社会トピック",
    type: "multiple-choice",
    question: "GRIの社会トピック・スタンダードに含まれないものはどれか？",
    options: [
      "GRI 401（雇用）",
      "GRI 403（労働安全衛生）",
      "GRI 302（エネルギー）",
      "GRI 406（差別の防止）"
    ],
    correctAnswer: 2,
    explanation: "GRI 302（エネルギー）は環境トピック・スタンダードに分類される。社会トピックにはGRI 401から413までが含まれる。",
    difficulty: "easy"
  },
  {
    id: "q106",
    standard: "gri-409",
    topic: "社会：強制労働",
    type: "fill-blank",
    question: "GRI 409（強制労働）の開示事項409-1では、強制労働のリスクがあると特定された事業所および_____に関する開示が要求される。",
    options: [],
    correctAnswer: "サプライヤー",
    explanation: "開示事項409-1は「強制労働のリスクがあると特定された事業所およびサプライヤー」に関する開示を要求する。",
    difficulty: "medium"
  },
  {
    id: "q107",
    standard: "gri-403",
    topic: "社会：労働安全衛生",
    type: "multiple-choice",
    question: "GRI 403の開示事項403-3で要求されるものは何か？",
    options: [
      "労働安全衛生マネジメントシステム",
      "業務に関連する傷害の発生率",
      "産業医サービス",
      "労働安全衛生研修の実績"
    ],
    correctAnswer: 2,
    explanation: "開示事項403-3は「産業医サービス（Occupational health services）」に関する開示を要求する。",
    difficulty: "hard"
  },
  {
    id: "q108",
    standard: "gri-405",
    topic: "社会：ダイバーシティ",
    type: "true-false",
    question: "GRI 405の開示事項405-1では、性別および年齢層別の従業員のダイバーシティに関する開示が要求される。",
    options: ["正しい", "正しくない"],
    correctAnswer: 0,
    explanation: "開示事項405-1では、ガバナンス機関の構成を性別・年齢層で分類した情報に加え、従業員についても性別・年齢層別のダイバーシティ情報の開示が要求される。",
    difficulty: "medium"
  },

  // =====================================================================
  // 一般・試験対策 (~10 questions)
  // =====================================================================
  {
    id: "q109",
    standard: "general",
    topic: "GRI体系",
    type: "multiple-choice",
    question: "GRI基準に準拠して報告書を作成するための「該当する開示事項」の報告に関する基本的な考え方はどれか？",
    options: [
      "すべての開示事項を必ず報告しなければならない",
      "マテリアルな項目に関連する開示事項のみを報告する",
      "組織が任意に選択した開示事項のみを報告する",
      "法律で要求された開示事項のみを報告する"
    ],
    correctAnswer: 1,
    explanation: "GRI基準では、マテリアルな項目に関連する開示事項のみを報告することが求められる。非マテリアルな項目の開示事項は報告する必要がない。",
    difficulty: "easy"
  },
  {
    id: "q110",
    standard: "general",
    topic: "用語",
    type: "multiple-choice",
    question: "GRIにおける「ステークホルダー」の定義として最も適切なものはどれか？",
    options: [
      "組織の株主のみ",
      "組織の活動に合理的に期待できる影響を受ける個人または団体",
      "組織と直接取引のある取引先のみ",
      "政府機関と規制当局のみ"
    ],
    correctAnswer: 1,
    explanation: "GRIにおけるステークホルダーとは、組織の活動に合理的に期待できる影響を受け、または影響を及ぼす個人または団体を指す。",
    difficulty: "easy"
  },
  {
    id: "q111",
    standard: "general",
    topic: "試験対策",
    type: "multiple-choice",
    question: "GRI 1（2021年版）の報告原則に含まれないものはどれか？",
    options: [
      "正確性（Accuracy）",
      "持続可能性（Sustainability）",
      "均衡性（Balance）",
      "検証可能性（Verifiability）"
    ],
    correctAnswer: 1,
    explanation: "「持続可能性（Sustainability）」は報告原則に含まれない。8つの報告原則は正確性、均衡性、明確性、比較可能性、網羅性、サステナビリティ文脈、適時性、検証可能性である。",
    difficulty: "medium"
  },
  {
    id: "q112",
    standard: "general",
    topic: "試験対策",
    type: "multiple-choice",
    question: "GRI基準の報告において、組織が準拠を主張するために必要な条件はどれか？",
    options: [
      "すべてのトピック・スタンダードを網羅すること",
      "すべてのセクター・スタンダードを参照すること",
      "GRI 1、GRI 2、GRI 3を適用し、マテリアルな項目に関連するすべての開示事項を報告すること",
      "GRI 1のみを適用すること"
    ],
    correctAnswer: 2,
    explanation: "GRI基準に準拠して報告するには、GRI 1、GRI 2、GRI 3の3つのユニバーサル・スタンダードを適用し、決定したマテリアルな項目に関連するすべての開示事項を報告する必要がある。",
    difficulty: "hard"
  },
  {
    id: "q113",
    standard: "general",
    topic: "試験対策",
    type: "true-false",
    question: "GRI基準に準拠するには、該当するセクター・スタンダードを適用しなければならない。",
    options: ["正しい", "正しくない"],
    correctAnswer: 0,
    explanation: "該当するセクター・スタンダードが存在する場合、組織はそれを適用しなければならない。セクター・スタンダードはマテリアルな項目の決定に役立つ。",
    difficulty: "medium"
  },
  {
    id: "q114",
    standard: "general",
    topic: "GRI体系",
    type: "multiple-choice",
    question: "GRI基準の改訂版として2021年に発行されたユニバーサル・スタンダードに含まれないものはどれか？",
    options: [
      "GRI 1（基礎）",
      "GRI 2（一般開示事項）",
      "GRI 101（基礎）",
      "GRI 3（マテリアルな項目）"
    ],
    correctAnswer: 2,
    explanation: "GRI 101は従来の基礎シリーズであり、2021年の改訂でGRI 1（基礎）に置き換えられた。現在のユニバーサル・スタンダードはGRI 1、GRI 2、GRI 3である。",
    difficulty: "medium"
  },
  {
    id: "q115",
    standard: "general",
    topic: "用語",
    type: "fill-blank",
    question: "GRIにおいて、組織が環境・社会・経済に与えるプラスとマイナスの両方の影響を_____と呼ぶ。",
    options: [],
    correctAnswer: "インパクト",
    explanation: "GRIにおける「インパクト」は、組織が環境・社会・経済に与えるプラスとマイナスの両方の影響を指す。",
    difficulty: "easy"
  },
  {
    id: "q116",
    standard: "general",
    topic: "GRI体系",
    type: "multiple-choice",
    question: "GRI 2（一般開示事項）でカバーされる領域として正しいものはどれか？",
    options: [
      "組織のプロフィール、ガバナンス、ステークホルダー・エンゲージメント、方針とコミットメント",
      "環境パフォーマンスのみ",
      "社会パフォーマンスのみ",
      "経済パフォーマンスのみ"
    ],
    correctAnswer: 0,
    explanation: "GRI 2は、組織のプロフィール、ガバナンス、方針、ステークホルダー・エンゲージメント、デューディリジェンス、是正措置メカニズムなど幅広い一般開示事項をカバーする。",
    difficulty: "easy"
  },
  {
    id: "q117",
    standard: "general",
    topic: "試験対策",
    type: "multiple-choice",
    question: "GRI基準において、「比較可能性」の原則を適用する際に組織が考慮すべきことは何か？",
    options: [
      "他組織と同じ指標を常に使用すること",
      "報告対象期間の前後で情報を比較できるようにし、可能な限り他組織との比較も可能にすること",
      "常に同じ開示事項だけを報告すること",
      "数値データのみを報告すること"
    ],
    correctAnswer: 1,
    explanation: "比較可能性の原則は、組織が経時的に自組織の情報を比較できること、および可能な限り他組織との比較も可能にすることを求めている。",
    difficulty: "medium"
  },
  {
    id: "q118",
    standard: "general",
    topic: "試験対策",
    type: "multiple-choice",
    question: "GRIの「デューディリジェンス」に関する記述として正しいものはどれか？",
    options: [
      "OECDデューディリジェンス・ガイダンスに沿って、人権・環境・社会の各分野における実際および潜在的なインパクトを特定・評価・防止・軽減・対処するプロセスである",
      "財務リスクのみを評価するプロセスである",
      "年に一度、外部監査人が実施するプロセスである",
      "マーケティング活動の一部として実施される"
    ],
    correctAnswer: 0,
    explanation: "GRIのデューディリジェンスはOECDのデューディリジェンス・ガイダンスに沿って、人権・環境・社会の各分野における実際および潜在的なインパクトを特定・評価・防止・軽減・対処する継続的なプロセスである。",
    difficulty: "hard"
  }
];

// For browser environments
if (typeof window !== 'undefined') {
  window.GRI_QUIZ = GRI_QUIZ;
}

// For Node.js / module environments
if (typeof module !== 'undefined' && module.exports) {
  module.exports = GRI_QUIZ;
}
