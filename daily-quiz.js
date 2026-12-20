/* ==========================================================================
   RatePuffin — Daily Finance & Logic Quiz
   100% client-side JavaScript. No server, no external API, no AI calls.
   Five questions per day, selected deterministically from the UTC date.
   ========================================================================== */

(function () {
  'use strict';

  var SITE_URL = 'https://starandpine.github.io/daily-finance-quiz.html';
  var QUIZ_PATH = 'daily-finance-quiz.html';
  var STORAGE_PREFIX = 'rp-quiz-';
  var STREAK_KEY = 'rp-quiz-streak';
  var START_UTC = Date.UTC(2026, 11, 20); // Puzzle #1 — 2026-12-20
  var QUIZ_SIZE = 5;

  /* ------------------------------------------------------------------------
     Page strings (static + dynamic)
     ------------------------------------------------------------------------ */

  var STRINGS = {
    'quiz.meta.title': {
      en: 'Daily Finance & Logic Quiz — 5 Questions a Day | RatePuffin',
      ko: '오늘의 금융·논리 퀴즈 — 매일 5문제 | RatePuffin'
    },
    'quiz.crumb': { en: 'Daily Finance & Logic Quiz', ko: '오늘의 금융·논리 퀴즈' },
    'quiz.h1': { en: 'Daily Finance & Logic Quiz', ko: '오늘의 금융·논리 퀴즈' },
    'quiz.h2': { en: "Today's Daily Finance & Logic Quiz", ko: '오늘의 금융·논리 퀴즈' },
    'quiz.lead': {
      en: "Five fresh questions on money, markets and logic — one from each category, every single day. Play in under two minutes, then copy your emoji score grid and challenge a friend.",
      ko: '돈과 시장, 논리에 관한 새로운 5문제가 매일 하나씩 카테고리별로 나옵니다. 2분이면 끝나고, 이모지 점수 그리드를 복사해 친구에게 도전장을 보내 보세요.'
    },
    'quiz.hero.badge1': { en: 'New puzzle every day', ko: '매일 새로운 퍼즐' },
    'quiz.hero.badge2': { en: 'Free · no sign-up', ko: '무료 · 가입 불필요' },
    'quiz.hero.badge3': { en: 'Runs in your browser', ko: '브라우저에서만 실행' },

    // Static guide sections
    'quiz.how.title': { en: 'How the Daily Finance & Logic Quiz works', ko: '오늘의 금융·논리 퀴즈 이용 방법' },
    'quiz.how.p1': {
      en: 'Every day RatePuffin publishes one short puzzle made of five multiple-choice questions. Each question comes from a different category — budgeting, investing, economics, credit and debt, and logic & math — so a single round touches the money skills you actually use in real life.',
      ko: 'RatePuffin은 매일 짧은 객관식 5문제 퍼즐을 하나씩 공개합니다. 각 문제는 예산, 투자, 경제, 신용·부채, 논리·수학 중 서로 다른 카테고리에서 하나씩 나오기 때문에, 한 판만 풀어도 실생활에 쓰이는 돈 감각을 두루 점검할 수 있습니다.'
    },
    'quiz.how.p2': {
      en: 'Pick an answer to see instantly whether you were right and why. When you finish all five, you get a score, a grade and an emoji score grid — five coloured squares, Wordle style — that you can copy to any chat or social post.',
      ko: '답을 고르면 바로 정답 여부와 해설이 나타납니다. 다섯 문제를 모두 마치면 점수와 등급, 그리고 워들 스타일의 컬러 이모지 5칸으로 된 점수 그리드가 나오며, 이를 복사해 채팅이나 SNS에 공유할 수 있습니다.'
    },
    'quiz.how.sameTitle': { en: 'One puzzle a day, the same for everyone', ko: '하루 한 퍼즐, 모두가 같은 문제' },
    'quiz.how.sameP': {
      en: 'Today\u2019s puzzle is chosen from the UTC date (YYYY-MM-DD). The same date always produces the same five questions and the same answer order for every visitor, and the puzzle rolls over at 00:00 UTC (09:00 in Seoul). Yesterday\u2019s questions are never picked again the next day.',
      ko: '오늘의 퍼즐은 UTC 날짜(YYYY-MM-DD)를 기준으로 뽑습니다. 같은 날짜에는 모든 방문자에게 같은 5문제와 같은 보기 순서가 나오며, 퍼즐은 00:00 UTC(서울 기준 오전 9시)에 새로 바뀝니다. 어제 나온 문제는 다음 날 다시 출제되지 않습니다.'
    },
    'quiz.how.catsTitle': { en: 'The five categories', ko: '다섯 가지 카테고리' },
    'quiz.cats.budget': {
      en: 'Budgeting — emergency funds, needs vs wants, saving targets and planning for irregular bills.',
      ko: '예산 — 비상금, 필요와 욕구의 구분, 저축 목표, 비정기 지출 계획.'
    },
    'quiz.cats.invest': {
      en: 'Investing — diversification, index funds, compound interest, inflation and risk.',
      ko: '투자 — 분산 투자, 인덱스 펀드, 복리, 인플레이션, 위험.'
    },
    'quiz.cats.econ': {
      en: 'Economics — GDP, supply and demand, interest rates, currencies and opportunity cost.',
      ko: '경제 — GDP, 수요와 공급, 금리, 환율, 기회비용.'
    },
    'quiz.cats.credit': {
      en: 'Credit & debt — APR, credit scores, minimum payments and smart debt payoff.',
      ko: '신용·부채 — 연이율(APR), 신용점수, 최소 결제, 현명한 부채 상환.'
    },
    'quiz.cats.logic': {
      en: 'Logic & math — sequences, percentages, probability and everyday number sense.',
      ko: '논리·수학 — 수열, 백분율, 확률, 일상적인 수 감각.'
    },
    'quiz.how.gradeTitle': { en: 'Grades and the emoji score grid', ko: '등급과 이모지 점수 그리드' },
    'quiz.how.gradeP': {
      en: 'A green square 🟩 means you answered correctly and a red square 🟥 marks a miss. Your score out of five maps to one of five grades:',
      ko: '초록 사각형 🟩은 정답, 빨간 사각형 🟥은 오답입니다. 5점 만점 점수는 다음 다섯 등급 중 하나에 해당합니다.'
    },
    'quiz.grade5': { en: '🏆 5/5 — Market Master: flawless round.', ko: '🏆 5/5 — 마켓 마스터: 완벽한 한 판.' },
    'quiz.grade4': { en: '📈 4/5 — Sharp Investor: one slip, strong instincts.', ko: '📈 4/5 — 샤프한 투자자: 한 문제만 아쉬운 탄탄한 감각.' },
    'quiz.grade3': { en: '🧭 3/5 — Money Navigator: a solid, balanced result.', ko: '🧭 3/5 — 머니 네비게이터: 균형 잡힌 안정적인 결과.' },
    'quiz.grade2': { en: '🌱 2/5 — Budget Explorer: the basics are taking root.', ko: '🌱 2/5 — 예산 탐험가: 기본기가 뿌리내리는 중.' },
    'quiz.grade1': { en: '🐣 0–1/5 — Curious Rookie: tomorrow is a fresh start.', ko: '🐣 0~1/5 — 호기심 많은 새내기: 내일이 새로운 시작.' },
    'quiz.how.privacyTitle': { en: 'Free, private and open book', ko: '무료, 비공개, 투명한 계산' },
    'quiz.how.privacyP': {
      en: 'The quiz is plain HTML, CSS and JavaScript. There is no server, no database, no AI API and no account: picking the puzzle, checking answers and building the share text all happen on your device. Your answers and streak are kept only in your browser\u2019s local storage so a refresh does not lose your round.',
      ko: '퀴즈는 순수한 HTML, CSS, 자바스크립트로만 동작합니다. 서버도, 데이터베이스도, AI API도, 계정도 없습니다. 문제 선택과 채점, 공유 문구 생성까지 모두 기기 안에서 처리됩니다. 답안과 연속 기록은 새로고침해도 한 판이 사라지지 않도록 브라우저의 로컬 저장소에만 보관됩니다.'
    },
    'quiz.tips.title': { en: 'Four habits for a higher score tomorrow', ko: '내일 점수를 올리는 네 가지 습관' },
    'quiz.tips.1': {
      en: 'Read the whole question before looking at the options — small words like “nominal”, “net” or “simple interest” change the answer.',
      ko: '보기부터 보지 말고 질문을 끝까지 읽으세요. \u2018명목\u2019, \u2018순\u2019, \u2018단리\u2019 같은 작은 단어가 답을 바꿉니다.'
    },
    'quiz.tips.2': {
      en: 'Eliminate two clearly wrong answers first; a four-way guess becomes a coin flip.',
      ko: '명백히 틀린 보기 두 개를 먼저 지우면, 4지선다 추측이 반반 싸움이 됩니다.'
    },
    'quiz.tips.3': {
      en: 'Watch units: percentages vs percentage points, simple vs compound interest, and price vs quantity.',
      ko: '단위를 확인하세요. 퍼센트와 퍼센트포인트, 단리와 복리, 가격과 수량은 다릅니다.'
    },
    'quiz.tips.4': {
      en: 'Learn one concept a day from the explanations — over a month that is thirty money ideas you can actually use.',
      ko: '매일 해설에서 개념 하나씩만 익히세요. 한 달이면 실제로 쓸 수 있는 돈 공부 서른 가지가 됩니다.'
    },

    // FAQ (visible + JSON-LD)
    'quiz.faq.title': { en: 'Frequently asked questions', ko: '자주 묻는 질문' },
    'quiz.faq.q1': { en: 'What is the Daily Finance & Logic Quiz?', ko: '오늘의 금융·논리 퀴즈는 무엇인가요?' },
    'quiz.faq.a1': {
      en: 'It is a free daily five-question multiple-choice quiz from RatePuffin. Each day\u2019s puzzle has one question each on budgeting, investing, economics, credit and debt, and logic & math. It takes about two minutes and ends with a score, a grade and a shareable emoji grid.',
      ko: 'RatePuffin이 매일 제공하는 무료 5문제 객관식 퀴즈입니다. 매일 예산, 투자, 경제, 신용·부채, 논리·수학에서 각각 한 문제씩 출제됩니다. 약 2분이면 끝나고 점수, 등급, 공유 가능한 이모지 그리드가 나옵니다.'
    },
    'quiz.faq.q2': { en: 'How are the five daily questions chosen?', ko: '매일 다섯 문제는 어떻게 정해지나요?' },
    'quiz.faq.a2': {
      en: 'A small deterministic shuffle seeded by the UTC date (YYYY-MM-DD) picks one question from each of the five categories and shuffles their order and answer positions. Everyone who plays on the same UTC date gets the identical puzzle, and the previous day\u2019s questions are excluded.',
      ko: 'UTC 날짜(YYYY-MM-DD)를 시드로 한 결정적 셔플로 다섯 카테고리에서 한 문제씩 고르고, 문제 순서와 보기 위치를 섞습니다. 같은 UTC 날짜에 플레이하는 모든 사람이 똑같은 퍼즐을 받으며, 전날 나온 문제는 제외됩니다.'
    },
    'quiz.faq.q3': { en: 'When does a new quiz appear?', ko: '새 퀴즈는 언제 나타나나요?' },
    'quiz.faq.a3': {
      en: 'A new puzzle unlocks every day at 00:00 UTC — 09:00 Korea Standard Time. The page shows a live countdown to the next puzzle once you finish today\u2019s round.',
      ko: '매일 00:00 UTC, 즉 한국 표준시 오전 9시에 새 퍼즐이 열립니다. 오늘의 한 판을 마치면 다음 퍼즐까지 남은 시간이 실시간으로 표시됩니다.'
    },
    'quiz.faq.q4': { en: 'Is the quiz free, and do I need an account?', ko: '퀴즈는 무료인가요? 계정이 필요한가요?' },
    'quiz.faq.a4': {
      en: 'The quiz is completely free. No sign-up, email address, app install or login is required. The site is supported by advertising, which is why you may see ads on page load.',
      ko: '퀴즈는 완전 무료입니다. 가입, 이메일, 앱 설치, 로그인 모두 필요 없습니다. 사이트는 광고로 운영되므로 페이지를 열 때 광고가 보일 수 있습니다.'
    },
    'quiz.faq.q5': { en: 'Are my answers stored on a server?', ko: '내 답안이 서버에 저장되나요?' },
    'quiz.faq.a5': {
      en: 'No. All quiz logic runs in your browser with local JavaScript, and no answers are transmitted anywhere. Only your browser keeps today\u2019s answers and your streak in local storage so a refresh keeps your progress. Clearing site data erases them.',
      ko: '아니요. 모든 퀴즈 로직은 브라우저의 로컬 자바스크립트로 실행되며 답안은 어디로도 전송되지 않습니다. 새로고침해도 진행 상황이 남도록 오늘의 답안과 연속 기록만 브라우저의 로컬 저장소에 보관되며, 사이트 데이터를 지우면 함께 삭제됩니다.'
    },
    'quiz.faq.q6': { en: 'Can I play previous days\u2019 quizzes?', ko: '지난 날의 퀴즈도 풀 수 있나요?' },
    'quiz.faq.a6': {
      en: 'Only today\u2019s puzzle is playable on the page, because the shared score grid is tied to the date. You can revisit the explanations after finishing, and a new puzzle is waiting every day.',
      ko: '공유용 점수 그리드가 날짜와 연결되어 있어 페이지에서는 오늘의 퍼즐만 풀 수 있습니다. 완료 후에는 전체 해설을 다시 볼 수 있고, 매일 새로운 퍼즐이 기다립니다.'
    },

    // Dynamic UI
    'quiz.ui.puzzle': { en: 'Puzzle #{n}', ko: '{n}번 퍼즐' },
    'quiz.ui.questionOf': { en: 'Question {n} of 5', ko: '5문제 중 {n}번' },
    'quiz.ui.progressAria': { en: 'Quiz progress', ko: '퀴즈 진행률' },
    'quiz.ui.correct': { en: 'Correct!', ko: '정답입니다!' },
    'quiz.ui.wrong': { en: 'Not quite.', ko: '아쉽게 틀렸어요.' },
    'quiz.ui.next': { en: 'Next question', ko: '다음 문제' },
    'quiz.ui.seeResult': { en: 'See my result', ko: '결과 보기' },
    'quiz.ui.resultKicker': { en: 'Today\u2019s result', ko: '오늘의 결과' },
    'quiz.ui.resultLead': { en: 'You scored {score} out of 5', ko: '5문제 중 {score}문제를 맞혔습니다' },
    'quiz.ui.copy': { en: 'Copy Result', ko: '결과 복사' },
    'quiz.ui.share': { en: 'Share', ko: '공유하기' },
    'quiz.ui.copied': { en: 'Result copied to clipboard!', ko: '결과가 클립보드에 복사되었습니다!' },
    'quiz.ui.shareDone': { en: 'Shared!', ko: '공유되었습니다!' },
    'quiz.ui.copyFailed': { en: 'Copy is not available in this browser — select the grid and copy it manually.', ko: '이 브라우저에서는 자동 복사가 되지 않습니다. 그리드를 직접 선택해 복사해 주세요.' },
    'quiz.ui.streak': { en: '🔥 {n}-day streak', ko: '🔥 {n}일 연속' },
    'quiz.ui.nextIn': { en: 'Next puzzle in {time}', ko: '다음 퀴즈까지 {time}' },
    'quiz.ui.newAt': { en: 'New puzzle at 00:00 UTC', ko: '매일 00:00 UTC에 새 문제' },
    'quiz.ui.review': { en: 'Review all answers', ko: '정답과 해설 전체 보기' },
    'quiz.ui.yourAnswer': { en: 'Your answer', ko: '내 답' },
    'quiz.ui.correctAnswer': { en: 'Correct answer', ko: '정답' },
    'quiz.ui.noAnswer': { en: 'Not answered', ko: '답변 안 함' },
    'quiz.ui.why': { en: 'Why', ko: '해설' },
    'quiz.ui.nextTest': { en: 'Next: try the Money Personality Test', ko: '다음: 머니 성향 테스트 해보기' },
    'quiz.ui.related': { en: 'Related free tools', ko: '함께 쓰면 좋은 무료 도구' },
    'quiz.rel.p1': { en: 'Seven quick questions reveal your money personality type.', ko: '7문항으로 알아보는 나의 머니 성향 유형.' },
    'quiz.rel.l1': { en: 'Take the test', ko: '테스트 해보기' },
    'quiz.rel.p2': { en: 'Price your time with tax, expenses and unpaid hours included.', ko: '세금, 경비, 무급 시간까지 반영해 내 시간의 값을 매겨 보세요.' },
    'quiz.rel.l2': { en: 'Open calculator', ko: '계산기 열기' },

    // Share text
    'quiz.share.title': { en: 'RatePuffin Daily Finance Quiz', ko: 'RatePuffin 오늘의 금융·논리 퀴즈' },
    'quiz.share.cta': { en: 'Can you beat my score?', ko: '나보다 높은 점수 나올까요?' },

    // Alt text
    'quiz.alt.correct': { en: 'Correct', ko: '정답' },
    'quiz.alt.wrong': { en: 'Wrong', ko: '오답' }
  };

  if (window.RPI18N) window.RPI18N.register(STRINGS);

  /* ------------------------------------------------------------------------
     Categories, grades, question bank
     ------------------------------------------------------------------------ */

  var CATS = {
    budget: { en: 'Budgeting', ko: '예산' },
    invest: { en: 'Investing', ko: '투자' },
    econ: { en: 'Economics', ko: '경제' },
    credit: { en: 'Credit & Debt', ko: '신용·부채' },
    logic: { en: 'Logic & Math', ko: '논리·수학' }
  };

  var GRADES = [
    { min: 5, emoji: '🏆', en: 'Market Master', ko: '마켓 마스터', note: { en: 'Flawless round — you read the question, checked the units and nailed every explanation.', ko: '완벽한 한 판! 질문과 단위를 꼼꼼히 확인한 실력이 빛났습니다.' } },
    { min: 4, emoji: '📈', en: 'Sharp Investor', ko: '샤프한 투자자', note: { en: 'One slip away from perfect — your money instincts are strong.', ko: '한 문제만 아쉬울 뿐, 돈 감각이 탄탄합니다.' } },
    { min: 3, emoji: '🧭', en: 'Money Navigator', ko: '머니 네비게이터', note: { en: 'A solid, balanced score. Read the explanations to turn three into five.', ko: '안정적이고 균형 잡힌 점수입니다. 해설을 읽으면 3점이 5점이 됩니다.' } },
    { min: 2, emoji: '🌱', en: 'Budget Explorer', ko: '예산 탐험가', note: { en: 'The basics are taking root — come back tomorrow for a fresh five.', ko: '기본기가 뿌리내리는 중입니다. 내일 새로운 5문제로 다시 만나요.' } },
    { min: 0, emoji: '🐣', en: 'Curious Rookie', ko: '호기심 많은 새내기', note: { en: 'Every expert starts somewhere. Read today\u2019s explanations and try again tomorrow.', ko: '누구나 시작은 있습니다. 오늘의 해설을 읽고 내일 다시 도전해요.' } }
  ];

  var QUESTIONS = [
    /* ------------------------------ Budgeting ------------------------------ */
    {
      id: 'b1', cat: 'budget',
      q: { en: 'Which of these is the best first step when you want to build a budget?', ko: '예산을 세울 때 가장 먼저 할 일은 무엇일까요?' },
      opts: [
        { en: 'Track your income and spending for a month', ko: '한 달 동안 수입과 지출을 기록한다' },
        { en: 'Cancel every subscription you have today', ko: '오늘 당장 모든 구독을 해지한다' },
        { en: 'Open five new credit cards', ko: '새 신용카드를 다섯 개 만든다' },
        { en: 'Borrow money to cover next month', ko: '다음 달 생활비를 빌려 온다' }
      ],
      a: 0,
      exp: { en: 'A budget starts with knowing what actually comes in and goes out. Tracking one month gives you real numbers to plan with.', ko: '예산의 출발점은 실제로 들어오고 나가는 돈을 아는 것입니다. 한 달만 기록해도 계획을 세울 실제 숫자가 생깁니다.' }
    },
    {
      id: 'b2', cat: 'budget',
      q: { en: 'The 50/30/20 rule suggests spending 50% on needs, 30% on wants and 20% on…?', ko: '50/30/20 법칙에서 50%는 필요, 30%는 욕구에 쓴다면 나머지 20%는 어디에 쓸까요?' },
      opts: [
        { en: 'Saving and debt repayment', ko: '저축과 부채 상환' },
        { en: 'Entertainment', ko: '엔터테인먼트' },
        { en: 'Groceries', ko: '식료품' },
        { en: 'Taxes', ko: '세금' }
      ],
      a: 0,
      exp: { en: 'The 50/30/20 guideline allocates 50% of after-tax income to needs, 30% to wants and 20% to savings or paying down debt.', ko: '50/30/20 기준은 세후 소득의 50%를 필요, 30%를 욕구, 20%를 저축이나 부채 상환에 배분합니다.' }
    },
    {
      id: 'b3', cat: 'budget',
      q: { en: 'Rent, groceries, utilities and basic insurance are examples of…', ko: '월세, 식료품, 공과금, 기본 보험료는 무엇의 예시일까요?' },
      opts: [
        { en: 'Needs', ko: '필요(니즈)' },
        { en: 'Wants', ko: '욕구(원츠)' },
        { en: 'Luxuries', ko: '사치품' },
        { en: 'Windfalls', ko: '뜻밖의 횡재' }
      ],
      a: 0,
      exp: { en: 'Needs are the essentials you must cover to live and work; wants are things that are nice to have but not required.', ko: '필요는 살고 일하는 데 반드시 있어야 하는 필수 지출이고, 욕구는 있으면 좋지만 없어도 되는 지출입니다.' }
    },
    {
      id: 'b4', cat: 'budget',
      q: { en: 'You get an unexpected $1,000 bonus. Which use best matches an emergency-fund-first approach?', ko: '예상치 못한 1,000달러 보너스를 받았습니다. 비상금을 우선하는 관점에서 가장 알맞은 사용처는?' },
      opts: [
        { en: 'Put it into your emergency fund until you have 3–6 months of expenses', ko: '필요 경비 3~6개월치가 될 때까지 비상금에 넣는다' },
        { en: 'Spend it on a weekend trip before prices rise', ko: '물가가 오르기 전에 주말 여행에 쓴다' },
        { en: 'Use it to double your car payment when you have no emergency savings', ko: '비상금이 없는데도 자동차 할부금을 두 배로 낸다' },
        { en: 'Invest all of it in a single stock', ko: '전부 한 종목 주식에 투자한다' }
      ],
      a: 0,
      exp: { en: 'An emergency fund protects you from high-interest debt when surprises happen. Three to six months of essential expenses is a common target.', ko: '비상금은 예상치 못한 일이 생겼을 때 고금리 부채를 피하게 해 줍니다. 필수 경비의 3~6개월치를 흔히 목표로 삼습니다.' }
    },
    {
      id: 'b5', cat: 'budget',
      q: { en: 'What is an emergency fund for?', ko: '비상금은 무엇을 위한 돈일까요?' },
      opts: [
        { en: 'Covering unexpected essential costs like a car repair or a medical bill', ko: '차 수리나 병원비 같은 예상치 못한 필수 지출을 막기 위해' },
        { en: 'Buying gifts during holiday sales', ko: '연휴 세일 때 선물을 사기 위해' },
        { en: 'Paying for a planned vacation next year', ko: '내년에 계획한 휴가를 가기 위해' },
        { en: 'Daily coffee and snacks', ko: '매일 마시는 커피와 간식값으로' }
      ],
      a: 0,
      exp: { en: 'It is set aside for unplanned essential expenses so you do not have to rely on high-interest debt.', ko: '계획에 없던 필수 지출에 대비해 따로 모아 두는 돈으로, 고금리 빚에 기대지 않게 해 줍니다.' }
    },
    {
      id: 'b6', cat: 'budget',
      q: { en: 'Which expense is most often forgotten when people make a monthly budget?', ko: '사람들이 월 예산을 짤 때 가장 자주 잊는 지출은?' },
      opts: [
        { en: 'Irregular costs such as annual insurance, car maintenance or gifts', ko: '연 보험료, 차량 정비, 선물 같은 비정기 지출' },
        { en: 'Rent', ko: '월세' },
        { en: 'Groceries', ko: '식료품' },
        { en: 'Phone bill', ko: '휴대폰 요금' }
      ],
      a: 0,
      exp: { en: 'Irregular or annual costs slip through monthly budgets. Setting a small amount aside each month for them prevents nasty surprises.', ko: '비정기 지출이나 연 단위 비용은 월 예산에서 빠지기 쉽습니다. 매달 조금씩 따로 모아 두면 갑작스러운 지출을 막을 수 있습니다.' }
    },
    {
      id: 'b7', cat: 'budget',
      q: { en: 'Your income is $3,000 a month and your total spending is $3,250. What does this mean for your budget?', ko: '월 수입이 3,000달러인데 총지출이 3,250달러입니다. 예산 측면에서 어떤 뜻일까요?' },
      opts: [
        { en: 'You have a deficit of $250 a month and need to cut spending or raise income', ko: '매달 250달러 적자이므로 지출을 줄이거나 수입을 늘려야 한다' },
        { en: 'You have a surplus of $250', ko: '250달러 흑자다' },
        { en: 'You are saving 20% of your income', ko: '소득의 20%를 저축하고 있다' },
        { en: 'Nothing — you can spend the difference later', ko: '아무 문제 없다 — 차액은 나중에 쓰면 된다' }
      ],
      a: 0,
      exp: { en: 'Spending more than you earn is a deficit. Over time it has to be covered by savings or borrowing.', ko: '버는 돈보다 많이 쓰면 적자입니다. 시간이 지나면 저축이나 빌린 돈으로 메워야 합니다.' }
    },
    {
      id: 'b8', cat: 'budget',
      q: { en: 'Which is an example of a fixed monthly expense?', ko: '매달 일정한 \u2018고정지출\u2019의 예는 무엇일까요?' },
      opts: [
        { en: 'Rent', ko: '월세' },
        { en: 'Groceries', ko: '식료품' },
        { en: 'Electricity', ko: '전기요금' },
        { en: 'Entertainment', ko: '엔터테인먼트' }
      ],
      a: 0,
      exp: { en: 'Fixed expenses stay roughly the same every month, like rent or a flat subscription. Variable expenses change from month to month.', ko: '고정지출은 월세나 정액 구독처럼 매달 거의 같은 금액이고, 변동지출은 달마다 달라집니다.' }
    },
    {
      id: 'b9', cat: 'budget',
      q: { en: 'What is a sinking fund?', ko: '\u2018싱킹 펀드(sinking fund)\u2019란 무엇일까요?' },
      opts: [
        { en: 'Money set aside in regular small amounts for a known future expense', ko: '앞으로 예정된 지출을 위해 매달 조금씩 모아 두는 돈' },
        { en: 'A savings account with the highest possible risk', ko: '위험이 가장 큰 예금 계좌' },
        { en: 'A loan that grows deeper over time', ko: '시간이 갈수록 커지는 대출' },
        { en: 'A tax you pay when investments lose value', ko: '투자 손실에 대해 내는 세금' }
      ],
      a: 0,
      exp: { en: 'Sinking funds turn big irregular bills — holidays, new tires, annual fees — into predictable monthly amounts.', ko: '싱킹 펀드는 연휴, 타이어 교체, 연회비처럼 큰 비정기 지출을 매달 예측 가능한 금액으로 바꿔 줍니다.' }
    },
    {
      id: 'b10', cat: 'budget',
      q: { en: 'You want to save $1,200 in 12 months. How much do you need to set aside each month (ignoring interest)?', ko: '12개월 동안 1,200달러를 모으려면 매달 얼마를 따로 모아야 할까요? (이자는 무시)' },
      opts: [
        { en: '$100', ko: '100달러' },
        { en: '$12', ko: '12달러' },
        { en: '$120', ko: '120달러' },
        { en: '$1,200', ko: '1,200달러' }
      ],
      a: 0,
      exp: { en: '$1,200 ÷ 12 months = $100 per month.', ko: '1,200달러 ÷ 12개월 = 매달 100달러입니다.' }
    },

    /* ------------------------------ Investing ------------------------------ */
    {
      id: 'i1', cat: 'invest',
      q: { en: 'What is the main idea of diversification?', ko: '분산 투자의 핵심 아이디어는 무엇일까요?' },
      opts: [
        { en: 'Spreading money across many investments so one loss hurts less', ko: '여러 투자처에 나누어 투자해 한 곳의 손실 충격을 줄인다' },
        { en: 'Putting all your money into the best-performing stock', ko: '성과가 가장 좋은 주식 하나에 전부 넣는다' },
        { en: 'Only investing in your employer\u2019s shares', ko: '회사 주식에만 투자한다' },
        { en: 'Selling everything when prices fall', ko: '가격이 떨어지면 전부 판다' }
      ],
      a: 0,
      exp: { en: 'Diversification reduces the impact of any single investment going bad.', ko: '분산 투자는 한 투자처가 잘못됐을 때 전체에 미치는 충격을 줄여 줍니다.' }
    },
    {
      id: 'i2', cat: 'invest',
      q: { en: 'An index fund typically aims to…', ko: '인덱스 펀드의 일반적인 목표는 무엇일까요?' },
      opts: [
        { en: 'Track the performance of a market index such as the S&P 500', ko: 'S&P 500 같은 시장 지수의 성과를 따라간다' },
        { en: 'Guarantee a fixed return every year', ko: '매년 고정 수익을 보장한다' },
        { en: 'Pick only the stocks that will rise next month', ko: '다음 달 오를 주식만 골라 담는다' },
        { en: 'Pay a guaranteed pension', ko: '연금을 보장해 지급한다' }
      ],
      a: 0,
      exp: { en: 'Index funds replicate a market index, giving broad exposure at low cost.', ko: '인덱스 펀드는 시장 지수를 그대로 복제해 낮은 비용으로 폭넓게 분산 투자할 수 있게 합니다.' }
    },
    {
      id: 'i3', cat: 'invest',
      q: { en: 'What does compound interest mean?', ko: '복리(compound interest)란 무엇일까요?' },
      opts: [
        { en: 'Interest earned on both your original money and the interest it has already earned', ko: '원금과 그동안 붙은 이자에 대해서도 이자가 붙는 것' },
        { en: 'Interest paid only once at the end of a loan', ko: '대출 기간 끝에 한 번만 내는 이자' },
        { en: 'A fee banks charge for saving', ko: '은행이 예금에 대해 받는 수수료' },
        { en: 'Interest that never changes', ko: '절대 변하지 않는 이자' }
      ],
      a: 0,
      exp: { en: 'Compounding means returns generate more returns over time — a powerful force over long horizons.', ko: '복리는 수익이 다시 수익을 낳는 구조로, 투자 기간이 길수록 힘이 커집니다.' }
    },
    {
      id: 'i4', cat: 'invest',
      q: { en: 'What is inflation?', ko: '인플레이션이란 무엇일까요?' },
      opts: [
        { en: 'A general rise in prices over time, which reduces purchasing power', ko: '시간이 지나며 전반적인 물가가 올라 화폐의 구매력이 떨어지는 현상' },
        { en: 'A fall in the price of all goods', ko: '모든 상품 가격이 하락하는 현상' },
        { en: 'A type of stock market index', ko: '주식시장 지수의 한 종류' },
        { en: 'A tax on imported goods only', ko: '수입품에만 매기는 세금' }
      ],
      a: 0,
      exp: { en: 'When inflation outpaces your savings rate, your money buys less in the future.', ko: '인플레이션이 저축 이자율보다 빠르면 같은 돈으로 미래에 살 수 있는 것이 줄어듭니다.' }
    },
    {
      id: 'i5', cat: 'invest',
      q: { en: 'Why do many long-term investors keep a mix of stocks and bonds?', ko: '장기 투자자들이 주식과 채권을 함께 보유하는 이유는?' },
      opts: [
        { en: 'Stocks offer growth and bonds can add stability and income', ko: '주식은 성장을, 채권은 안정성과 이자 수익을 더해 주기 때문' },
        { en: 'Bonds always return more than stocks', ko: '채권이 항상 주식보다 수익이 높기 때문' },
        { en: 'Stocks never lose value', ko: '주식은 절대 가치가 떨어지지 않기 때문' },
        { en: 'Mixing them removes all risk', ko: '섞으면 위험이 완전히 사라지기 때문' }
      ],
      a: 0,
      exp: { en: 'Different assets behave differently in different conditions; mixing them balances growth and stability.', ko: '자산마다 상황에 따라 움직임이 달라서, 섞어 두면 성장과 안정의 균형을 잡을 수 있습니다.' }
    },
    {
      id: 'i6', cat: 'invest',
      q: { en: 'What usually happens to the price of an existing bond when market interest rates rise?', ko: '시장 금리가 오르면 이미 발행된 채권의 가격은 보통 어떻게 될까요?' },
      opts: [
        { en: 'Its price falls', ko: '가격이 내려간다' },
        { en: 'Its price rises', ko: '가격이 올라간다' },
        { en: 'Its price stays exactly the same', ko: '가격이 그대로 유지된다' },
        { en: 'It turns into a stock', ko: '주식으로 바뀐다' }
      ],
      a: 0,
      exp: { en: 'Existing bonds with lower coupons look less attractive, so their price falls until their yield matches new rates.', ko: '낮은 이자를 주는 기존 채권은 매력이 떨어져, 수익률이 새 금리 수준과 맞아떨어질 때까지 가격이 하락합니다.' }
    },
    {
      id: 'i7', cat: 'invest',
      q: { en: 'What is an expense ratio for a fund?', ko: '펀드의 \u2018운용보수 비율(expense ratio)\u2019은 무엇일까요?' },
      opts: [
        { en: 'The annual fee a fund charges its investors as a percentage of assets', ko: '펀드가 투자자에게 자산의 일정 비율로 매년 부과하는 수수료' },
        { en: 'The profit the fund made last year', ko: '펀드가 지난해 낸 수익' },
        { en: 'The number of stocks in the fund', ko: '펀드에 담긴 주식의 수' },
        { en: 'A tax on dividends', ko: '배당금에 대한 세금' }
      ],
      a: 0,
      exp: { en: 'Lower expense ratios mean more of your return stays with you over time.', ko: '운용보수가 낮을수록 시간이 지날 때 수익 중 내 몫으로 남는 부분이 커집니다.' }
    },
    {
      id: 'i8', cat: 'invest',
      q: { en: 'Which statement about risk and return is generally true?', ko: '위험과 수익의 관계에 대해 일반적으로 옳은 말은?' },
      opts: [
        { en: 'Higher expected returns usually come with higher risk', ko: '기대 수익이 높을수록 보통 위험도 크다' },
        { en: 'High returns come with no risk if you pick the right stock', ko: '좋은 주식만 고르면 높은 수익에 위험은 없다' },
        { en: 'Low-risk investments always earn the most', ko: '저위험 투자가 항상 가장 많이 번다' },
        { en: 'Risk can be eliminated by checking charts daily', ko: '차트를 매일 보면 위험을 없앨 수 있다' }
      ],
      a: 0,
      exp: { en: 'Investors demand higher expected returns for taking on more uncertainty.', ko: '투자자들은 더 큰 불확실성을 감수하는 대가로 더 높은 기대 수익을 요구합니다.' }
    },
    {
      id: 'i9', cat: 'invest',
      q: { en: 'Why is \u201ctime in the market\u201d often preferred to \u201ctiming the market\u201d?', ko: '\u2018시장 타이밍\u2019보다 \u2018시장에 머무는 시간\u2019이 좋다고 하는 이유는?' },
      opts: [
        { en: 'Staying invested over the long term beats trying to predict the best days to buy and sell', ko: '매수·매도 최적의 날을 예측하려 하기보다 장기간 투자에 머무는 편이 낫기 때문' },
        { en: 'You should only invest at market open', ko: '시장이 열리자마자 투자해야 하기 때문' },
        { en: 'Buying at the top is the safest strategy', ko: '고점에 사는 것이 가장 안전한 전략이기 때문' },
        { en: 'Shopping around for the lowest brokerage fee', ko: '수수료가 가장 낮은 증권사를 찾는 것이 중요하기 때문' }
      ],
      a: 0,
      exp: { en: 'Missing just a few of the best days can sharply reduce long-term returns — and those days are impossible to predict.', ko: '가장 잘 오른 날 며칠만 놓쳐도 장기 수익률이 크게 줄어들 수 있는데, 그런 날은 예측할 수 없습니다.' }
    },
    {
      id: 'i10', cat: 'invest',
      q: { en: 'You invest $1,000 at a 10% annual return compounded yearly. Roughly how much is it worth after 2 years (before inflation and taxes)?', ko: '1,000달러를 연 10% 복리로 투자하면 2년 뒤 얼마가 될까요? (인플레이션·세금 제외)' },
      opts: [
        { en: '$1,210', ko: '1,210달러' },
        { en: '$1,100', ko: '1,100달러' },
        { en: '$1,200', ko: '1,200달러' },
        { en: '$2,000', ko: '2,000달러' }
      ],
      a: 0,
      exp: { en: '$1,000 × 1.10 × 1.10 = $1,210. The extra $10 is interest earned on the first year\u2019s interest.', ko: '1,000 × 1.10 × 1.10 = 1,210달러입니다. 1년 차 이자에 다시 붙은 이자 10달러가 더해진 것입니다.' }
    },

    /* ------------------------------ Economics ------------------------------ */
    {
      id: 'e1', cat: 'econ',
      q: { en: 'What is GDP?', ko: 'GDP란 무엇일까요?' },
      opts: [
        { en: 'The total value of final goods and services produced in a country over a period', ko: '일정 기간 한 나라에서 생산된 최종 재화와 서비스의 총가치' },
        { en: 'The total money a government borrows each year', ko: '정부가 매년 빌리는 돈의 총액' },
        { en: 'The average household\u2019s savings', ko: '가계의 평균 저축액' },
        { en: 'The number of people employed in a country', ko: '취업자 수' }
      ],
      a: 0,
      exp: { en: 'Gross domestic product measures the size and growth of an economy.', ko: '국내총생산(GDP)은 한 경제의 규모와 성장을 보여 주는 지표입니다.' }
    },
    {
      id: 'e2', cat: 'econ',
      q: { en: 'What is the basic law of demand?', ko: '수요의 법칙이란 무엇일까요?' },
      opts: [
        { en: 'As the price of a good rises, quantity demanded tends to fall, all else equal', ko: '다른 조건이 같다면 가격이 오를수록 수요량은 줄어드는 경향이 있다' },
        { en: 'As price rises, demand rises', ko: '가격이 오르면 수요도 늘어난다' },
        { en: 'Price has no effect on demand', ko: '가격은 수요에 영향을 주지 않는다' },
        { en: 'Demand is always equal to supply', ko: '수요는 항상 공급과 같다' }
      ],
      a: 0,
      exp: { en: 'Higher prices reduce quantity demanded, other things being equal.', ko: '다른 조건이 같을 때 가격이 오르면 사람들이 사려는 양은 줄어듭니다.' }
    },
    {
      id: 'e3', cat: 'econ',
      q: { en: 'What is a central bank\u2019s main tool for controlling inflation?', ko: '중앙은행이 인플레이션을 조절하는 대표적인 수단은?' },
      opts: [
        { en: 'Adjusting interest rates', ko: '기준금리 조정' },
        { en: 'Setting the price of groceries', ko: '식료품 가격 지정' },
        { en: 'Choosing which companies can export', ko: '수출 기업 지정' },
        { en: 'Printing more money to spend directly', ko: '직접 쓰기 위해 돈을 더 찍어 내기' }
      ],
      a: 0,
      exp: { en: 'Raising interest rates tends to cool spending and borrowing, which helps bring inflation down.', ko: '금리를 올리면 소비와 대출이 진정되면서 물가 상승 압력이 낮아지는 효과가 있습니다.' }
    },
    {
      id: 'e4', cat: 'econ',
      q: { en: 'If a currency weakens (depreciates) against another currency, what usually happens to imports?', ko: '한 나라 통화가 다른 통화 대비 약해지면(가치 하락) 수입은 보통 어떻게 될까요?' },
      opts: [
        { en: 'Imports become more expensive', ko: '수입품 가격이 비싸진다' },
        { en: 'Imports become cheaper', ko: '수입품 가격이 싸진다' },
        { en: 'Import prices stay unchanged', ko: '수입품 가격은 그대로다' },
        { en: 'All imports stop', ko: '모든 수입이 중단된다' }
      ],
      a: 0,
      exp: { en: 'A weaker currency makes foreign goods cost more in local currency.', ko: '통화 가치가 떨어지면 외국 상품을 사는 데 우리 돈이 더 많이 필요합니다.' }
    },
    {
      id: 'e5', cat: 'econ',
      q: { en: 'What does \u201copportunity cost\u201d mean?', ko: '\u2018기회비용\u2019이란 무엇을 뜻할까요?' },
      opts: [
        { en: 'The value of the next best alternative you give up when making a choice', ko: '어떤 선택을 할 때 포기하는 차선책의 가치' },
        { en: 'The cost of opening a bank account', ko: '은행 계좌를 개설하는 비용' },
        { en: 'A fee for missed payments', ko: '연체에 대한 수수료' },
        { en: 'The total cost of all your options', ko: '모든 선택지의 비용 합계' }
      ],
      a: 0,
      exp: { en: 'Every choice has a trade-off — the value of what you did not choose.', ko: '모든 선택에는 포기한 대안의 가치라는 대가가 따라옵니다.' }
    },
    {
      id: 'e6', cat: 'econ',
      q: { en: 'Prices rise by 3% over a year. What happens to $100 of cash kept under a mattress?', ko: '1년 동안 물가가 3% 올랐습니다. 베개 밑에 넣어 둔 현금 100달러는 어떻게 될까요?' },
      opts: [
        { en: 'It buys about 3% less than it did a year ago', ko: '1년 전보다 약 3% 적게 살 수 있다' },
        { en: 'It grows to $103', ko: '103달러로 늘어난다' },
        { en: 'It buys about 3% more', ko: '약 3% 더 많이 살 수 있다' },
        { en: 'Nothing changes', ko: '아무 변화가 없다' }
      ],
      a: 0,
      exp: { en: '3% inflation reduces purchasing power to roughly $97 worth of last year\u2019s goods.', ko: '3% 인플레이션은 구매력을 약 97달러어치로 줄여, 같은 돈으로 사는 양이 줄어듭니다.' }
    },
    {
      id: 'e7', cat: 'econ',
      q: { en: 'Which of these is an example of a supply shock?', ko: '다음 중 \u2018공급 충격\u2019의 예는 무엇일까요?' },
      opts: [
        { en: 'A sudden disruption that sharply reduces the supply of oil', ko: '석유 공급을 급격히 줄이는 갑작스러운 사태' },
        { en: 'A newspaper survey about shopper moods', ko: '소비자 심리를 조사한 신문 기사' },
        { en: 'A new style of mobile phone', ko: '새로운 디자인의 휴대폰' },
        { en: 'A holiday-season rise in retail sales', ko: '연말 쇼핑 시즌의 소매 판매 증가' }
      ],
      a: 0,
      exp: { en: 'Supply shocks are sudden events that change production costs or availability, such as a war or natural disaster.', ko: '공급 충격은 전쟁이나 자연재해처럼 생산 비용이나 공급 가능성을 갑자기 바꾸는 사건입니다.' }
    },
    {
      id: 'e8', cat: 'econ',
      q: { en: 'What does the unemployment rate measure?', ko: '실업률은 무엇을 측정할까요?' },
      opts: [
        { en: 'The share of the labor force that is without work and actively looking for a job', ko: '일자리가 없고 적극적으로 구직 중인 사람이 노동력에서 차지하는 비율' },
        { en: 'The share of the total population that is retired', ko: '전체 인구 중 은퇴자의 비율' },
        { en: 'The share of workers who dislike their job', ko: '자기 일을 싫어하는 직장인의 비율' },
        { en: 'The number of job openings in the country', ko: '나라 전체의 구인 일자리 수' }
      ],
      a: 0,
      exp: { en: 'It counts people who want to work and are searching for jobs, as a share of the labor force.', ko: '일할 의사가 있고 구직 중인 사람이 노동력에서 차지하는 비율을 뜻합니다.' }
    },
    {
      id: 'e9', cat: 'econ',
      q: { en: 'What is a trade deficit?', ko: '무역 적자란 무엇일까요?' },
      opts: [
        { en: 'When a country imports more goods and services than it exports', ko: '한 나라가 수출하는 것보다 수입하는 재화와 서비스가 많을 때' },
        { en: 'When a country earns more from exports than it spends on imports', ko: '수출로 버는 돈이 수입에 쓰는 돈보다 많을 때' },
        { en: 'When the government runs out of money', ko: '정부의 돈이 바닥났을 때' },
        { en: 'When a country defaults on its debt', ko: '국가가 채무를 갚지 못할 때' }
      ],
      a: 0,
      exp: { en: 'A trade deficit means imports exceed exports.', ko: '무역 적자는 수입이 수출을 웃도는 상태를 말합니다.' }
    },
    {
      id: 'e10', cat: 'econ',
      q: { en: 'If household income rises and the price of a normal good stays the same, what typically happens to demand for that good?', ko: '가계 소득이 늘고 정상재의 가격이 그대로라면 그 재화의 수요는 보통 어떻게 될까요?' },
      opts: [
        { en: 'Demand increases', ko: '수요가 늘어난다' },
        { en: 'Demand decreases', ko: '수요가 줄어든다' },
        { en: 'Demand stays exactly the same', ko: '수요가 그대로다' },
        { en: 'Supply increases', ko: '공급이 늘어난다' }
      ],
      a: 0,
      exp: { en: 'For normal goods, higher income means more demand at each price.', ko: '정상재는 소득이 늘면 같은 가격에서도 더 많이 찾게 됩니다.' }
    },

    /* ---------------------------- Credit & debt ---------------------------- */
    {
      id: 'c1', cat: 'credit',
      q: { en: 'What does APR stand for?', ko: 'APR은 무엇의 약자일까요?' },
      opts: [
        { en: 'Annual Percentage Rate', ko: '연간 백분율 이율(Annual Percentage Rate)' },
        { en: 'Average Payment Reduction', ko: '평균 상환 감면액(Average Payment Reduction)' },
        { en: 'Annual Principal Refund', ko: '연간 원금 환급(Annual Principal Refund)' },
        { en: 'Automatic Payment Record', ko: '자동 결제 기록(Automatic Payment Record)' }
      ],
      a: 0,
      exp: { en: 'APR expresses the yearly cost of borrowing, including interest and some fees.', ko: 'APR은 이자와 일부 수수료를 포함해 빌린 돈의 연간 비용을 나타냅니다.' }
    },
    {
      id: 'c2', cat: 'credit',
      q: { en: 'Why do credit scores matter?', ko: '신용점수가 중요한 이유는 무엇일까요?' },
      opts: [
        { en: 'A higher score can lead to lower interest rates and better loan or card offers', ko: '점수가 높을수록 더 낮은 금리와 더 좋은 대출·카드 조건을 받을 수 있다' },
        { en: 'They determine your salary', ko: '신용점수가 연봉을 정한다' },
        { en: 'They are set by the government from health records', ko: '정부가 건강 기록으로 정한다' },
        { en: 'They only matter for buying a house', ko: '집을 살 때만 중요하다' }
      ],
      a: 0,
      exp: { en: 'Lenders use scores to judge risk; better scores typically mean cheaper borrowing.', ko: '대출기관은 점수로 위험을 판단하므로, 점수가 좋을수록 빌리는 비용이 낮아지는 경우가 많습니다.' }
    },
    {
      id: 'c3', cat: 'credit',
      q: { en: 'Paying only the minimum on a credit card typically means…', ko: '신용카드 최소 결제액만 내면 보통 어떻게 될까요?' },
      opts: [
        { en: 'The balance takes much longer and costs more in interest', ko: '잔액을 갚는 데 훨씬 오래 걸리고 이자가 더 많이 붙는다' },
        { en: 'The balance is paid off in full', ko: '잔액이 전액 청산된다' },
        { en: 'You avoid all interest charges', ko: '이자를 한 푼도 내지 않는다' },
        { en: 'Your credit score automatically rises', ko: '신용점수가 저절로 오른다' }
      ],
      a: 0,
      exp: { en: 'Minimum payments are usually small, so the remaining balance keeps accruing interest.', ko: '최소 결제액은 보통 작기 때문에 남은 잔액에 계속 이자가 붙습니다.' }
    },
    {
      id: 'c4', cat: 'credit',
      q: { en: 'What is \u201cgood debt\u201d often considered to be?', ko: '흔히 말하는 \u2018좋은 부채\u2019는 어떤 것일까요?' },
      opts: [
        { en: 'Borrowing that can build future value or income, such as an affordable education or home loan within your means', ko: '감당 가능한 학비나 주택 담보대출처럼 미래 가치나 소득을 키울 수 있는 빌린 돈' },
        { en: 'Borrowing for a luxury handbag', ko: '명품 가방을 사기 위한 대출' },
        { en: 'Paying only interest on a loan', ko: '대출 이자만 내는 것' },
        { en: 'Any loan with a high interest rate', ko: '금리가 높은 대출이라면 무엇이든' }
      ],
      a: 0,
      exp: { en: 'Debt that funds something creating value or income can be reasonable; spending debt for consumption is usually \u201cbad debt\u201d.', ko: '가치나 소득을 만드는 일에 쓰는 부채는 합리적일 수 있지만, 소비를 위한 부채는 보통 \u2018나쁜 부채\u2019로 봅니다.' }
    },
    {
      id: 'c5', cat: 'credit',
      q: { en: 'What is a credit utilization ratio?', ko: '신용카드 사용률(credit utilization ratio)이란 무엇일까요?' },
      opts: [
        { en: 'The share of your available credit that you are using', ko: '사용 가능한 신용 한도 중 실제로 쓰고 있는 비율' },
        { en: 'The number of credit cards you own', ko: '보유한 신용카드 개수' },
        { en: 'The total amount of cash in your bank account', ko: '은행 계좌의 예금 잔액' },
        { en: 'Your monthly income divided by your rent', ko: '월소득을 월세로 나눈 값' }
      ],
      a: 0,
      exp: { en: 'Using a smaller share of your available credit (many suggest under 30%) typically helps your credit score.', ko: '신용 한도 중 쓰는 비율이 낮을수록(흔히 30% 미만을 권합니다) 신용점수에 유리합니다.' }
    },
    {
      id: 'c6', cat: 'credit',
      q: { en: 'Which order saves the most interest when paying off several debts with different rates?', ko: '금리가 다른 여러 부채를 갚을 때 이자를 가장 많이 아끼는 순서는?' },
      opts: [
        { en: 'Pay off the highest-interest debt first', ko: '금리가 가장 높은 부채부터 갚는다' },
        { en: 'Pay the lowest-interest debt first', ko: '금리가 가장 낮은 부채부터 갚는다' },
        { en: 'Pay only the minimum on everything', ko: '모두 최소 금액만 낸다' },
        { en: 'Take a new loan and pay nothing', ko: '새 대출을 받아 아무것도 갚지 않는다' }
      ],
      a: 0,
      exp: { en: 'This is the \u201cavalanche\u201d method — targeting the highest APR minimizes total interest cost.', ko: '이른바 \u2018눈사태(avalanche)\u2019 방식으로, 금리가 가장 높은 부채를 먼저 갚으면 총 이자 비용이 가장 적습니다.' }
    },
    {
      id: 'c7', cat: 'credit',
      q: { en: 'What is the \u201csnowball\u201d debt payoff method?', ko: '\u2018눈덩이(snowball)\u2019 부채 상환법이란 무엇일까요?' },
      opts: [
        { en: 'Paying the smallest balances first for quick wins, then rolling the payment to the next debt', ko: '규모가 작은 빚부터 갚아 성취감을 얻고, 그 상환액을 다음 빚에 이어 붙이는 방식' },
        { en: 'Making only minimum payments', ko: '최소 금액만 내는 것' },
        { en: 'Borrowing more each month', ko: '매달 더 많이 빌리는 것' },
        { en: 'Moving debts to a card with a higher rate', ko: '더 높은 금리의 카드로 옮기는 것' }
      ],
      a: 0,
      exp: { en: 'The snowball method builds momentum by clearing small debts first; it may cost slightly more interest than avalanche.', ko: '눈덩이 방식은 작은 빚을 먼저 갚아 동기를 높입니다. 눈사태 방식보다 이자가 조금 더 들 수는 있습니다.' }
    },
    {
      id: 'c8', cat: 'credit',
      q: { en: 'What is a predatory loan usually characterized by?', ko: '\u2018약탈적 대출(predatory loan)\u2019의 특징은 무엇일까요?' },
      opts: [
        { en: 'Very high fees and interest rates with terms that are hard to understand', ko: '이해하기 어려운 조건과 터무니없이 높은 수수료·이자' },
        { en: 'Low interest and clear terms', ko: '낮은 이자와 명확한 조건' },
        { en: 'A loan offered by a credit union', ko: '신용협동조합이 내주는 대출' },
        { en: 'A government bond', ko: '국채' }
      ],
      a: 0,
      exp: { en: 'Predatory loans trap borrowers in a cycle of expensive debt.', ko: '약탈적 대출은 차용자를 고비용 부채의 악순환에 가두는 것이 특징입니다.' }
    },
    {
      id: 'c9', cat: 'credit',
      q: { en: 'If you borrow $1,000 at 20% annual simple interest for one year, how much interest do you pay?', ko: '1,000달러를 연 20% 단리로 1년간 빌리면 이자는 얼마일까요?' },
      opts: [
        { en: '$200', ko: '200달러' },
        { en: '$20', ko: '20달러' },
        { en: '$220', ko: '220달러' },
        { en: '$1,200', ko: '1,200달러' }
      ],
      a: 0,
      exp: { en: '$1,000 × 20% = $200 of interest.', ko: '1,000달러 × 20% = 이자 200달러입니다.' }
    },
    {
      id: 'c10', cat: 'credit',
      q: { en: 'What happens to your credit score if you miss a payment?', ko: '결제일을 넘기면 신용점수는 어떻게 될까요?' },
      opts: [
        { en: 'It can drop, because payment history is a major factor in credit scores', ko: '상환 이력이 신용점수의 핵심 요소이므로 떨어질 수 있다' },
        { en: 'It never changes', ko: '절대 변하지 않는다' },
        { en: 'It rises because you spent less', ko: '덜 썼으므로 오른다' },
        { en: 'It only affects your bank balance, not your score', ko: '통장 잔액에만 영향 주고 점수와는 무관하다' }
      ],
      a: 0,
      exp: { en: 'Payment history is one of the biggest influences on credit scores.', ko: '결제 이력은 신용점수에 가장 큰 영향을 주는 항목 중 하나입니다.' }
    },

    /* ---------------------------- Logic & math ----------------------------- */
    {
      id: 'l1', cat: 'logic',
      q: { en: 'What comes next in the sequence: 2, 4, 8, 16, __?', ko: '다음 수열에서 빈칸에 들어갈 수는? 2, 4, 8, 16, __' },
      opts: [
        { en: '32', ko: '32' },
        { en: '20', ko: '20' },
        { en: '24', ko: '24' },
        { en: '64', ko: '64' }
      ],
      a: 0,
      exp: { en: 'Each number doubles: 16 × 2 = 32.', ko: '각 수는 앞 수의 두 배입니다. 16 × 2 = 32.' }
    },
    {
      id: 'l2', cat: 'logic',
      q: { en: 'A jacket costs $80 and is on sale for 25% off. What is the sale price?', ko: '80달러짜리 재킷이 25% 할인 중입니다. 판매 가격은?' },
      opts: [
        { en: '$60', ko: '60달러' },
        { en: '$55', ko: '55달러' },
        { en: '$65', ko: '65달러' },
        { en: '$75', ko: '75달러' }
      ],
      a: 0,
      exp: { en: '25% of $80 is $20, so $80 − $20 = $60.', ko: '80달러의 25%는 20달러이므로 80 − 20 = 60달러입니다.' }
    },
    {
      id: 'l3', cat: 'logic',
      q: { en: 'A store raises a price by 10% and then cuts it by 10%. The final price compared with the original is…', ko: '가게가 가격을 10% 올린 뒤 10% 내렸습니다. 원래 가격과 비교한 최종 가격은?' },
      opts: [
        { en: '1% lower', ko: '1% 더 낮다' },
        { en: 'Exactly the same', ko: '정확히 같다' },
        { en: '10% higher', ko: '10% 더 높다' },
        { en: '1% higher', ko: '1% 더 높다' }
      ],
      a: 0,
      exp: { en: '$100 × 1.10 × 0.90 = $99, which is 1% below $100.', ko: '100달러 × 1.10 × 0.90 = 99달러로, 100달러보다 1% 낮습니다.' }
    },
    {
      id: 'l4', cat: 'logic',
      q: { en: 'You flip a fair coin twice. What is the probability of getting heads both times?', ko: '공정한 동전을 두 번 던져 두 번 모두 앞면이 나올 확률은?' },
      opts: [
        { en: '1/4', ko: '1/4' },
        { en: '1/2', ko: '1/2' },
        { en: '1/3', ko: '1/3' },
        { en: '3/4', ko: '3/4' }
      ],
      a: 0,
      exp: { en: 'The flips are independent: 1/2 × 1/2 = 1/4.', ko: '두 번의 던지기는 독립이므로 1/2 × 1/2 = 1/4입니다.' }
    },
    {
      id: 'l5', cat: 'logic',
      q: { en: 'If 3 notebooks cost $4.50, how much do 5 notebooks cost at the same price each?', ko: '공책 3권이 4.50달러라면, 같은 가격으로 5권은 얼마일까요?' },
      opts: [
        { en: '$7.50', ko: '7.50달러' },
        { en: '$6.50', ko: '6.50달러' },
        { en: '$9.00', ko: '9.00달러' },
        { en: '$7.00', ko: '7.00달러' }
      ],
      a: 0,
      exp: { en: '$4.50 ÷ 3 = $1.50 each; 5 × $1.50 = $7.50.', ko: '4.50 ÷ 3 = 권당 1.50달러, 5 × 1.50 = 7.50달러입니다.' }
    },
    {
      id: 'l6', cat: 'logic',
      q: { en: 'A car travels 150 km in 2 hours. What is its average speed?', ko: '자동차가 2시간 동안 150km를 달렸습니다. 평균 속력은?' },
      opts: [
        { en: '75 km/h', ko: '시속 75km' },
        { en: '300 km/h', ko: '시속 300km' },
        { en: '60 km/h', ko: '시속 60km' },
        { en: '150 km/h', ko: '시속 150km' }
      ],
      a: 0,
      exp: { en: '150 km ÷ 2 hours = 75 km/h.', ko: '150km ÷ 2시간 = 시속 75km입니다.' }
    },
    {
      id: 'l7', cat: 'logic',
      q: { en: 'Which number is the odd one out: 9, 16, 25, 28, 36?', ko: '다음 중 나머지와 다른 하나는? 9, 16, 25, 28, 36' },
      opts: [
        { en: '28', ko: '28' },
        { en: '9', ko: '9' },
        { en: '16', ko: '16' },
        { en: '36', ko: '36' }
      ],
      a: 0,
      exp: { en: '9, 16, 25 and 36 are perfect squares (3², 4², 5², 6²); 28 is not.', ko: '9, 16, 25, 36은 제곱수(3², 4², 5², 6²)이지만 28은 아닙니다.' }
    },
    {
      id: 'l8', cat: 'logic',
      q: { en: 'If today is Wednesday, what day will it be in 100 days?', ko: '오늘이 수요일이라면 100일 뒤는 무슨 요일일까요?' },
      opts: [
        { en: 'Friday', ko: '금요일' },
        { en: 'Thursday', ko: '목요일' },
        { en: 'Saturday', ko: '토요일' },
        { en: 'Monday', ko: '월요일' }
      ],
      a: 0,
      exp: { en: '100 ÷ 7 = 14 weeks and 2 days; Wednesday + 2 days = Friday.', ko: '100 ÷ 7 = 14주하고 2일, 수요일에서 이틀 뒤는 금요일입니다.' }
    },
    {
      id: 'l9', cat: 'logic',
      q: { en: 'A savings account doubles your money every 10 years. How many times will it multiply in 30 years?', ko: '예금이 10년마다 두 배가 됩니다. 30년 뒤에는 처음의 몇 배가 될까요?' },
      opts: [
        { en: '8 times', ko: '8배' },
        { en: '3 times', ko: '3배' },
        { en: '6 times', ko: '6배' },
        { en: '30 times', ko: '30배' }
      ],
      a: 0,
      exp: { en: '30 years is three doubling periods: 2 × 2 × 2 = 8.', ko: '30년은 두 배가 되는 기간이 세 번이므로 2 × 2 × 2 = 8배입니다.' }
    },
    {
      id: 'l10', cat: 'logic',
      q: { en: 'What is 15% of 200?', ko: '200의 15%는 얼마일까요?' },
      opts: [
        { en: '30', ko: '30' },
        { en: '15', ko: '15' },
        { en: '20', ko: '20' },
        { en: '40', ko: '40' }
      ],
      a: 0,
      exp: { en: '10% of 200 is 20 and 5% is 10, so 15% is 30.', ko: '200의 10%는 20, 5%는 10이므로 15%는 30입니다.' }
    }
  ];

  /* ------------------------------------------------------------------------
     Small helpers
     ------------------------------------------------------------------------ */

  function t(key, vars) {
    if (window.RPI18N) return window.RPI18N.t(key, vars);
    return '';
  }

  function lang() {
    return window.RPI18N ? window.RPI18N.getLang() : 'en';
  }

  function pick(obj) {
    return obj ? obj[lang()] || obj.en : '';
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
     Deterministic daily selection (UTC date)
     ------------------------------------------------------------------------ */

  function xmur3(str) {
    var h = 1779033703 ^ str.length;
    for (var i = 0; i < str.length; i++) {
      h = Math.imul(h ^ str.charCodeAt(i), 3432918353);
      h = (h << 13) | (h >>> 19);
    }
    return function () {
      h = Math.imul(h ^ (h >>> 16), 2246822507);
      h = Math.imul(h ^ (h >>> 13), 3266489909);
      h ^= h >>> 16;
      return h >>> 0;
    };
  }

  function mulberry32(a) {
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function rngFor(seedStr) {
    var seed = xmur3(seedStr);
    return mulberry32(seed());
  }

  function dateKeyOf(date) {
    var y = date.getUTCFullYear();
    var m = String(date.getUTCMonth() + 1).padStart(2, '0');
    var d = String(date.getUTCDate()).padStart(2, '0');
    return y + '-' + m + '-' + d;
  }

  function todayUTC() {
    var now = new Date();
    return new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
  }

  function prevDateKey(key) {
    var d = new Date(key + 'T00:00:00Z');
    d.setUTCDate(d.getUTCDate() - 1);
    return dateKeyOf(d);
  }

  function puzzleNumber(date) {
    var diff = Math.round((Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()) - START_UTC) / 86400000);
    return diff + 1;
  }

  function formatDate(date) {
    try {
      return new Intl.DateTimeFormat(lang() === 'ko' ? 'ko-KR' : 'en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        timeZone: 'UTC'
      }).format(date);
    } catch (e) {
      return dateKeyOf(date);
    }
  }

  function pickForCategory(cat, key) {
    var pool = QUESTIONS.filter(function (q) {
      return q.cat === cat;
    });
    var prevKey = prevDateKey(key);
    var prevRandom = rngFor('rp-daily-' + prevKey + '-' + cat);
    var prevIdx = Math.floor(prevRandom() * pool.length);
    var pool2 = pool.length > 1
      ? pool.filter(function (_, index) {
          return index !== prevIdx;
        })
      : pool;
    var rand = rngFor('rp-daily-' + key + '-' + cat);
    return pool2[Math.floor(rand() * pool2.length)];
  }

  function buildPuzzle(key) {
    var cats = Object.keys(CATS);
    var picked = cats.map(function (cat) {
      return pickForCategory(cat, key);
    });

    // Shuffle question order deterministically for the day
    var orderRand = rngFor('rp-daily-order-' + key);
    for (var i = picked.length - 1; i > 0; i--) {
      var j = Math.floor(orderRand() * (i + 1));
      var tmp = picked[i];
      picked[i] = picked[j];
      picked[j] = tmp;
    }

    return picked.map(function (q) {
      var optionRand = rngFor('rp-opt-' + key + '-' + q.id);
      var order = q.opts.map(function (_, index) {
        return index;
      });
      for (var k = order.length - 1; k > 0; k--) {
        var m = Math.floor(optionRand() * (k + 1));
        var swap = order[k];
        order[k] = order[m];
        order[m] = swap;
      }
      return { q: q, order: order };
    });
  }

  /* ------------------------------------------------------------------------
     State & storage (local only)
     ------------------------------------------------------------------------ */

  var today = todayUTC();
  var dateKey = dateKeyOf(today);
  var puzzleNo = puzzleNumber(today);
  var puzzle = buildPuzzle(dateKey);
  var state = { step: 0, answers: [], done: false };
  var countdownTimer = null;

  function loadState() {
    state = { step: 0, answers: new Array(QUIZ_SIZE).fill(null), done: false };
    try {
      var raw = localStorage.getItem(STORAGE_KEY());
      if (!raw) return;
      var saved = JSON.parse(raw);
      if (!saved || !Array.isArray(saved.answers) || saved.answers.length !== QUIZ_SIZE) return;
      var valid = saved.answers.every(function (v) {
        return v === null || (typeof v === 'number' && v >= 0 && v < 4);
      });
      if (!valid) return;
      state.answers = saved.answers;
      state.done = !!saved.done || saved.answers.every(function (v) { return v !== null; });
      state.step = Math.max(0, Math.min(QUIZ_SIZE - 1, Number(saved.step) || 0));
      if (state.done) state.step = QUIZ_SIZE - 1;
    } catch (e) {}
  }

  function STORAGE_KEY() {
    return STORAGE_PREFIX + dateKey;
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY(), JSON.stringify(state));
    } catch (e) {}
  }

  function readStreak() {
    try {
      var rec = JSON.parse(localStorage.getItem(STREAK_KEY) || 'null');
      if (!rec || typeof rec.count !== 'number' || typeof rec.last !== 'string') return { count: 0, last: '' };
      return rec;
    } catch (e) {
      return { count: 0, last: '' };
    }
  }

  function currentStreak() {
    var rec = readStreak();
    if (rec.last === dateKey || rec.last === prevDateKey(dateKey)) return rec.count;
    return 0;
  }

  function recordTodayStreak() {
    var rec = readStreak();
    if (rec.last === dateKey) return rec.count;
    var count = rec.last === prevDateKey(dateKey) ? rec.count + 1 : 1;
    try {
      localStorage.setItem(STREAK_KEY, JSON.stringify({ last: dateKey, count: count }));
    } catch (e) {}
    return count;
  }

  /* ------------------------------------------------------------------------
     Result computations
     ------------------------------------------------------------------------ */

  function gradeFor(score) {
    for (var i = 0; i < GRADES.length; i++) {
      if (score >= GRADES[i].min) return GRADES[i];
    }
    return GRADES[GRADES.length - 1];
  }

  function scoreNow() {
    var score = 0;
    puzzle.forEach(function (item, index) {
      if (state.answers[index] === item.q.a) score += 1;
    });
    return score;
  }

  function gridText() {
    return puzzle.map(function (item, index) {
      return state.answers[index] === item.q.a ? '🟩' : '🟥';
    }).join('');
  }

  function buildShareText() {
    var score = scoreNow();
    var grade = gradeFor(score);
    var title = t('quiz.share.title');
    var cta = t('quiz.share.cta');
    return [
      title + ' — #' + puzzleNo + ' · ' + formatDate(today),
      gridText() + ' ' + score + '/5 · ' + grade.emoji + ' ' + grade[lang()],
      cta + ' ' + SITE_URL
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
    var el = $('quiz-share-status');
    if (el) el.textContent = message;
  }

  function copyResult() {
    copyText(buildShareText(), function (ok) {
      setStatus(ok ? t('quiz.ui.copied') : t('quiz.ui.copyFailed'));
    });
  }

  function shareResult() {
    var text = buildShareText();
    if (navigator.share) {
      navigator.share({ title: t('quiz.meta.title'), text: text }).then(
        function () { setStatus(t('quiz.ui.shareDone')); },
        function (err) {
          if (err && err.name === 'AbortError') return;
          copyText(text, function (ok) {
            setStatus(ok ? t('quiz.ui.copied') : t('quiz.ui.copyFailed'));
          });
        }
      );
    } else {
      copyText(text, function (ok) {
        setStatus(ok ? t('quiz.ui.copied') : t('quiz.ui.copyFailed'));
      });
    }
  }

  /* ------------------------------------------------------------------------
     Rendering
     ------------------------------------------------------------------------ */

  function topbarHtml() {
    var streak = currentStreak();
    var streakBadge = streak > 0
      ? '<span class="game-badge game-badge--warm">' + esc(t('quiz.ui.streak', { n: streak })) + '</span>'
      : '';
    return (
      '<div class="game-topbar">' +
        '<span class="game-date">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 11h18"/></svg>' +
          esc(formatDate(today)) + ' · ' + esc(t('quiz.ui.puzzle', { n: puzzleNo })) +
        '</span>' +
        '<span class="game-badges">' + streakBadge + '</span>' +
      '</div>'
    );
  }

  function countdownText() {
    var now = new Date();
    var next = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1);
    var diff = Math.max(0, next - now.getTime());
    var totalSec = Math.floor(diff / 1000);
    var h = Math.floor(totalSec / 3600);
    var m = Math.floor((totalSec % 3600) / 60);
    var s = totalSec % 60;
    var pad = function (n) { return String(n).padStart(2, '0'); };
    if (lang() === 'ko') return h + '시간 ' + pad(m) + '분 ' + pad(s) + '초';
    return (h > 0 ? h + 'h ' : '') + pad(m) + 'm ' + pad(s) + 's';
  }

  function startCountdown() {
    if (countdownTimer) window.clearInterval(countdownTimer);
    var tick = function () {
      var el = $('quiz-countdown');
      if (!el) {
        if (countdownTimer) window.clearInterval(countdownTimer);
        countdownTimer = null;
        return;
      }
      el.textContent = t('quiz.ui.nextIn', { time: countdownText() });
    };
    tick();
    countdownTimer = window.setInterval(tick, 1000);
  }

  function renderQuestion() {
    var index = state.step;
    var item = puzzle[index];
    var q = item.q;
    var chosen = state.answers[index];
    var answered = chosen !== null;
    var score = scoreNow();
    var progress = (index / QUIZ_SIZE) * 100;
    if (answered) progress = ((index + 1) / QUIZ_SIZE) * 100;

    var optionsHtml = item.order.map(function (origIndex, displayIndex) {
      var letter = String.fromCharCode(65 + displayIndex);
      var isCorrect = origIndex === q.a;
      var cls = 'q-option';
      if (answered) {
        if (isCorrect) cls += ' is-correct';
        else if (origIndex === chosen) cls += ' is-wrong';
        else cls += ' is-dimmed';
      }
      var badge = answered && isCorrect ? '✓' : (answered && origIndex === chosen ? '✕' : letter);
      return (
        '<button class="' + cls + '" type="button" data-option="' + origIndex + '"' + (answered ? ' disabled' : '') + '>' +
          '<span class="q-option-badge" aria-hidden="true">' + badge + '</span>' +
          '<span>' + esc(q.opts[origIndex][lang()] || q.opts[origIndex].en) + '</span>' +
        '</button>'
      );
    }).join('');

    var feedbackHtml = '';
    if (answered) {
      var correct = chosen === q.a;
      var correctText = q.opts[q.a][lang()] || q.opts[q.a].en;
      feedbackHtml =
        '<div class="q-feedback ' + (correct ? 'is-correct' : 'is-wrong') + '" role="status" aria-live="polite">' +
          '<p class="q-feedback-title">' + (correct ? '✅ ' + esc(t('quiz.ui.correct')) : '❌ ' + esc(t('quiz.ui.wrong')) + ' <span style="font-weight:600">' + esc(t('quiz.ui.correctAnswer')) + ': ' + esc(correctText) + '</span>') + '</p>' +
          '<p>' + esc(q.exp[lang()] || q.exp.en) + '</p>' +
        '</div>';
    }

    var nextLabel = index === QUIZ_SIZE - 1 ? t('quiz.ui.seeResult') : t('quiz.ui.next');
    var actionsHtml = answered
      ? '<div class="q-actions"><button class="btn btn-primary" type="button" id="quiz-next">' + esc(nextLabel) +
        ' <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button></div>'
      : '';

    return (
      '<div class="game-card" id="quiz-card">' +
        topbarHtml() +
        '<div class="progress-track" role="progressbar" aria-label="' + esc(t('quiz.ui.progressAria')) + '" aria-valuemin="0" aria-valuemax="5" aria-valuenow="' + (answered ? index + 1 : index) + '">' +
          '<div class="progress-fill" style="width:' + progress + '%"></div>' +
        '</div>' +
        '<div class="quiz-step-meta">' +
          '<span>' + esc(t('quiz.ui.questionOf', { n: index + 1 })) + '</span>' +
          '<span class="q-cat">' + esc(CATS[q.cat][lang()] || CATS[q.cat].en) + '</span>' +
        '</div>' +
        '<h2 class="q-text">' + esc(q.q[lang()] || q.q.en) + '</h2>' +
        '<div class="q-options" role="group" aria-label="' + esc(t('quiz.ui.questionOf', { n: index + 1 })) + '">' + optionsHtml + '</div>' +
        feedbackHtml +
        actionsHtml +
      '</div>'
    );
  }

  function renderResult() {
    var score = scoreNow();
    var grade = gradeFor(score);
    var grid = gridText();
    var streak = recordTodayStreak();
    var gridAria = '';
    puzzle.forEach(function (item, index) {
      gridAria += (state.answers[index] === item.q.a ? t('quiz.alt.correct') : t('quiz.alt.wrong')) + (index < QUIZ_SIZE - 1 ? ', ' : '');
    });

    var reviewHtml = puzzle.map(function (item, index) {
      var q = item.q;
      var chosen = state.answers[index];
      var right = chosen === q.a;
      var yourAnswer = chosen === null ? t('quiz.ui.noAnswer') : (q.opts[chosen][lang()] || q.opts[chosen].en);
      var correctAnswer = q.opts[q.a][lang()] || q.opts[q.a].en;
      return (
        '<div class="review-item ' + (right ? 'is-right' : 'is-miss') + '">' +
          '<span class="q-cat">' + esc(CATS[q.cat][lang()] || CATS[q.cat].en) + '</span>' +
          '<h4>' + (index + 1) + '. ' + esc(q.q[lang()] || q.q.en) + '</h4>' +
          '<p class="review-answer">' + (right ? '✅ ' : '❌ ') + esc(t('quiz.ui.correctAnswer')) + ': ' + esc(correctAnswer) + '</p>' +
          '<p>' + esc(t('quiz.ui.yourAnswer')) + ': ' + esc(yourAnswer) + '</p>' +
          '<p><strong>' + esc(t('quiz.ui.why')) + ':</strong> ' + esc(q.exp[lang()] || q.exp.en) + '</p>' +
        '</div>'
      );
    }).join('');

    return (
      '<div class="game-card result-card" id="quiz-result">' +
        topbarHtml() +
        '<p class="result-kicker">' + esc(t('quiz.ui.resultKicker')) + ' · #' + puzzleNo + '</p>' +
        '<div class="result-score">' + score + '<small>/5</small></div>' +
        '<p class="result-note">' + esc(t('quiz.ui.resultLead', { score: score })) + '</p>' +
        '<div class="result-grade">' + grade.emoji + ' ' + esc(grade[lang()]) + '</div>' +
        '<div class="emoji-grid" id="quiz-grid" role="img" aria-label="' + esc(gridAria) + '">' + grid + '</div>' +
        '<p class="result-note">' + esc(grade.note[lang()] || grade.note.en) + '</p>' +
        '<div class="share-row">' +
          '<button class="btn btn-primary" type="button" id="quiz-copy">' +
            '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>' +
            esc(t('quiz.ui.copy')) +
          '</button>' +
          '<button class="btn btn-secondary" type="button" id="quiz-share">' +
            '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/></svg>' +
            esc(t('quiz.ui.share')) +
          '</button>' +
        '</div>' +
        '<p class="share-status" id="quiz-share-status" role="status" aria-live="polite"></p>' +
        '<div class="result-meta">' +
          '<span>' + esc(t('quiz.ui.streak', { n: streak })) + '</span>' +
          '<span id="quiz-countdown"></span>' +
          '<span>' + esc(t('quiz.ui.newAt')) + '</span>' +
        '</div>' +
        '<details class="review">' +
          '<summary>' + esc(t('quiz.ui.review')) + '</summary>' +
          reviewHtml +
        '</details>' +
        '<div class="q-actions" style="justify-content:center">' +
          '<a class="btn btn-ghost btn-sm" href="money-personality-test.html">' + esc(t('quiz.ui.nextTest')) +
            ' <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>' +
        '</div>' +
      '</div>'
    );
  }

  function bindDynamic() {
    var app = $('quiz-app');
    if (!app) return;

    Array.prototype.forEach.call(app.querySelectorAll('[data-option]'), function (button) {
      button.addEventListener('click', function () {
        if (state.answers[state.step] !== null) return;
        var value = Number(button.getAttribute('data-option'));
        if (!isFinite(value)) return;
        state.answers[state.step] = value;
        saveState();
        render();
      });
    });

    var next = $('quiz-next');
    if (next) {
      next.addEventListener('click', function () {
        if (state.answers[state.step] === null) return;
        if (state.step < QUIZ_SIZE - 1) {
          state.step += 1;
        } else {
          state.done = true;
        }
        saveState();
        render();
        window.scrollTo({ top: Math.max(0, app.getBoundingClientRect().top + window.pageYOffset - 90), behavior: 'smooth' });
      });
    }

    var copy = $('quiz-copy');
    if (copy) copy.addEventListener('click', copyResult);
    var share = $('quiz-share');
    if (share) share.addEventListener('click', shareResult);

    if (state.done) {
      startCountdown();
    } else if (countdownTimer) {
      window.clearInterval(countdownTimer);
      countdownTimer = null;
    }
  }

  function render() {
    var app = $('quiz-app');
    if (!app) return;
    app.innerHTML = state.done ? renderResult() : renderQuestion();
    bindDynamic();
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */

  function boot() {
    loadState();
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
