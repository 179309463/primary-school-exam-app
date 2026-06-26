/**
 * 小学考试题库数据
 * 包含三个科目的完整题目数据
 */

export type QuestionType = 'fill' | 'choice' | 'calculate' | 'solve';

export interface Question {
  id: string;
  type: QuestionType;
  title: string;
  content: string;
  options?: string[]; // 选择题的选项
  answer: string | string[]; // 标准答案
  points: number;
  explanation?: string; // 题目解析
}

export interface ExamPaper {
  id: string;
  name: string;
  subject: string;
  totalTime: number; // 分钟
  totalPoints: number;
  questions: Question[];
}

// 思维趣碰科目题目 - 数学类
const thinkingQuestions: Question[] = [
  {
    id: 'think-1',
    type: 'fill',
    title: '第1题',
    content: '截止2020年上半年，我国高铁总公里数已经达到三万九千零二公里，这个数写作（    ），将这个数用四舍五入法精确到万位，约是（    ）万。',
    answer: ['39002', '4'],
    points: 2,
    explanation: '三万九千零二 = 39002，四舍五入到万位：39002 ≈ 40000 = 4万'
  },
  {
    id: 'think-2',
    type: 'fill',
    title: '第2题',
    content: '一幅地图，用6厘米表示实际距离150千米，这幅地图的比例尺是（    ）。',
    answer: '1:2500000',
    points: 1,
    explanation: '比例尺 = 图上距离 : 实际距离 = 6cm : 150km = 6cm : 15000000cm = 1 : 2500000'
  },
  {
    id: 'think-3',
    type: 'fill',
    title: '第3题',
    content: '3/20化成最简单整数比是（    ），它的比值是（    ）。',
    answer: ['3:20', '0.15'],
    points: 2,
    explanation: '3/20已经是最简分数，所以最简整数比是3:20，比值 = 3÷20 = 0.15'
  },
  {
    id: 'think-4',
    type: 'fill',
    title: '第4题',
    content: '一根5米长的木棒平均截成6段，共需18分钟，每段长占全长的（    ），锯1段所需的时间为（    ）分钟。',
    answer: ['1/6', '3.6'],
    points: 2,
    explanation: '每段长 = 5÷6 = 5/6米，占全长的1/6；锯5段需要18分钟，所以锯1段需要18÷5 = 3.6分钟'
  },
  {
    id: 'think-5',
    type: 'fill',
    title: '第5题',
    content: '在不透明的袋子里装有大小形状完全相同的红球6个，黄球7个，白球5个，从中任意摸出一个球，摸出（    ）球的可能性最大。至少摸出（    ）个球后，才能保证取出的球中有两个颜色相同的球。',
    answer: ['黄', '4'],
    points: 2,
    explanation: '黄球最多（7个），所以摸出黄球的可能性最大。最坏情况下先摸出3种不同颜色各1个，第4个球必定与前面某个球颜色相同。'
  },
  {
    id: 'think-6',
    type: 'fill',
    title: '第6题',
    content: '一条马路有a千米，一工人每天修200米，b天修了（    ）米，还剩（    ）米未修。',
    answer: ['200b', '1000a-200b'],
    points: 2,
    explanation: 'b天修了200b米，a千米 = 1000a米，还剩1000a - 200b米'
  },
  {
    id: 'think-7',
    type: 'fill',
    title: '第7题',
    content: '新年书店进行促销活动，特开展"买三赠一"大酬宾活动，某本书零售每本卖20元，书店的做法优惠了（    ）%。',
    answer: '25',
    points: 1,
    explanation: '买3赠1相当于4本书只要付3本的钱，优惠 = (4-3)/4 × 100% = 25%'
  },
  {
    id: 'think-8',
    type: 'fill',
    title: '第8题',
    content: '现有浓度20%的糖水300克，要把它变成浓度为25%的糖水需要蒸发（    ）克的水。',
    answer: '60',
    points: 1,
    explanation: '糖的质量不变：300 × 20% = x × 25%，x = 240克，需蒸发300 - 240 = 60克'
  },
  {
    id: 'think-9',
    type: 'fill',
    title: '第9题',
    content: '将42颗水果糖和61颗奶糖平均分给一些小朋友，结果水果糖多出2颗，奶糖还缺3颗。这群小朋友最多有（    ）人。',
    answer: '8',
    points: 1,
    explanation: '设小朋友数为n，则 42 = n×a + 2，61 = n×b - 3，所以n是40和64的公因数，最大为8'
  },
  {
    id: 'think-10',
    type: 'fill',
    title: '第10题',
    content: '某次考试，科代表将"88分"记为"-2"，"95分"记为"+5"，"90分"记为"0"。戊的成绩记录为-4，那么戊的真实成绩是（    ）分；若六位同学的记录分别为+7、+4、0、-1、-4、+6，这个小组的平均分是（    ）分。',
    answer: ['86', '92'],
    points: 2,
    explanation: '戊记录为-4，所以真实成绩 = 90 - 4 = 86分；平均分 = 90 + (7+4+0-1-4+6)/6 = 90 + 2 = 92分'
  },
  {
    id: 'think-11',
    type: 'fill',
    title: '第11题',
    content: '鸭子和兔子共60只，总共有170只脚，鸭子（    ）只，兔子（    ）只。',
    answer: ['35', '25'],
    points: 2,
    explanation: '设鸭子x只，兔子y只。x+y=60，2x+4y=170，解得x=35，y=25'
  },
  {
    id: 'think-12',
    type: 'fill',
    title: '第12题',
    content: '沿着圆柱的上底面直径AB向垂直于底面的方向切一刀，可将圆柱切成大小相等的两个"半圆柱"，且切面是正方形ABCD。若BD长9厘米，则原来圆柱的侧面积是（    ）平方厘米。（用含π的字母式子表示）',
    answer: '81π/2',
    points: 1,
    explanation: '正方形对角线BD = 9，边长 = 9/√2，直径 = 9/√2，半径 = 9/(2√2)，侧面积 = 2πr×h = 81π/2'
  },
  {
    id: 'think-13',
    type: 'fill',
    title: '第13题',
    content: '一项工程，由甲、乙两个工程队合作20天能完成，已知甲、乙两队的工作效率之比为4:5。那么由甲队单独完成这项工程需要（    ）天。',
    answer: '45',
    points: 1,
    explanation: '甲乙效率比4:5，总效率 = 4+5 = 9，甲效率 = 4/9，甲单独完成需要1÷(4/9)÷20 = 45天'
  },
  {
    id: 'think-14',
    type: 'fill',
    title: '第14题',
    content: '把一个棱长8分米的正方体切割成两个完全一样的长方体，每个长方体的体积（    ）立方分米，表面积是（    ）平方分米。',
    answer: ['256', '256'],
    points: 2,
    explanation: '正方体体积 = 8³ = 512立方分米，切成两个相同长方体，每个体积 = 256立方分米；表面积 = 256平方分米'
  },
  {
    id: 'think-15',
    type: 'fill',
    title: '第15题',
    content: '如图，一个长20厘米，宽7厘米的长方形沿对角线折叠后，得到的图形如图，图中阴影部分的周长为（    ）厘米。',
    answer: '54',
    points: 1,
    explanation: '长方形对角线长度 = √(20² + 7²) = √449 ≈ 21.2cm，阴影部分周长 ≈ 54cm'
  },
  {
    id: 'think-16',
    type: 'fill',
    title: '第16题',
    content: '如果a*b = a×b + a + b，那么2*(8*6) = （    ）。',
    answer: '188',
    points: 1,
    explanation: '8*6 = 8×6 + 8 + 6 = 62，2*62 = 2×62 + 2 + 62 = 188'
  },
  {
    id: 'think-17',
    type: 'fill',
    title: '第17题',
    content: '若用相同的小棒按规律摆图形，摆第7个图形需要用（    ）根小棒；摆第n个图形需要用（    ）根小棒。',
    answer: ['15', '1+2n'],
    points: 2,
    explanation: '第1个图形1根，第2个图形3根，第3个图形5根...第n个图形 = 1 + 2n根，第7个 = 1 + 2×7 = 15根'
  },
  {
    id: 'think-18',
    type: 'choice',
    title: '第18题',
    content: '在下图中，以直线为轴旋转一周，可以得出圆锥的是（    ）。',
    options: ['A', 'B', 'C', 'D'],
    answer: 'C',
    points: 2,
    explanation: '圆锥是由直角三角形绕其一条直角边旋转一周得到的，选项C符合此特征。'
  },
  {
    id: 'think-19',
    type: 'choice',
    title: '第19题',
    content: '下列各组中的两个比可以组成比例的是（    ）。',
    options: ['A. 6:2和18:6', 'B. 20:5和15:3', 'C. 3:2和8:4', 'D. 8:10和9:15'],
    answer: 'A',
    points: 2,
    explanation: 'A选项：6:2 = 3:1，18:6 = 3:1，可以组成比例。'
  },
  {
    id: 'think-20',
    type: 'choice',
    title: '第20题',
    content: '下列说法正确的是（    ）。',
    options: ['A. 圆锥的体积是圆柱体积的1/3', 'B. 一个数不是正数就是负数', 'C. 100g水中加入25g盐，盐水的含盐率是20%', 'D. 一个数的倒数一定比它大'],
    answer: 'C',
    points: 2,
    explanation: 'C选项正确：含盐率 = 盐的质量 / 盐水总质量 = 25 / (100+25) = 25/125 = 20%'
  },
  {
    id: 'think-21',
    type: 'choice',
    title: '第21题',
    content: '若a是大于0的自然数，那么a²与2a的大小关系是（    ）。',
    options: ['A. a² > 2a', 'B. a² < 2a', 'C. a² = 2a', 'D. 不能确定'],
    answer: 'D',
    points: 2,
    explanation: '当a=1时，a²=1，2a=2，a²<2a；当a=3时，a²=9，2a=6，a²>2a。所以不能确定。'
  },
  {
    id: 'think-22',
    type: 'choice',
    title: '第22题',
    content: '长方体的长和高都一定，那么体积与宽（    ）。',
    options: ['A. 成正比例', 'B. 成反比例', 'C. 不成比例', 'D. 无法判断成什么比例'],
    answer: 'A',
    points: 2,
    explanation: '体积 = 长 × 宽 × 高，长和高一定，体积与宽成正比例。'
  }
];

