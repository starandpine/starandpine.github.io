/* ==========================================================================
   RatePuffin — Global Financial Archetype Test (money personality, 7 questions)
   100% client-side JavaScript. No server, no external API, no AI calls.
   ========================================================================== */

(function () {
  'use strict';

  var SITE_URL = 'https://starandpine.github.io/money-personality-test.html';
  var STORAGE_KEY = 'rp-archetype-v1';
  var TEST_SIZE = 7;

  /* ------------------------------------------------------------------------
     Archetypes
     ------------------------------------------------------------------------ */

  var ARCHETYPES = [
    {
      id: 'vault',
      emoji: '🏦',
      en: 'The Vault Keeper',
      ko: '금고지기',
      short: {
        en: 'Security first: you sleep well because your safety net is real.',
        ko: '안전이 먼저 — 든든한 비상금 덕분에 밤잠이 편안한 유형.'
      },
      tagline: {
        en: 'Security first — you sleep well because your safety net is real.',
        ko: '안전이 먼저 — 든든한 비상금 덕분에 밤잠이 편안한 유형.'
      },
      desc: {
        en: 'You measure money by the peace of mind it buys. Before you think about returns, you want a cushion for surprises, clear numbers and low risk. That discipline protects you when others panic — and your next opportunity is letting a small, steady part of your money work for long-term growth.',
        ko: '당신은 돈이 주는 \u2018안심\u2019으로 돈의 가치를 잽니다. 수익률을 따지기 전에 예상치 못한 일을 막아 줄 완충 자금과 명확한 숫자, 낮은 위험을 먼저 챙깁니다. 다른 사람들이 흔들릴 때도 흔들리지 않는 것이 이 유형의 강점이고, 다음 단계는 소액이라도 꾸준히 장기 성장에 투자해 보는 것입니다.'
      },
      strengths: {
        en: ['Emergency-fund discipline', 'Low tolerance for debt', 'Long-term patience'],
        ko: ['비상금 관리 습관', '부채 최소화', '긴 호흡의 인내']
      },
      watch: {
        en: 'Playing it too safe can let inflation quietly shrink your savings.',
        ko: '지나친 안전 지향은 인플레이션에 저축을 조용히 갉아먹히게 할 수 있습니다.'
      },
      habit: {
        en: 'Automate a small monthly investment into a diversified fund and review it once a year.',
        ko: '매달 소액을 분산형 펀드에 자동 투자하고 1년에 한 번 점검하세요.'
      }
    },
    {
      id: 'navigator',
      emoji: '🧭',
      en: 'The Growth Navigator',
      ko: '성장 항해사',
      short: {
        en: 'You play the long game and let compounding do the heavy lifting.',
        ko: '긴 호흡으로 복리의 힘에 맡기는 장기 투자자.'
      },
      tagline: {
        en: 'You play the long game and let compounding do the heavy lifting.',
        ko: '긴 호흡으로 복리의 힘에 맡기는 장기 투자자.'
      },
      desc: {
        en: 'You can handle short-term ups and downs because you focus on where you want to be in ten years. You prefer diversified, low-cost investments and keep learning about markets. Your edge is patience; your next level is making sure your risk matches your timeline and that an emergency fund sits outside the market.',
        ko: '10년 뒤의 목표를 바라보기 때문에 단기 등락에 쉽게 흔들리지 않습니다. 분산된 저비용 투자를 선호하고 시장에 대해 꾸준히 배웁니다. 인내심이 가장 큰 무기이며, 다음 단계는 위험 수준이 투자 기간과 맞는지 점검하고 비상금은 시장 밖에 따로 두는 것입니다.'
      },
      strengths: {
        en: ['Long-term thinking', 'Comfort with volatility', 'Diversification habit'],
        ko: ['장기적 사고', '변동성 감내', '분산 투자 습관']
      },
      watch: {
        en: 'Optimism can tempt you to invest money you might need soon.',
        ko: '낙관 때문에 곧 필요할 돈까지 투자하고 싶어질 수 있습니다.'
      },
      habit: {
        en: 'Write down your time horizon and rebalance once a year instead of checking prices daily.',
        ko: '투자 기간을 적어 두고 매일 시세를 보기보다 1년에 한 번 리밸런싱하세요.'
      }
    },
    {
      id: 'hunter',
      emoji: '🏷️',
      en: 'The Deal Hunter',
      ko: '가성비 사냥꾼',
      short: {
        en: 'You never pay full price for anything — and you know exactly why.',
        ko: '정가로는 절대 사지 않는, 똑똑한 가격 탐구자.'
      },
      tagline: {
        en: 'You never pay full price for anything — and you know exactly why.',
        ko: '정가로는 절대 사지 않는, 똑똑한 가격 탐구자.'
      },
      desc: {
        en: 'You enjoy comparing options, spotting coupons and squeezing value out of every dollar. Friends ask you whether a deal is really a deal. Your strength is making money go further; your next step is counting your time as a cost and checking total cost of ownership, not just the sticker price.',
        ko: '선택지를 꼼꼼히 비교하고 쿠폰을 찾아내며 모든 달러에서 가치를 짜내는 걸 즐깁니다. 친구들이 \u2018이거 진짜 싼 거야?\u2019 하고 물어볼 정도죠. 돈을 알뜰하게 쓰는 게 강점이고, 다음 단계는 시간도 비용으로 계산하고 스티커 가격이 아닌 총소유비용을 따져 보는 것입니다.'
      },
      strengths: {
        en: ['Research and comparison', 'Waste spotting', 'Budget awareness'],
        ko: ['꼼꼼한 비교·조사', '낭비 감지', '예산 감각']
      },
      watch: {
        en: 'Saving $5 can cost an hour of your time — or tempt you to buy things you did not need.',
        ko: '5달러를 아끼려다 한 시간을 쓰거나, 필요 없는 물건을 사게 될 수 있습니다.'
      },
      habit: {
        en: 'Give yourself a 48-hour wait rule for any unplanned discount purchase.',
        ko: '계획에 없던 할인 구매에는 48시간 기다리기 규칙을 적용해 보세요.'
      }
    },
    {
      id: 'curator',
      emoji: '✈️',
      en: 'The Experience Curator',
      ko: '경험 큐레이터',
      short: {
        en: 'You invest in memories, stories and the life you are living now.',
        ko: '지금 이 순간의 추억과 경험에 투자하는 유형.'
      },
      tagline: {
        en: 'You invest in memories, stories and the life you are living right now.',
        ko: '지금 이 순간의 추억과 경험에 투자하는 유형.'
      },
      desc: {
        en: 'For you, money is a tool for a fuller life — travel, good food, learning something new, time with people you love. You are generous and present. The financial superpower waiting to be unlocked is paying yourself first, so the experiences you love never come at the cost of future security.',
        ko: '돈은 더 풍요로운 삶을 위한 도구입니다. 여행, 맛있는 음식, 새로운 배움, 사랑하는 사람과의 시간에 아낌없이 씁니다. 현재를 즐기고 베푸는 게 강점이며, 아직 잠재된 재무 초능력은 \u2018나부터 먼저 저축하기\u2019입니다. 미래의 안정을 해치지 않으면서 경험을 즐길 수 있게 해 줍니다.'
      },
      strengths: {
        en: ['Generosity and connection', 'Lifelong learning', 'Present-moment joy'],
        ko: ['베풂과 관계', '끊임없는 배움', '현재를 즐기는 힘']
      },
      watch: {
        en: 'Lifestyle inflation can creep in faster than income grows.',
        ko: '소득이 늘어나는 속도보다 지출 수준이 빨리 올라갈 수 있습니다.'
      },
      habit: {
        en: 'Move 10–20% of every paycheck to savings the day it arrives — then spend the rest guilt-free.',
        ko: '월급이 들어오는 날 바로 10~20%를 저축으로 옮기고, 나머지는 마음 편히 쓰세요.'
      }
    },
    {
      id: 'architect',
      emoji: '🛠️',
      en: 'The Income Architect',
      ko: '수익 설계자',
      short: {
        en: 'You do not just budget money — you build ways to make more of it.',
        ko: '돈을 아끼는 데서 멈추지 않고 돈이 들어오는 구조를 설계하는 유형.'
      },
      tagline: {
        en: 'You do not just budget money — you build ways to make more of it.',
        ko: '돈을 아끼는 데서 멈추지 않고, 돈이 들어오는 구조를 직접 설계하는 유형.'
      },
      desc: {
        en: 'You see money as a system to design: new skills, side projects, multiple income streams and smart reinvestment. You love a plan that compounds. Your watch-out is spreading yourself too thin — the next level is picking one or two streams and checking whether they actually pay for your time.',
        ko: '돈을 설계할 수 있는 시스템으로 봅니다. 새로운 기술, 사이드 프로젝트, 여러 수입원, 현명한 재투자에 관심이 많습니다. 복리처럼 쌓이는 계획을 좋아하죠. 주의할 점은 일을 너무 넓게 벌리는 것이고, 다음 단계는 수입원을 1~2개로 좁혀 실제로 내 시간을 보상하는지 점검하는 것입니다.'
      },
      strengths: {
        en: ['Growth mindset', 'Multiple income streams', 'Reinvestment habit'],
        ko: ['성장 마인드셋', '다중 수입원', '재투자 감각']
      },
      watch: {
        en: 'Side projects can quietly become an unpaid second job.',
        ko: '사이드 프로젝트가 어느새 돈 안 되는 두 번째 직장이 될 수 있습니다.'
      },
      habit: {
        en: 'Track the real hourly return of each side project every quarter and drop the weakest one.',
        ko: '분기마다 각 부업의 실제 시급 수익을 계산해 가장 약한 하나를 정리하세요.'
      }
    },
    {
      id: 'minimalist',
      emoji: '🌿',
      en: 'The Calm Minimalist',
      ko: '미니멀 수호자',
      short: {
        en: 'You buy less, choose carefully and keep money simple.',
        ko: '덜 사고, 신중히 고르며, 돈 관리를 단순하게 유지하는 유형.'
      },
      tagline: {
        en: 'You buy less, choose carefully and keep money simple.',
        ko: '덜 사고, 신중히 고르며, 돈 관리를 단순하게 유지하는 유형.'
      },
      desc: {
        en: 'Clutter-free spaces and simple systems make you happy. You skip impulse buys and ask whether something truly adds value. Your strength is clarity and low living costs; your next step is making sure that calm simplicity does not turn into underspending on joy or underinvesting for later.',
        ko: '비움과 단순한 시스템에서 편안함을 느낍니다. 충동구매를 건너뛰고 그 물건이 정말 가치를 더하는지 묻습니다. 명료함과 낮은 생활비가 강점이고, 다음 단계는 그 절제가 즐거움을 위한 지출이나 노후 투자까지 줄이지 않도록 균형을 맞추는 것입니다.'
      },
      strengths: {
        en: ['Intentional spending', 'Low lifestyle inflation', 'Clarity and focus'],
        ko: ['의도적 소비', '낮은 생활비 상승', '명료함과 집중']
      },
      watch: {
        en: 'You might underinvest because doing nothing feels comfortable.',
        ko: '\u2018아무것도 안 하는 것\u2019이 편해서 투자를 미루게 될 수 있습니다.'
      },
      habit: {
        en: 'Set up an automatic “set and forget” index investment so simplicity works in your favor.',
        ko: '\u2018설정 후 잊기\u2019 방식의 자동 인덱스 투자를 걸어 두어 단순함이 미래를 돕게 하세요.'
      }
    }
  ];

  /* ------------------------------------------------------------------------
     Questions (7) — each option adds points to one or two archetypes
     ------------------------------------------------------------------------ */

  var QUESTIONS = [
    {
      id: 'q1',
      q: {
        en: 'You receive an unexpected $500. What is the first thing that crosses your mind?',
        ko: '예상치 못한 500달러가 생겼습니다. 가장 먼저 드는 생각은?'
      },
      opts: [
        { en: 'Put it straight into my emergency fund.', ko: '바로 비상금 통장에 넣어 둔다.', scores: { vault: 2, minimalist: 1 } },
        { en: 'Invest it — I have been waiting for extra capital.', ko: '투자한다 — 여윳돈을 기다리고 있었다.', scores: { navigator: 2 } },
        { en: 'Great, that covers the trip I have been planning!', ko: '좋아, 계획하던 여행 경비가 해결됐다!', scores: { curator: 2 } },
        { en: 'I will compare where it earns the best bonus or return right now.', ko: '지금 가장 유리한 혜택이나 수익률을 바로 비교해 본다.', scores: { hunter: 2, architect: 1 } }
      ]
    },
    {
      id: 'q2',
      q: {
        en: 'When you go grocery shopping, you usually…',
        ko: '장을 볼 때 당신은 보통…'
      },
      opts: [
        { en: 'Buy the same staples on a list and get out.', ko: '목록에 적은 기본 식료품만 사고 바로 나온다.', scores: { minimalist: 2, vault: 1 } },
        { en: 'Check unit prices and compare store deals.', ko: '단가를 따져 보고 매장별 할인을 비교한다.', scores: { hunter: 2 } },
        { en: 'Grab whatever looks fresh and fun for this week\u2019s meals.', ko: '이번 주 식사에 신선하고 재미있어 보이는 것을 고른다.', scores: { curator: 2 } },
        { en: 'Buy in bulk to save money and time for my projects.', ko: '돈과 시간을 아끼려고 대용량으로 사서 프로젝트에 집중한다.', scores: { architect: 2, hunter: 1 } }
      ]
    },
    {
      id: 'q3',
      q: {
        en: 'Which statement about investing sounds most like you?',
        ko: '투자에 대해 가장 나에게 가까운 말은?'
      },
      opts: [
        { en: 'I would rather keep money safe than risk losing it.', ko: '잃을 위험이 있다면 차라리 안전하게 두는 편이다.', scores: { vault: 2 } },
        { en: 'I hold a diversified fund and ignore the daily noise.', ko: '분산된 펀드를 들고 매일의 소음은 무시한다.', scores: { navigator: 2 } },
        { en: 'If I invest, I want to study the best deal carefully first.', ko: '투자한다면 가장 좋은 조건을 먼저 꼼꼼히 따져 본다.', scores: { hunter: 2, navigator: 1 } },
        { en: 'I would invest in my own skills or side business first.', ko: '나의 기술이나 부업에 먼저 투자하겠다.', scores: { architect: 2 } }
      ]
    },
    {
      id: 'q4',
      q: {
        en: 'How do you feel when you buy something for yourself?',
        ko: '나를 위해 무언가를 살 때 어떤 기분이 드나요?'
      },
      opts: [
        { en: 'Guilty unless it was a real bargain.', ko: '정말 싸게 잘 산 게 아니면 왠지 죄책감이 든다.', scores: { hunter: 2 } },
        { en: 'Happy — it is a memory I will keep.', ko: '행복하다 — 오래 남을 추억이 하나 생긴 것 같다.', scores: { curator: 2 } },
        { en: 'Fine, if it is something I will truly use and keep for years.', ko: '오래 쓰고 간직할 물건이라면 기분 좋게 산다.', scores: { minimalist: 2, vault: 1 } },
        { en: 'Inspired — especially if it helps me work or earn better.', ko: '영감을 받는다 — 특히 일이나 수익에 도움이 된다면 더 그렇다.', scores: { architect: 2 } }
      ]
    },
    {
      id: 'q5',
      q: {
        en: 'Your friends ask you how to manage money. What is your advice?',
        ko: '친구가 돈 관리 조언을 구합니다. 당신의 조언은?'
      },
      opts: [
        { en: 'Build an emergency fund first, then spend only what is left.', ko: '비상금부터 만들고, 남은 돈만 써라.', scores: { vault: 2 } },
        { en: 'Start investing early and keep costs low.', ko: '일찍 투자를 시작하고 비용은 낮게 유지해라.', scores: { navigator: 2 } },
        { en: 'Always compare before you buy — full price is for suckers.', ko: '사기 전에 꼭 비교해 봐. 정가 주고 사는 건 손해야.', scores: { hunter: 2 } },
        { en: 'Spend on what you love, but automate your savings first.', ko: '좋아하는 일에는 쓰되, 저축부터 자동으로 빠지게 해 둬.', scores: { curator: 2, vault: 1 } }
      ]
    },
    {
      id: 'q6',
      q: {
        en: 'What would you do with an extra 5 hours a week?',
        ko: '매주 5시간이 더 생긴다면 무엇을 하시겠어요?'
      },
      opts: [
        { en: 'Start a small side project or freelance service.', ko: '작은 사이드 프로젝트나 프리랜서 일을 시작한다.', scores: { architect: 2 } },
        { en: 'Learn about investing or read personal finance books.', ko: '투자 공부를 하거나 재테크 책을 읽는다.', scores: { navigator: 2, architect: 1 } },
        { en: 'Plan a trip or try a new café with friends.', ko: '여행을 계획하거나 친구와 새로운 카페에 가 본다.', scores: { curator: 2 } },
        { en: 'Declutter, cook at home and rest.', ko: '집을 정리하고 집밥을 해 먹으며 쉰다.', scores: { minimalist: 2 } }
      ]
    },
    {
      id: 'q7',
      q: {
        en: 'Which money habit would you be most proud of 10 years from now?',
        ko: '10년 뒤 가장 뿌듯했으면 하는 돈 습관은?'
      },
      opts: [
        { en: 'Never carrying credit card debt.', ko: '신용카드 빚을 한 번도 안고 살지 않은 것.', scores: { vault: 2, minimalist: 1 } },
        { en: 'Having a portfolio I never panicked out of.', ko: '패닉 매도 없이 끝까지 들고 간 포트폴리오.', scores: { navigator: 2 } },
        { en: 'A photo album of trips I actually took — fully paid for.', ko: '이미 다 낸 돈으로 다녀온 여행 사진첩.', scores: { curator: 2 } },
        { en: 'Having built something that earns while I sleep.', ko: '내가 자는 동안에도 버는 무언가를 만든 것.', scores: { architect: 2 } }
      ]
    }
  ];

  /* ------------------------------------------------------------------------
     Strings
     ------------------------------------------------------------------------ */

  var STRINGS = {
    'arch.meta.title': {
      en: 'Money Personality Test — Global Financial Archetype Quiz | RatePuffin',
      ko: '머니 성향 테스트 — 글로벌 금융 아키타입 7문항 | RatePuffin'
    },
    'arch.crumb': { en: 'Global Financial Archetype Test', ko: '글로벌 머니 성향 테스트' },
    'arch.h1': { en: 'Global Financial Archetype Test', ko: '글로벌 머니 성향 테스트' },
    'arch.lead': {
      en: 'Seven quick questions reveal how you spend, save and think about money — and which of six financial archetypes fits you best. About two minutes, free, and nothing you answer leaves your browser.',
      ko: '소비하고 저축하고 돈을 생각하는 방식을 묻는 7문항으로, 여섯 가지 금융 아키타입 중 나에게 가장 잘 맞는 유형을 찾아봅니다. 약 2분이면 끝나고 무료이며, 답한 내용은 브라우저 밖으로 나가지 않습니다.'
    },
    'arch.hero.badge1': { en: '7 questions', ko: '7문항' },
    'arch.hero.badge2': { en: 'About 2 minutes', ko: '약 2분' },
    'arch.hero.badge3': { en: 'Shareable result card', ko: '공유 가능한 결과 카드' },

    // Dynamic UI
    'arch.ui.h2': { en: 'Money personality quick test', ko: '머니 성향 간단 테스트' },
    'arch.ui.introTitle': { en: 'Which money personality are you?', ko: '당신은 어떤 머니 성향일까요?' },
    'arch.ui.introP': {
      en: 'Answer seven everyday money questions honestly — there are no wrong answers. Each choice adds points to one or two of six archetypes; the highest total is your type, and the next two show your mix.',
      ko: '일상적인 돈 질문 일곱 가지에 솔직하게 답해 주세요. 틀린 답은 없습니다. 각 선택은 여섯 유형 중 하나 또는 둘에 점수를 더하고, 가장 높은 유형이 나의 유형, 다음 두 유형은 나의 혼합 성향이 됩니다.'
    },
    'arch.ui.point1': { en: 'A full result card with your archetype, strengths and a money habit to try', ko: '유형, 강점, 실천해 볼 돈 습관이 담긴 결과 카드' },
    'arch.ui.point2': { en: 'Your top-three “money mix” with percentage bars', ko: '상위 세 유형의 \u2018머니 믹스\u2019 비율 그래프' },
    'arch.ui.point3': { en: 'One-tap Copy Result / Share text for friends', ko: '친구에게 보낼 수 있는 결과 복사·공유 버튼' },
    'arch.ui.point4': { en: 'No sign-up, no server — every answer stays on your device', ko: '가입·서버 불필요 — 모든 답은 기기 안에만 머무릅니다' },
    'arch.ui.start': { en: 'Start the test', ko: '테스트 시작하기' },
    'arch.ui.disclaimer': {
      en: 'For reflection and fun — this is not psychological, financial or investment advice.',
      ko: '스스로를 돌아보기 위한 재미있는 도구이며 심리·재무·투자 자문이 아닙니다.'
    },
    'arch.ui.questionOf': { en: 'Question {n} of 7', ko: '7문항 중 {n}번' },
    'arch.ui.progressAria': { en: 'Test progress', ko: '테스트 진행률' },
    'arch.ui.back': { en: 'Back', ko: '이전 질문' },
    'arch.ui.resultKicker': { en: 'Your financial archetype', ko: '나의 금융 아키타입' },
    'arch.ui.mixTitle': { en: 'Your money mix', ko: '나의 머니 믹스' },
    'arch.ui.strengthsTitle': { en: 'Strengths', ko: '강점' },
    'arch.ui.watchTitle': { en: 'Watch out', ko: '주의할 점' },
    'arch.ui.habitTitle': { en: 'One habit to try', ko: '실천해 볼 습관 하나' },
    'arch.ui.copy': { en: 'Copy Result', ko: '결과 복사' },
    'arch.ui.share': { en: 'Share', ko: '공유하기' },
    'arch.ui.retake': { en: 'Retake test', ko: '다시 하기' },
    'arch.ui.copied': { en: 'Result copied to clipboard!', ko: '결과가 클립보드에 복사되었습니다!' },
    'arch.ui.shareDone': { en: 'Shared!', ko: '공유되었습니다!' },
    'arch.ui.copyFailed': { en: 'Copy is not available in this browser — select the result and copy it manually.', ko: '이 브라우저에서는 자동 복사가 되지 않습니다. 결과를 직접 선택해 복사해 주세요.' },
    'arch.ui.nextQuiz': { en: "Next: play today's Daily Finance & Logic Quiz", ko: '다음: 오늘의 금융·논리 퀴즈 풀기' },
    'arch.share.title': { en: 'My Global Financial Archetype', ko: '나의 글로벌 금융 아키타입' },
    'arch.share.cta': { en: 'Take the free 7-question test:', ko: '무료 7문항 테스트 해보기:' },
    'arch.share.mix': { en: 'My mix', ko: '나의 믹스' },

    // Guide
    'arch.what.title': { en: 'What is a financial archetype?', ko: '금융 아키타입이란 무엇인가요?' },
    'arch.what.p': {
      en: 'A financial archetype — also called a money personality — is a short label for the habits and attitudes that shape how you earn, spend, save and invest. Your archetype is not a fixed destiny or a diagnosis. It is a mirror: once you can name your default pattern, you can keep what works and add the one habit your type usually misses.',
      ko: '금융 아키타입(머니 성향)은 돈을 버는 방식, 소비·저축·투자 습관을 설명해 주는 짧은 이름표입니다. 유형은 정해진 운명이나 진단이 아니라 거울과 같습니다. 내 기본 패턴에 이름을 붙일 수 있으면, 이미 잘하고 있는 습관은 유지하고 이 유형이 흔히 놓치는 습관 하나를 보완할 수 있습니다.'
    },
    'arch.six.title': { en: 'The six money personalities at a glance', ko: '한눈에 보는 여섯 가지 머니 성향' },
    'arch.six.p': {
      en: 'Most people recognise a little of themselves in several types — that is why the result shows your top three as a mix.',
      ko: '대부분의 사람은 여러 유형에 조금씩 자신을 겹쳐 봅니다. 그래서 결과에는 상위 세 유형이 \u2018믹스\u2019로 함께 표시됩니다.'
    },
    'arch.how.title': { en: 'How the test works and how it is scored', ko: '테스트 방식과 점수 계산' },
    'arch.how.p': {
      en: 'The test asks seven multiple-choice questions about everyday money decisions: a windfall, groceries, investing, buying something for yourself, advice to a friend, spare time and the habit you would be proudest of in ten years.',
      ko: '테스트는 일상적인 돈 선택에 대한 7개 객관식 문항으로 이루어집니다. 횡재, 장보기, 투자, 나를 위한 소비, 친구에게 하는 조언, 여유 시간, 10년 뒤 가장 뿌듯하고 싶은 습관을 묻습니다.'
    },
    'arch.how.li1': {
      en: 'Each answer adds 1–2 points to one or two archetypes out of the six.',
      ko: '각 답은 여섯 유형 중 하나 또는 둘에 1~2점을 더합니다.'
    },
    'arch.how.li2': {
      en: 'The archetype with the highest total becomes your result; the next two highest form your money mix.',
      ko: '가장 점수가 높은 유형이 나의 결과가 되고, 그다음 두 유형이 머니 믹스를 이룹니다.'
    },
    'arch.how.li3': {
      en: 'The whole calculation is a few lines of local JavaScript. No answers are sent to a server, no AI API is called, and your last result is stored only in your browser\u2019s local storage.',
      ko: '계산 전체는 몇 줄의 로컬 자바스크립트로 끝납니다. 답안은 서버로 전송되지 않고 AI API도 호출하지 않으며, 마지막 결과는 브라우저의 로컬 저장소에만 남습니다.'
    },
    'arch.use.title': { en: 'How to use your result', ko: '결과를 활용하는 방법' },
    'arch.use.li1': {
      en: 'Keep the strength: the trait in your result that already works — for example automatic saving, long-term patience or careful comparison — is worth protecting.',
      ko: '강점은 유지하세요. 결과에 나온 이미 잘하고 있는 습관 — 자동 저축, 장기 인내, 꼼꼼한 비교 등 — 은 지켜 갈 가치가 있습니다.'
    },
    'arch.use.li2': {
      en: 'Add the habit: try the “one habit to try” on your card for a month and see how it feels before adding more.',
      ko: '습관 하나만 더하세요. 카드에 적힌 \u2018실천해 볼 습관 하나\u2019를 한 달만 해 보고, 더 늘리기 전에 느낌을 확인해 보세요.'
    },
    'arch.use.li3': {
      en: 'Blend with a friend or partner: comparing two money personalities is a quick way to spot where a shared budget needs a rule.',
      ko: '친구나 가족과 섞어 보세요. 두 사람의 머니 성향을 비교해 보면 공동 예산에서 어떤 규칙이 필요한지 빨리 알 수 있습니다.'
    },

    // FAQ
    'arch.faq.title': { en: 'Frequently asked questions', ko: '자주 묻는 질문' },
    'arch.faq.q1': { en: 'What is the Global Financial Archetype Test?', ko: '글로벌 머니 성향 테스트는 무엇인가요?' },
    'arch.faq.a1': {
      en: 'It is a free, seven-question money personality quiz from RatePuffin. Each answer adds points to one or more of six financial archetypes — Vault Keeper, Growth Navigator, Deal Hunter, Experience Curator, Income Architect and Calm Minimalist — and the test ends with a shareable result card showing your main type and your top-three mix.',
      ko: 'RatePuffin이 제공하는 무료 7문항 머니 성향 테스트입니다. 각 답이 금고지기, 성장 항해사, 가성비 사냥꾼, 경험 큐레이터, 수익 설계자, 미니멀 수호자 여섯 유형 중 하나 이상에 점수를 더하고, 대표 유형과 상위 세 유형의 믹스를 담은 공유 가능한 결과 카드로 끝납니다.'
    },
    'arch.faq.q2': { en: 'How long does the test take, and is it really seven questions?', ko: '테스트는 얼마나 걸리고 정말 7문항인가요?' },
    'arch.faq.a2': {
      en: 'Yes, it is exactly seven multiple-choice questions with four options each, and most people finish in about two minutes. You can go back to change an earlier answer before the result appears.',
      ko: '네, 4지선다 7문항이 맞습니다. 대부분 2분 정도면 마치며, 결과가 나오기 전에는 이전 질문으로 돌아가 답을 바꿀 수 있습니다.'
    },
    'arch.faq.q3': { en: 'Is the test free, and do I need an account?', ko: '테스트는 무료인가요? 계정이 필요한가요?' },
    'arch.faq.a3': {
      en: 'The test is completely free and needs no sign-up, email address or login. The site is supported by advertising, which is why you may see ads on page load.',
      ko: '테스트는 완전 무료이며 가입, 이메일, 로그인 모두 필요 없습니다. 사이트는 광고로 운영되므로 페이지를 열 때 광고가 보일 수 있습니다.'
    },
    'arch.faq.q4': { en: 'Is a money personality test scientifically accurate?', ko: '머니 성향 테스트는 과학적으로 정확한가요?' },
    'arch.faq.a4': {
      en: 'No — and this one does not claim to be a psychological assessment. It is a light reflection tool inspired by common personal-finance habits. Treat the result as a fun conversation starter and a prompt to review your spending, saving and investing choices, not as professional advice or a fixed label.',
      ko: '아니요. 이 테스트는 심리 검사라고 주장하지 않는 가벼운 자기 성찰 도구이며 흔한 재테크 습관에서 착안했습니다. 결과는 대화의 실마리이자 소비·저축·투자 선택을 돌아보는 계기로만 활용하고, 전문적 조언이나 고정된 낙인으로 받아들이지 마세요.'
    },
    'arch.faq.q5': { en: 'Do you store my answers or results?', ko: '제 답안이나 결과를 저장하나요?' },
    'arch.faq.a5': {
      en: 'No answers are sent to any server. The scoring runs entirely in your browser with local JavaScript, and your latest answers are saved only in your browser\u2019s local storage so a refresh keeps your result. Choosing Retake test or clearing site data removes them.',
      ko: '답안은 어떤 서버로도 전송되지 않습니다. 채점은 브라우저의 로컬 자바스크립트로 전부 처리되며, 새로고침해도 결과가 남도록 마지막 답안만 브라우저의 로컬 저장소에 보관됩니다. \u2018다시 하기\u2019를 누르거나 사이트 데이터를 지우면 함께 삭제됩니다.'
    },
    'arch.faq.q6': { en: 'Can I share my result with friends?', ko: '결과를 친구와 공유할 수 있나요?' },
    'arch.faq.a6': {
      en: 'Yes. After the seventh question, press Copy Result to copy a short text with your archetype and mix, or press Share to use your device\u2019s share sheet. Both include the free test link so friends can find their own type.',
      ko: '네. 일곱 번째 질문을 마친 뒤 \u2018결과 복사\u2019를 누르면 유형과 믹스가 담긴 짧은 글을 복사할 수 있고, \u2018공유하기\u2019를 누르면 기기의 공유 기능을 통해 보낼 수 있습니다. 친구가 자기 유형을 찾을 수 있도록 테스트 링크도 함께 들어갑니다.'
    },

    // Related
    'arch.ui.related': { en: 'Related free tools', ko: '함께 쓰면 좋은 무료 도구' },
    'arch.rel.p1': { en: "Play today's five-question finance and logic quiz.", ko: '오늘의 금융·논리 5문제 퀴즈를 풀어 보세요.' },
    'arch.rel.l1': { en: "Play today's quiz", ko: '오늘의 퀴즈 풀기' },
    'arch.rel.p2': { en: 'See gross margin, markup and what a discount really does.', ko: '매출총이익률과 마크업, 할인의 실제 효과를 확인하세요.' },
    'arch.rel.l2': { en: 'Open calculator', ko: '계산기 열기' }
  };

  // Register archetype name/short strings so static cards can use data-i18n
  ARCHETYPES.forEach(function (a) {
    STRINGS['arch.' + a.id + '.name'] = { en: a.en, ko: a.ko };
    STRINGS['arch.' + a.id + '.short'] = a.short;
  });

  if (window.RPI18N) window.RPI18N.register(STRINGS);

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */

  function t(key, vars) {
    if (window.RPI18N) return window.RPI18N.t(key, vars);
    return '';
  }

  function lang() {
    return window.RPI18N ? window.RPI18N.getLang() : 'en';
  }

  function L(pair) {
    return pair ? pair[lang()] || pair.en : '';
  }

  function esc(value) {
    return String(value).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function $(id) {
    return document.getElementById(id);
  }

  /* ------------------------------------------------------------------------
     State (local only)
     ------------------------------------------------------------------------ */

  var state = { phase: 'intro', step: 0, answers: new Array(TEST_SIZE).fill(null), resultId: null };

  function loadState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      var saved = JSON.parse(raw);
      if (!saved || !Array.isArray(saved.answers) || saved.answers.length !== TEST_SIZE) return;
      var valid = saved.answers.every(function (v) {
        return v === null || (typeof v === 'number' && v >= 0 && v < 4);
      });
      if (!valid) return;
      state.answers = saved.answers;
      if (saved.phase === 'result' && saved.resultId) {
        state.phase = 'result';
        state.resultId = saved.resultId;
      } else if (saved.phase === 'question') {
        state.phase = 'question';
        state.step = Math.max(0, Math.min(TEST_SIZE - 1, Number(saved.step) || 0));
      }
    } catch (e) {}
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  function resetState() {
    state = { phase: 'intro', step: 0, answers: new Array(TEST_SIZE).fill(null), resultId: null };
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {}
  }

  /* ------------------------------------------------------------------------
     Scoring
     ------------------------------------------------------------------------ */

  function computeScores() {
    var scores = {};
    ARCHETYPES.forEach(function (a) {
      scores[a.id] = 0;
    });
    QUESTIONS.forEach(function (q, index) {
      var choice = state.answers[index];
      if (choice === null || choice === undefined) return;
      var opt = q.opts[choice];
      if (!opt) return;
      Object.keys(opt.scores).forEach(function (id) {
        scores[id] += opt.scores[id];
      });
    });
    return scores;
  }

  function ranked() {
    var scores = computeScores();
    var order = ARCHETYPES.map(function (a, index) {
      return { index: index, archetype: a, score: scores[a.id] || 0 };
    });
    order.sort(function (a, b) {
      if (b.score !== a.score) return b.score - a.score;
      return a.index - b.index;
    });
    var total = order.reduce(function (sum, item) {
      return sum + item.score;
    }, 0);
    return order.map(function (item) {
      return {
        archetype: item.archetype,
        score: item.score,
        pct: total > 0 ? Math.round((item.score / total) * 100) : 0
      };
    });
  }

  function shareText() {
    var list = ranked();
    var top = list[0].archetype;
    var mix = list.slice(0, 3).filter(function (item) {
      return item.score > 0;
    }).map(function (item) {
      return item.pct + '% ' + (lang() === 'ko' ? item.archetype.ko : item.archetype.en);
    }).join(' · ');
    return [
      t('arch.share.title') + ': ' + top.emoji + ' ' + (lang() === 'ko' ? top.ko : top.en),
      '\u201c' + L(top.tagline) + '\u201d',
      t('arch.share.mix') + ': ' + mix,
      t('arch.share.cta') + ' ' + SITE_URL
    ].join('\n');
  }

  /* ------------------------------------------------------------------------
     Clipboard / share
     ------------------------------------------------------------------------ */

  function fallbackCopy(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-1000px';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      var ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (e) {
      return false;
    }
  }

  function copyText(text, done) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        function () { done(true); },
        function () { done(fallbackCopy(text)); }
      );
    } else {
      done(fallbackCopy(text));
    }
  }

  function setStatus(message) {
    var el = $('arch-share-status');
    if (el) el.textContent = message;
  }

  function copyResult() {
    copyText(shareText(), function (ok) {
      setStatus(ok ? t('arch.ui.copied') : t('arch.ui.copyFailed'));
    });
  }

  function shareResult() {
    var text = shareText();
    if (navigator.share) {
      navigator.share({ title: t('arch.meta.title'), text: text }).then(
        function () { setStatus(t('arch.ui.shareDone')); },
        function (err) {
          if (err && err.name === 'AbortError') return;
          copyText(text, function (ok) {
            setStatus(ok ? t('arch.ui.copied') : t('arch.ui.copyFailed'));
          });
        }
      );
    } else {
      copyText(text, function (ok) {
        setStatus(ok ? t('arch.ui.copied') : t('arch.ui.copyFailed'));
      });
    }
  }

  /* ------------------------------------------------------------------------
     Rendering
     ------------------------------------------------------------------------ */

  var CHECK_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m8.5 12.5 2.5 2.5 4.5-5"/></svg>';

  function renderIntro() {
    var points = ['arch.ui.point1', 'arch.ui.point2', 'arch.ui.point3', 'arch.ui.point4'].map(function (key) {
      return '<li>' + CHECK_ICON + '<span>' + esc(t(key)) + '</span></li>';
    }).join('');
    return (
      '<div class="game-card test-intro">' +
        '<h2>' + esc(t('arch.ui.introTitle')) + '</h2>' +
        '<p>' + esc(t('arch.ui.introP')) + '</p>' +
        '<ul class="test-points">' + points + '</ul>' +
        '<div class="q-actions" style="justify-content:flex-start">' +
          '<button class="btn btn-primary" type="button" id="arch-start">' + esc(t('arch.ui.start')) +
            ' <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>' +
        '</div>' +
        '<p class="result-meta" style="justify-content:flex-start">' + esc(t('arch.ui.disclaimer')) + '</p>' +
      '</div>'
    );
  }

  function renderQuestion() {
    var index = state.step;
    var q = QUESTIONS[index];
    var progress = (index / TEST_SIZE) * 100;
    var options = q.opts.map(function (opt, optIndex) {
      var letter = String.fromCharCode(65 + optIndex);
      var selected = state.answers[index] === optIndex;
      return (
        '<button class="q-option' + (selected ? ' is-selected' : '') + '" type="button" data-arch-option="' + optIndex + '">' +
          '<span class="q-option-badge" aria-hidden="true">' + letter + '</span>' +
          '<span>' + esc(L(opt)) + '</span>' +
        '</button>'
      );
    }).join('');

    var backBtn = index > 0
      ? '<button class="btn btn-ghost btn-sm" type="button" id="arch-back">' + esc(t('arch.ui.back')) + '</button>'
      : '';

    return (
      '<div class="game-card" id="arch-card">' +
        '<div class="game-topbar">' +
          '<span class="game-date">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>' +
            esc(t('arch.ui.questionOf', { n: index + 1 })) +
          '</span>' +
          '<span class="game-badges"><span class="game-badge">' + esc(t('arch.hero.badge2')) + '</span></span>' +
        '</div>' +
        '<div class="progress-track" role="progressbar" aria-label="' + esc(t('arch.ui.progressAria')) + '" aria-valuemin="0" aria-valuemax="7" aria-valuenow="' + (index + 1) + '">' +
          '<div class="progress-fill" style="width:' + progress + '%"></div>' +
        '</div>' +
        '<h2 class="q-text" style="margin-top:18px">' + esc(L(q.q)) + '</h2>' +
        '<div class="q-options" role="group" aria-label="' + esc(t('arch.ui.questionOf', { n: index + 1 })) + '">' + options + '</div>' +
        (index > 0 ? '<div class="q-actions" style="justify-content:space-between">' + backBtn + '<span></span></div>' : '') +
      '</div>'
    );
  }

  function renderResult() {
    var list = ranked();
    var top = list[0].archetype;
    var topItem = list[0];
    var strengths = (lang() === 'ko' ? top.strengths.ko : top.strengths.en).map(function (s) {
      return '<li>' + esc(s) + '</li>';
    }).join('');

    var mixRows = list.slice(0, 3).filter(function (item) {
      return item.score > 0;
    }).map(function (item, idx) {
      var a = item.archetype;
      var fillClass = idx === 0 ? '' : (idx === 1 ? ' mix-fill--accent' : ' mix-fill--green');
      return (
        '<div class="mix-row">' +
          '<span>' + a.emoji + ' ' + esc(lang() === 'ko' ? a.ko : a.en) + '</span>' +
          '<span class="mix-track"><span class="mix-fill' + fillClass + '" style="display:block;width:' + item.pct + '%"></span></span>' +
          '<span class="mix-pct">' + item.pct + '%</span>' +
        '</div>'
      );
    }).join('');

    return (
      '<div class="game-card result-card arch-result" id="arch-result">' +
        '<p class="result-kicker">' + esc(t('arch.ui.resultKicker')) + '</p>' +
        '<div class="arch-emoji" aria-hidden="true">' + top.emoji + '</div>' +
        '<h2 class="arch-name">' + esc(lang() === 'ko' ? top.ko : top.en) + '</h2>' +
        '<p class="arch-tagline">\u201c' + esc(L(top.tagline)) + '\u201d</p>' +
        '<p class="arch-desc">' + esc(L(top.desc)) + '</p>' +
        '<p class="arch-sub">' + esc(t('arch.ui.strengthsTitle')) + '</p>' +
        '<ul class="arch-list">' + strengths + '</ul>' +
        '<div class="arch-watch"><strong>' + esc(t('arch.ui.watchTitle')) + '</strong>' + esc(L(top.watch)) + '</div>' +
        '<div class="arch-habit"><strong>' + esc(t('arch.ui.habitTitle')) + '</strong>' + esc(L(top.habit)) + '</div>' +
        '<p class="arch-sub">' + esc(t('arch.ui.mixTitle')) + '</p>' +
        '<div class="mix-bars">' + mixRows + '</div>' +
        '<div class="share-row">' +
          '<button class="btn btn-primary" type="button" id="arch-copy">' +
            '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>' +
            esc(t('arch.ui.copy')) +
          '</button>' +
          '<button class="btn btn-secondary" type="button" id="arch-share">' +
            '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/></svg>' +
            esc(t('arch.ui.share')) +
          '</button>' +
          '<button class="btn btn-ghost" type="button" id="arch-retake">' + esc(t('arch.ui.retake')) + '</button>' +
        '</div>' +
        '<p class="share-status" id="arch-share-status" role="status" aria-live="polite"></p>' +
        '<p class="result-meta">' + esc(t('arch.ui.disclaimer')) + '</p>' +
        '<div class="q-actions" style="justify-content:center">' +
          '<a class="btn btn-ghost btn-sm" href="daily-finance-quiz.html">' + esc(t('arch.ui.nextQuiz')) +
            ' <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>' +
        '</div>' +
        '<p class="sr-only" data-result="' + esc(top.id) + '">' + esc(topItem.score) + '</p>' +
      '</div>'
    );
  }

  function render() {
    var app = $('archetype-app');
    if (!app) return;
    if (state.phase === 'intro') app.innerHTML = renderIntro();
    else if (state.phase === 'question') app.innerHTML = renderQuestion();
    else app.innerHTML = renderResult();
    bindDynamic();
  }

  function bindDynamic() {
    var app = $('archetype-app');
    if (!app) return;

    var start = $('arch-start');
    if (start) {
      start.addEventListener('click', function () {
        state.phase = 'question';
        state.step = 0;
        state.answers = new Array(TEST_SIZE).fill(null);
        state.resultId = null;
        saveState();
        render();
        scrollToApp();
      });
    }

    Array.prototype.forEach.call(app.querySelectorAll('[data-arch-option]'), function (button) {
      button.addEventListener('click', function () {
        var value = Number(button.getAttribute('data-arch-option'));
        if (!isFinite(value)) return;
        state.answers[state.step] = value;
        if (state.step < TEST_SIZE - 1) {
          state.step += 1;
        } else {
          state.phase = 'result';
          state.resultId = ranked()[0].archetype.id;
        }
        saveState();
        render();
        scrollToApp();
      });
    });

    var back = $('arch-back');
    if (back) {
      back.addEventListener('click', function () {
        if (state.step > 0) {
          state.step -= 1;
          saveState();
          render();
          scrollToApp();
        }
      });
    }

    var copy = $('arch-copy');
    if (copy) copy.addEventListener('click', copyResult);
    var share = $('arch-share');
    if (share) share.addEventListener('click', shareResult);
    var retake = $('arch-retake');
    if (retake) {
      retake.addEventListener('click', function () {
        resetState();
        render();
        scrollToApp();
      });
    }
  }

  function scrollToApp() {
    var app = $('archetype-app');
    if (!app) return;
    var top = app.getBoundingClientRect().top + window.pageYOffset - 90;
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */

  function boot() {
    loadState();
    if (state.phase === 'result' && !state.resultId) {
      state.resultId = ranked()[0].archetype.id;
    }
    render();
    if (window.RPI18N) {
      window.RPI18N.onChange(function () {
        render();
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
