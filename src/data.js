// 難度都在這裡調
// see 視覺警覺、hear 聽覺警覺、fov 視野半角、hide 收手秒數、h 露出高度、back 只有從背後才看得到、fun 員工模式每秒摸魚值
export const KINDS = {
  phone: { n: '滑手機', see: 0.8, hear: 1, fov: 70, hide: 0.3, h: 1.02, fun: 2.6, pts: 100 },
  snack: { n: '吃零食', see: 1, hear: 0.7, fov: 80, hide: 0.5, h: 1.15, fun: 3, pts: 100 },
  shop: { n: '逛網拍', see: 0.8, hear: 0.8, fov: 60, hide: 0.4, h: 1.15, back: true, fun: 3, pts: 110 },
  video: { n: '看影片', see: 0.55, hear: 0.12, fov: 50, hide: 0.55, h: 1.15, back: true, fun: 3.4, pts: 120 },
  nap: { n: '打瞌睡', see: 0, hear: 1.1, fov: 0, hide: 0.95, h: 1, fun: 3.9, pts: 150 },
  chat: { n: '聊天', see: 0.8, hear: 0.45, fov: 95, hide: 0.5, h: 1.2, fun: 6.5, pts: 120 },
  dessert: { n: '吃點心', see: 0.9, hear: 0.5, fov: 80, hide: 0.45, h: 1.45, fun: 8.8, pts: 120, stand: true },
  coffee: { n: '泡咖啡', see: 0.8, hear: 0.6, fov: 70, hide: 0.45, h: 1.45, fun: 8.3, pts: 120, stand: true },
  gaze: { n: '看風景', see: 0.5, hear: 0.9, fov: 60, hide: 0.35, h: 1.45, fun: 8, pts: 120, stand: true },
};
export const SEAT_KINDS = ['phone', 'snack', 'shop', 'video', 'nap'];

// 當老闆：want 同時偷懶人數、see/hear 警覺倍率、glance 會回頭、cough 會互相打暗號
export const DAYS = [
  { n: '週一', goal: 10, want: 6, see: 0.75, hear: 0.65, note: '大家都還沒醒' },
  { n: '週二', goal: 14, want: 5, see: 0.95, hear: 0.8, cough: 0.7, note: '會咳嗽打暗號' },
  { n: '週三', goal: 16, want: 5, see: 1.05, hear: 0.95, cough: 0.5, glance: 0.5, events: [['tea', 0.42, 20]], note: '下午茶時間' },
  { n: '週四', goal: 18, want: 4, see: 1.15, hear: 1.05, cough: 0.6, glance: 0.8, events: [['dark', 0.45, 18]], note: '好像會停電' },
  { n: '週五', goal: 20, want: 4, see: 1.25, hear: 1.15, cough: 0.7, glance: 1, events: [['tea', 0.25, 20], ['dark', 0.62, 16]], note: '心都飛走了' },
  { n: '加班', over: true, goal: 0, want: 5, see: 1, hear: 1, cough: 0.5, glance: 0.6, note: '抓到一個多幾秒' },
];
// 老闆由真人當時，抓得到的範圍（公尺），就是地上那個圈
export const REACH = 4.3;
export const DAY_LEN = 110, OVER_LEN = 40, OVER_ADD = 7;