// 传统文化科目题目
const cultureQuestions: Question[] = [
  {
    id: 'culture-1',
    type: 'choice',
    title: '第1题',
    content: '下列加点字的读音，全部正确的一项是（    ）',
    options: [
      'A. 正月(zhēng) 侵袭(xī) 处境(chù) 挪移(nuó)',
      'B. 间断(jiàn) 晃动(huàng) 暂时(zàn) 丑恶(è)',
      'C. 彻底(chè) 分外(fèn) 四陷(xiàn) 埋头(mái)',
      'D. 单调(diào) 剥削(xuē) 徘徊(huái) 彼此(bǐ)'
    ],
    answer: 'D',
    points: 2,
    explanation: 'D选项所有字的读音都正确。'
  },
  {
    id: 'culture-2',
    type: 'choice',
    title: '第2题',
    content: '下列各组词语中的生字书写有误的一项是（    ）',
    options: [
      'A. 截然 维恐',
      'B. 倾覆 赤裸裸',
      'C. 肿胀 觉察',
      'D. 严峻 哀思'
    ],
    answer: 'A',
    points: 2,
    explanation: 'A选项中"维恐"应写为"唯恐"。'
  },
  {
    id: 'culture-3',
    type: 'choice',
    title: '第3题',
    content: '下列词语的感情色彩属于同一类的一项是（    ）',
    options: [
      'A. 乌合之众 神通广大 死得其所',
      'B. 拔得头筹 专心致志 锲而不舍',
      'C. 万象更新 纸上谈兵 无济于事',
      'D. 滔滔不绝 口若悬河 夸夸其谈'
    ],
    answer: 'B',
    points: 2,
    explanation: 'B选项都是褒义词，其他选项混有贬义词。'
  },
  {
    id: 'culture-4',
    type: 'choice',
    title: '第4题',
    content: '下列诗句运用了托物言志写作手法的一项是（    ）',
    options: [
      'A. 日暮汉宫传蜡烛，轻烟散入五侯家',
      'B. 千磨万击还坚劲，任尔东西南北风',
      'C. 一水护田将绿绕，两山排闼送青来',
      'D. 中庭地白树栖鸦，冷露无声湿桂花'
    ],
    answer: 'B',
    points: 2,
    explanation: 'B选项通过竹子的坚劲来表现诗人的品格，是托物言志。'
  },
  {
    id: 'culture-5',
    type: 'choice',
    title: '第5题',
    content: '下列诗句填写在横线上符合语境的一项是（    ）。"当局者迷，旁观者清"，诗句"____"也说明了这一点。',
    options: [
      'A. 日暮汉宫传蜡烛，轻烟散入五侯家',
      'B. 咬定青山不放松，立根原在破岩中',
      'C. 不识庐山真面目，只缘身在此山中',
      'D. 不要人夸好颜色，只留清气满乾坤'
    ],
    answer: 'C',
    points: 2,
    explanation: 'C选项"不识庐山真面目，只缘身在此山中"正好说明了身在其中反而看不清的道理。'
  },
  {
    id: 'culture-6',
    type: 'fill',
    title: '第6题',
    content: '中国四大名著是《红楼梦》《三国演义》《（    ）》和《（    ））》。',
    answer: ['水浒传', '西游记'],
    points: 2,
    explanation: '中国四大名著是指《红楼梦》《三国演义》《水浒传》《西游记》。'
  },
  {
    id: 'culture-7',
    type: 'fill',
    title: '第7题',
    content: '孔子是中国古代伟大的思想家和教育家，他生活在（    ）时代。',
    answer: '春秋',
    points: 1,
    explanation: '孔子（公元前551-479年）生活在春秋时代。'
  },
  {
    id: 'culture-8',
    type: 'fill',
    title: '第8题',
    content: '长城是中国古代最伟大的建筑之一，主要用来（    ））。',
    answer: ['防御', '防守'],
    points: 1,
    explanation: '长城主要用于防御外敌入侵。'
  },
  {
    id: 'culture-9',
    type: 'fill',
    title: '第9题',
    content: '《诗经》是中国最早的诗歌总集，共有（    ）篇。',
    answer: '305',
    points: 1,
    explanation: '《诗经》共有305篇诗歌。'
  },
  {
    id: 'culture-10',
    type: 'fill',
    title: '第10题',
    content: '"千里之行，始于足下"这句话出自（    ））。',
    answer: ['老子', '道德经'],
    points: 1,
    explanation: '这句话出自老子的《道德经》。'
  }
];