// 當員工：r 起疑速度、walk 走路速度、rest 坐在位子的秒數、turn 殺回馬槍機率、visit 多久一定會繞過來、first 開場幾秒後第一次過來
export const BOSSES = [
  { n: '佛系老闆', goal: 70, r: 0.42, walk: 1.35, rest: [6, 10], turn: 0, visit: 28, first: [6, 9], fov: 48, cone: true, events: [['tea', 0.14, 20]], note: '走得慢，常坐著' },
  { n: '精明老闆', goal: 90, r: 0.72, walk: 1.6, rest: [3, 6], turn: 0.25, visit: 20, first: [4, 7], fov: 55, cone: true, events: [['dark', 0.2, 16]], note: '偶爾突然回頭' },
  { n: '神出鬼沒', goal: 105, r: 1, walk: 1.8, rest: [2, 4], turn: 0.45, visit: 15, first: [2, 6], fov: 58, events: [['tea', 0.14, 18], ['dark', 0.42, 14]], note: '看不到視線範圍' },
];
export const STAFF_LEN = 120;
export const WORK = { start: 80, up: 10, down: 3 };
// 當員工的手感：stale 同一招按久了最低剩幾成、tire 每秒降多少、away 離開座位的招式另計（加得多但很快就膩，賺一波就回來）、rest 沒按時每秒回多少、hide 放開後收手秒數的倍率
// desk 老闆坐著時起疑的倍率、calm 沒被看到時起疑每秒消退、calmSeen 還被看著時每秒消退、glare 抓到之後多看幾秒才走、soft 那幾秒起疑的倍率（留時間反應）
export const FEEL = { stale: 0.6, tire: 0.04, away: { stale: 0.15, tire: 0.1 }, rest: 0.08, hide: 0.6, desk: 0.3, calm: 0.32, calmSeen: 0.18, glare: 2.2, soft: 0.6 };

// 每個人愛做的事：名單沒設定時依分機決定，大約一半時間會做這件事
export const favDefault = (id) => SEAT_KINDS[2 * (((id / 100) | 0) + (id % 100)) % SEAT_KINDS.length];
// 離開座位：roam 偷懶時改去泡咖啡或看風景的機率、out 同時最多幾人、print 隔幾秒有人去影印
export const AWAY = { roam: 0.24, out: 2, print: [7, 13] };

// 連線：len 一場幾秒、quota 摸魚值至少要多少才排名次、wait 老闆按下「抓」到判定的秒數、mercy 剛放開幾秒內不算被抓也不算冤枉（補網路延遲）
// sorry 老闆冤枉人要道歉幾秒、scold 真人老闆抓到人要唸幾秒才能再抓（其他人的空檔）、calm 電腦老闆起疑速度的倍率、crowd 每多一個真人，電腦老闆專程去看同一個人的間隔加長幾成、fewer 真人當老闆時每多一個真人員工，同時偷懶的電腦同事少幾個（最少留兩個）、days 真人當老闆時的三種難度是星期幾
export const LIVE = { len: 120, quota: 50, wait: 0.2, mercy: 0.55, sorry: 2.4, scold: 2, calm: 1, crowd: 0.12, fewer: 0.6, days: [0, 2, 4] };

// 薪水：每個人的日薪、被抓一次扣多少
export const PAY = { day: 1000, cut: 100 };

// 台詞，最多 8 個字
export const SAY = {
  phone: ['客戶傳來的', '我在看時間', '家裡有急事', '在回公司群組', '鬧鐘響了啦'],
  snack: ['早餐還沒吃', '血糖有點低', '幫大家試吃', '丟掉太浪費', '這是藥'],
  shop: ['幫公司比價', '在找文具', '廣告自己跳的', '只是看運費'],
  video: ['這是線上課程', '廣告關不掉', '在學剪片', '它自己播的'],
  nap: ['我在想事情', '眼睛休息一下', '剛滴眼藥水', '我在聽電話'],
  chat: ['我們在開會', '在交接工作', '討論公事啦', '對方先開口的'],
  dessert: ['快過期了', '我才吃一口', '幫忙收拾啦', '不吃會壞掉'],
  coffee: ['提神才能加班', '幫主管泡的', '等水滾而已', '順便洗杯子'],
  gaze: ['看會不會下雨', '眼睛要看遠方', '在找靈感', '窗戶沒關好'],
  away: ['我去廁所', '去拿影印', '剛剛去開會'],
};
export const OOPS = ['冤枉啊', '我在上班耶', '我在趕報表', '這是正事'];
export const SORRY = ['抱歉抱歉', '是我看錯了', '你忙你忙', '當我沒來過'];
export const YELL = ['在忙什麼', '很閒嗎', '我看到了', '收起來', '扣你薪水'];
// 看不到人時聽到的聲音
export const HEAR = { phone: '叮咚', snack: '喀滋喀滋', shop: '嘿嘿', video: '噗哧', nap: '呼嚕呼嚕', chat: '嘻嘻', dessert: '好吃', coffee: '咕嚕咕嚕', gaze: '哈啊' };