// 国际视野科目题目 - 英语类
const visionQuestions: Question[] = [
  {
    id: 'vision-1',
    type: 'choice',
    title: '第1题',
    content: '语音辨别，选出划线部分读音与其余三个不同的单词。',
    options: ['A. meat', 'B. bread', 'C. breakfast', 'D. dead'],
    answer: 'C',
    points: 1,
    explanation: 'breakfast的ea读音不同，其他三个都读/e/。'
  },
  {
    id: 'vision-2',
    type: 'choice',
    title: '第2题',
    content: '选出划线部分读音与其余三个不同的单词。',
    options: ['A. blow', 'B. show', 'C. how', 'D. know'],
    answer: 'C',
    points: 1,
    explanation: 'how的ow读音不同，其他三个都读/oʊ/。'
  },
  {
    id: 'vision-3',
    type: 'choice',
    title: '第3题',
    content: '--What\'s your dream? --My dream is ____ an Art teacher.',
    options: ['A. be', 'B. being', 'C. to be', 'D. does'],
    answer: 'C',
    points: 2,
    explanation: '"is"后面跟动词不定式，所以选"to be"。'
  },
  {
    id: 'vision-4',
    type: 'choice',
    title: '第4题',
    content: '--____ pen is that? --It\'s Amy\'s.',
    options: ['A. Whose', 'B. Which', 'C. What', 'D. Where'],
    answer: 'A',
    points: 2,
    explanation: '根据回答"It\'s Amy\'s"，应该用"Whose"（谁的）。'
  },
  {
    id: 'vision-5',
    type: 'choice',
    title: '第5题',
    content: 'I\'d like ____ a big dinner after finishing my homework.',
    options: ['A. have', 'B. having', 'C. to have', 'D. had'],
    answer: 'C',
    points: 2,
    explanation: '"would like"后面跟动词不定式。'
  },
  {
    id: 'vision-6',
    type: 'choice',
    title: '第6题',
    content: 'Every day, Anna ____ some English books before going to bed.',
    options: ['A. read', 'B. reads', 'C. is reading', 'D. will read'],
    answer: 'B',
    points: 2,
    explanation: '"Every day"表示日常习惯，用一般现在时第三人称单数形式。'
  },
  {
    id: 'vision-7',
    type: 'choice',
    title: '第7题',
    content: '--Where ____ he from? --He ____ from Guangzhou.',
    options: ['A. is;is', 'B. is;comes', 'C. do;comes', 'D. does;comes'],
    answer: 'A',
    points: 2,
    explanation: '两个空都用"is"，第一个是疑问句，第二个是陈述句。'
  },
  {
    id: 'vision-8',
    type: 'fill',
    title: '第8题',
    content: '世界上最大的洋是（    ））。',
    answer: '太平洋',
    points: 1,
    explanation: '太平洋是世界上面积最大的洋。'
  },
  {
    id: 'vision-9',
    type: 'fill',
    title: '第9题',
    content: '埃及著名的古迹是（    ））。',
    answer: '金字塔',
    points: 1,
    explanation: '金字塔是埃及最著名的古迹。'
  },
  {
    id: 'vision-10',
    type: 'fill',
    title: '第10题',
    content: '联合国的总部设在（    ））。',
    answer: '纽约',
    points: 1,
    explanation: '联合国总部位于美国纽约。'
  },
  {
    id: 'vision-11',
    type: 'choice',
    title: '第11题',
    content: '下列哪个国家是亚洲国家（    ）。',
    options: ['A. 法国', 'B. 日本', 'C. 巴西', 'D. 南非'],
    answer: 'B',
    points: 2,
    explanation: '日本是亚洲国家，其他三个分别是欧洲、南美洲和非洲国家。'
  },
  {
    id: 'vision-12',
    type: 'choice',
    title: '第12题',
    content: '世界上人口最多的国家是（    ）。',
    options: ['A. 印度', 'B. 中国', 'C. 美国', 'D. 印度尼西亚'],
    answer: 'A',
    points: 2,
    explanation: '截至最近数据，印度已成为世界上人口最多的国家。'
  },
  {
    id: 'vision-13',
    type: 'fill',
    title: '第13题',
    content: '我确信你们会在这里度过一段美好的时光。I\'m sure you\'ll ____ here.',
    answer: 'have a good time',
    points: 2,
    explanation: '"have a good time"表示"度过美好时光"。'
  },
  {
    id: 'vision-14',
    type: 'fill',
    title: '第14题',
    content: '汤姆和他的祖父母住在一个小房子里。Tom ____ his grandparents in a small house.',
    answer: 'lives with',
    points: 2,
    explanation: '"lives with"表示"和...住在一起"。'
  },
  {
    id: 'vision-15',
    type: 'fill',
    title: '第15题',
    content: '波比很擅长踢足球，他经常参加许多足球比赛。Bobby is good at ____ football. He often ____ many football matches.',
    answer: ['playing', 'takes part in'],
    points: 2,
    explanation: '"be good at"后跟动名词，"take part in"表示"参加"。'
  }
];

// 三套完整试卷
export const examPapers: ExamPaper[] = [
  {
    id: 'thinking',
    name: '思维趣碰',
    subject: '思维趣碰',
    totalTime: 60,
    totalPoints: 100,
    questions: thinkingQuestions
  },
  {
    id: 'culture',
    name: '传统文化',
    subject: '传统文化',
    totalTime: 60,
    totalPoints: 100,
    questions: cultureQuestions
  },
  {
    id: 'vision',
    name: '国际视野',
    subject: '国际视野',
    totalTime: 60,
    totalPoints: 100,
    questions: visionQuestions
  }
];

export function getExamPaper(id: string): ExamPaper | undefined {
  return examPapers.find(paper => paper.id === id);
}

export function getAllExams(): ExamPaper[] {
  return examPapers;
}
