/* ==========================================================================
   RatePuffin — shared language layer (English / Korean)
   Runs entirely in the browser. Stores only the chosen language in localStorage.
   Usage:
     data-i18n="key"              → replaced textContent
     data-i18n-html="key"         → replaced innerHTML (for strings with links)
     data-i18n-aria-label="key"   → aria-label
     data-i18n-title="key"        → title attribute
     data-i18n-placeholder="key"  → placeholder attribute
     <title data-i18n="key">      → document title
   Page scripts register their own strings with RPI18N.register({ key: { en, ko } }).
   ========================================================================== */

(function () {
  'use strict';

  var STORAGE_KEY = 'rp-lang';
  var LANGS = ['en', 'ko'];
  var dict = { en: {}, ko: {} };
  var listeners = [];
  var initialized = false;

  /* ------------------------------------------------------------------------
     Shared chrome strings (header, footer, controls)
     ------------------------------------------------------------------------ */

  var CHROME = {
    'meta.home.title': {
      en: 'RatePuffin — Free Freelance & Remote Work Calculators',
      ko: 'RatePuffin — 무료 프리랜서·재택근무 계산기'
    },
    'a11y.skip': { en: 'Skip to content', ko: '본문으로 바로 가기' },
    'nav.main': { en: 'Main navigation', ko: '주요 메뉴' },
    'nav.hourly': { en: 'Hourly ↔ Salary', ko: '시급 ↔ 연봉' },
    'nav.freelance': { en: 'Freelance Rate', ko: '프리랜서 단가' },
    'nav.margin': { en: 'Margin & Markup', ko: '마진·마크업' },
    'nav.youtube': { en: 'YouTube Calc', ko: '유튜브 계산기' },
    'nav.contractor': { en: 'Freelancer vs Job', ko: '프리랜서 vs 정규직' },
    'nav.compound': { en: 'Compound Interest', ko: '복리 계산기' },
    'nav.quiz': { en: 'Daily Quiz', ko: '오늘의 퀴즈' },
    'nav.archetype': { en: 'Archetype Test', ko: '머니 성향 테스트' },
    'nav.about': { en: 'About', ko: '소개' },
    'nav.contact': { en: 'Contact', ko: '문의' },
    'nav.openMenu': { en: 'Open navigation menu', ko: '메뉴 열기' },
    'theme.toDark': { en: 'Switch to dark mode', ko: '다크 모드로 전환' },
    'theme.toLight': { en: 'Switch to light mode', ko: '라이트 모드로 전환' },
    'lang.switchToKo': { en: 'Switch to Korean', ko: '한국어로 보기' },
    'lang.switchToEn': { en: 'Switch to English', ko: '영어로 보기' },
    'lang.labelKo': { en: 'KO', ko: 'KO' },
    'lang.labelEn': { en: 'EN', ko: 'EN' },
    'footer.brand': {
      en: 'Free, private calculators and plain-English guides for freelancers, remote workers and small online sellers.',
      ko: '프리랜서·재택근무자·소규모 온라인 판매자를 위한 무료 비공개 계산기와 쉬운 안내서.'
    },
    'footer.tools': { en: 'Tools', ko: '도구' },
    'footer.hourly': { en: 'Hourly ↔ Salary Converter', ko: '시급 ↔ 연봉 변환기' },
    'footer.freelance': { en: 'Freelance Rate Calculator', ko: '프리랜서 단가 계산기' },
    'footer.margin': { en: 'Margin vs Markup & Discount', ko: '마진 vs 마크업·할인율' },
    'footer.youtube': { en: 'YouTube Revenue & Script Timer', ko: '유튜브 예상 수익·대본 시간 계산기' },
    'footer.contractor': { en: 'Contractor vs Employee Take-Home', ko: '프리랜서 vs 정규직 실수령 비교' },
    'footer.compound': { en: 'Compound Interest & Savings Goal', ko: '복리·목표 저축 계산기' },
    'footer.quiz': { en: 'Daily Finance & Logic Quiz', ko: '오늘의 금융·논리 퀴즈' },
    'footer.archetype': { en: 'Global Financial Archetype Test', ko: '글로벌 머니 성향 테스트' },
    'footer.company': { en: 'Company', ko: '회사 정보' },
    'footer.about': { en: 'About', ko: '소개' },
    'footer.contact': { en: 'Contact', ko: '문의' },
    'footer.legal': { en: 'Legal', ko: '법적 고지' },
    'footer.privacy': { en: 'Privacy Policy', ko: '개인정보 처리방침' },
    'footer.terms': { en: 'Terms of Service', ko: '이용약관' },
    'footer.rights': { en: '© 2026 RatePuffin. All rights reserved.', ko: '© 2026 RatePuffin. 모든 권리 보유.' },
    'footer.disclaimer': {
      en: 'Calculators run in your browser. Results are estimates, not financial, tax or legal advice.',
      ko: '모든 계산은 브라우저에서 실행됩니다. 결과는 참고용 추정치이며 재무·세무·법률 자문이 아닙니다.'
    },
    'langNote.prefix': {
      en: 'This page is currently available in English only. Fully bilingual pages:',
      ko: '이 페이지의 본문은 아직 영어로만 제공됩니다. 한국어로 이용할 수 있는 페이지:'
    },
    'langNote.home': { en: 'Home', ko: '홈' },
    'langNote.quiz': { en: 'Daily Finance & Logic Quiz', ko: '오늘의 금융·논리 퀴즈' },
    'langNote.archetype': { en: 'Money Personality Test', ko: '머니 성향 테스트' },
    'langNote.youtube': { en: 'YouTube Revenue & Script Timer', ko: '유튜브 수익·대본 시간 계산기' },
    'langNote.contractor': { en: 'Contractor vs Employee', ko: '프리랜서 vs 정규직 비교' },
    'langNote.compound': { en: 'Compound Interest Calculator', ko: '복리 계산기' },
    'gum.eyebrow': { en: 'Paid toolkit', ko: '유료 툴킷' },
    'gum.title': { en: 'Freelance Rate & Tax Toolkit ($9)', ko: 'Freelance Rate & Tax Toolkit ($9)' },
    'gum.p': {
      en: 'A year-round spreadsheet system to track rates, expenses, taxes and invoices — the paid big sibling of these free calculators.',
      ko: '단가·경비·세금·인보이스를 1년 내내 기록·추적하는 스프레드시트 툴킷 — 이 무료 계산기들의 유료 상위 버전입니다.'
    },
    'gum.btn': { en: 'View the toolkit on Gumroad', ko: 'Gumroad에서 툴킷 보기' },
    'gum.note': { en: 'Not financial/tax advice · digital template', ko: '재무·세무 자문 아님 · 디지털 템플릿' }
  };

  /* ------------------------------------------------------------------------
     Home page strings (Korean)
     ------------------------------------------------------------------------ */

  var HOME = {
    'home.eyebrow': { en: 'Freelancer & Remote Work Toolkit', ko: '프리랜서·재택근무 툴킷' },
    'home.h1': { en: 'Do the awkward money math in 30 seconds.', ko: '어려운 돈 계산, 30초면 끝냅니다.' },
    'home.lead': {
      en: 'RatePuffin turns your hourly rate, take-home goal and product costs into numbers you can actually charge. No sign-up, no spreadsheets — and nothing you type leaves your browser.',
      ko: 'RatePuffin은 시급, 목표 실수령액, 제품 원가를 실제로 받을 수 있는 숫자로 바꿔 줍니다. 가입도, 스프레드시트도 필요 없고, 입력한 값은 브라우저 밖으로 나가지 않습니다.'
    },
    'home.cta.primary': { en: 'Calculate your freelance rate', ko: '프리랜서 단가 계산하기' },
    'home.cta.secondary': { en: 'Browse all 8 free tools', ko: '무료 도구 8개 둘러보기' },
    'home.trust.1': { en: '100% free', ko: '100% 무료' },
    'home.trust.2': { en: 'No account needed', ko: '회원가입 불필요' },
    'home.trust.3': { en: 'Runs entirely in your browser', ko: '브라우저에서만 실행' },
    'home.trust.4': { en: 'Formulas shown on every page', ko: '모든 페이지에 계산 공식 공개' },
    'home.tools.title': { en: 'Six calculators, one clear answer each', ko: '도구 하나에 답 하나, 명확한 계산기 여섯' },
    'home.tools.p': {
      en: 'Each tool is built around a single question a freelancer, small seller or creator actually asks — with the formula, a worked example and an FAQ underneath, so you can check the number yourself.',
      ko: '프리랜서·소규모 판매자·크리에이터가 실제로 묻는 질문 하나에 초점을 맞춘 도구입니다. 공식과 예시, FAQ를 함께 실어 직접 숫자를 검산할 수 있습니다.'
    },
    'home.tool1.title': { en: 'Hourly ↔ Salary Converter', ko: '시급 ↔ 연봉 변환기' },
    'home.tool1.p': {
      en: 'Turn an hourly wage into daily, weekly, monthly and annual pay — or work backwards. Adjust hours per week, paid vacation days and public holidays.',
      ko: '시급을 일급·주급·월급·연봉으로 바꾸거나 거꾸로 계산합니다. 주당 근무시간, 유급 휴가, 공휴일도 조정할 수 있습니다.'
    },
    'home.tool1.link': { en: 'Open converter', ko: '변환기 열기' },
    'home.tool2.title': { en: 'Freelance Rate Calculator', ko: '프리랜서 단가 계산기' },
    'home.tool2.p': {
      en: 'Start from the take-home pay you want, add tax, business expenses and unpaid admin time, and get the hourly and project rate that actually covers it.',
      ko: '원하는 실수령액에서 시작해 세금, 사업 경비, 무급 행정 시간을 더한 뒤 실제로 필요한 시급과 프로젝트 단가를 구합니다.'
    },
    'home.tool2.link': { en: 'Find your rate', ko: '내 단가 찾기' },
    'home.tool3.title': { en: 'Margin vs Markup & Discount', ko: '마진 vs 마크업·할인율' },
    'home.tool3.p': {
      en: 'See gross margin, markup and net profit after selling fees side by side — then check what a sale or discount really does to the margin you keep.',
      ko: '판매 수수료를 뺀 순이익과 매출총이익률, 마크업을 나란히 비교하고, 할인이 실제 마진을 얼마나 깎는지 확인하세요.'
    },
    'home.tool3.link': { en: 'Check your pricing', ko: '가격 점검하기' },
    'home.tool4.title': { en: 'YouTube Revenue & Script Timer', ko: '유튜브 예상 수익·대본 시간 계산기' },
    'home.tool4.p': {
      en: 'Estimate YouTube ad revenue from daily or monthly views with niche RPM presets — and time a Korean or English script against the 60-second and 180-second Shorts limits.',
      ko: '니치별 RPM 프리셋으로 하루·월 조회수의 유튜브 광고 수익을 추정하고, 한국어·영어 대본이 쇼츠 60초·180초 기준에 들어가는지 확인하세요.'
    },
    'home.tool4.link': { en: 'Open YouTube tool', ko: '유튜브 도구 열기' },
    'home.tool5.title': { en: 'Contractor vs Employee Take-Home', ko: '프리랜서 vs 정규직 실수령 비교' },
    'home.tool5.p': {
      en: 'Put a salaried offer and a freelance rate side by side — salary, benefits, paid leave and tax against an hourly rate, expenses and self-paid insurance.',
      ko: '정규직 제안과 프리랜서 단가를 나란히 놓고 연봉·복리후생·유급휴가·세금과 시급·경비·자가 보험료를 비교합니다.'
    },
    'home.tool5.link': { en: 'Compare the two', ko: '둘을 비교하기' },
    'home.tool6.title': { en: 'Compound Interest & Savings Goal', ko: '복리·목표 저축 계산기' },
    'home.tool6.p': {
      en: 'See how a starting amount and monthly contributions grow at your return rate — with the after-tax balance and a year-by-year table.',
      ko: '초기 원금과 월 납입액이 수익률에 따라 얼마나 불어나는지 세후 최종 잔액과 연도별 표로 확인하세요.'
    },
    'home.tool6.link': { en: 'Project my savings', ko: '저축 늘려보기' },
    'home.games.title': { en: 'Play, share, and come back tomorrow', ko: '오늘 풀고, 공유하고, 내일 다시 오세요' },
    'home.games.p': {
      en: 'Two free interactive tools built for sharing: a five-question daily finance quiz with a Wordle-style emoji grid, and a seven-question money personality test with an archetype card. Both run entirely in your browser.',
      ko: '공유하기 좋게 만든 무료 인터랙티브 도구 두 가지입니다. 워들 스타일 이모지 그리드가 있는 하루 5문제 금융 퀴즈와, 유형 카드가 나오는 7문항 머니 성향 테스트가 모두 브라우저에서만 실행됩니다.'
    },
    'home.game1.title': { en: 'Daily Finance & Logic Quiz', ko: '오늘의 금융·논리 퀴즈' },
    'home.game1.p': {
      en: "Five new questions every day — budgeting, investing, economics, credit and logic. Finish to get your grade and copy your emoji score grid to share.",
      ko: '매일 새로운 5문제 — 예산, 투자, 경제, 신용, 논리. 완료하면 등급과 함께 이모지 점수 그리드를 복사해 공유할 수 있습니다.'
    },
    'home.game1.link': { en: "Play today's quiz", ko: '오늘의 퀴즈 풀기' },
    'home.game2.title': { en: 'Global Financial Archetype Test', ko: '글로벌 머니 성향 테스트' },
    'home.game2.p': {
      en: 'Seven quick questions about spending, saving and risk reveal your money personality — one of six archetypes — with a result card you can share.',
      ko: '소비·저축·위험 성향을 묻는 7문항으로 6가지 유형 중 나의 금융 성향을 찾고, 공유 가능한 결과 카드를 받아 보세요.'
    },
    'home.game2.link': { en: 'Find your archetype', ko: '내 유형 찾기' },
    'home.why.title': { en: 'Private by default, and honest about the math', ko: '기본은 비공개, 계산은 투명하게' },
    'home.why.p': {
      en: 'Most rate calculators hide their assumptions. RatePuffin puts them on the page, then stays out of your data.',
      ko: '대부분의 단가 계산기는 가정을 숨기지만, RatePuffin은 계산 근거를 페이지에 그대로 적어 두고 사용자의 데이터에는 손대지 않습니다.'
    },
    'home.why.f1.title': { en: 'Your numbers stay on your device', ko: '입력한 숫자는 기기에만 남습니다' },
    'home.why.f1.p': {
      en: 'Every calculation runs as local JavaScript. The figures you type — rates, salary goals, product costs — are never sent to a server.',
      ko: '모든 계산은 로컬 자바스크립트로 실행됩니다. 입력한 시급, 목표 연봉, 제품 원가는 서버로 전송되지 않습니다.'
    },
    'home.why.f2.title': { en: 'Show your work', ko: '풀이 과정을 공개합니다' },
    'home.why.f2.p': {
      en: 'Each calculator explains its formula and a worked example, so you can reproduce the result in a spreadsheet or hand it to an accountant.',
      ko: '각 계산기는 공식과 예시를 설명하므로 스프레드시트에서 직접 재현하거나 회계사에게 그대로 보여 줄 수 있습니다.'
    },
    'home.why.f3.title': { en: 'Built for real freelance life', ko: '실제 프리랜서 생활에 맞춤' },
    'home.why.f3.p': {
      en: 'Unpaid admin time, holidays, taxes, payment fees and slow months are not edge cases here — they are options in the calculator.',
      ko: '무급 행정 시간, 휴일, 세금, 결제 수수료, 비수기까지 — 이곳에서는 예외 상황이 아니라 계산기의 옵션입니다.'
    },
    'home.why.f4.title': { en: 'Free and ad-supported', ko: '광고로 운영되는 무료 서비스' },
    'home.why.f4.p': {
      en: 'No paywall, no account, no email gate. If RatePuffin helps, you can copy your results with one click and get on with the work.',
      ko: '유료 결제, 계정, 이메일 입력 모두 필요 없습니다. 도움이 됐다면 결과를 한 번에 복사해 바로 일을 이어 가세요.'
    },
    'home.who.title': { en: 'Who it is for', ko: '이런 분들을 위한 도구' },
    'home.who.p': {
      en: 'If you get paid for your time or your products, one of these three questions comes up every season. RatePuffin is for the people who would rather check the number than guess it.',
      ko: '시간이나 제품으로 수익을 내는 분이라면 계절마다 이런 질문이 떠오릅니다. RatePuffin은 짐작하기보다 직접 숫자를 확인하려는 분들을 위한 도구입니다.'
    },
    'home.chip1': { en: 'Freelance designers & developers', ko: '프리랜서 디자이너·개발자' },
    'home.chip2': { en: 'Writers, editors & translators', ko: '작가·편집자·번역가' },
    'home.chip3': { en: 'Virtual assistants & consultants', ko: '가상 비서·컨설턴트' },
    'home.chip4': { en: 'Remote employees comparing offers', ko: '오퍼를 비교하는 재택근무자' },
    'home.chip5': { en: 'Etsy, Shopify & marketplace sellers', ko: 'Etsy·Shopify·마켓플레이스 판매자' },
    'home.chip6': { en: 'Coaches & tutors', ko: '코치·과외 교사' },
    'home.chip7': { en: 'Part-time and shift workers', ko: '아르바이트·교대 근무자' },
    'home.chip8': { en: 'YouTubers & content creators', ko: '유튜버·콘텐츠 크리에이터' },
    'home.faq.title': { en: 'Quick answers', ko: '빠른 답변' },
    'home.faq.p': { en: 'A few things people ask before they start typing.', ko: '직접 입력하기 전에 자주 묻는 질문입니다.' },
    'home.faq.q1': { en: 'Are the calculators really free?', ko: '계산기는 정말 무료인가요?' },
    'home.faq.a1': {
      en: 'Yes. Every calculator and guide on RatePuffin is free to use without an account or email address. The site is supported by advertising, which is why you may see ads on page load.',
      ko: '네. RatePuffin의 모든 계산기와 안내서는 계정이나 이메일 없이 무료로 쓸 수 있습니다. 사이트는 광고로 운영되기 때문에 페이지를 열면 광고가 보일 수 있습니다.'
    },
    'home.faq.q2': { en: 'Do you store the numbers I enter?', ko: '입력한 숫자를 저장하나요?' },
    'home.faq.a2': {
      en: 'No. The calculators run entirely in your browser using local JavaScript. The figures you type are used only to draw the result on your screen and are never transmitted to our servers.',
      ko: '아니요. 계산기는 전적으로 브라우저 안의 로컬 자바스크립트로 실행됩니다. 입력한 값은 화면에 결과를 표시하는 데만 쓰이고 서버로 전송되지 않습니다.'
    },
    'home.faq.q3': { en: 'Can I rely on the results for tax or legal decisions?', ko: '세금이나 법률 결정에 결과를 그대로 써도 되나요?' },
    'home.faq.a3': {
      en: 'RatePuffin gives estimates for planning and learning. Tax rules, deductions and contract terms differ by country and by person, so treat the results as a starting point and confirm important figures with a qualified accountant or tax professional.',
      ko: 'RatePuffin은 계획과 학습을 위한 추정치를 제공합니다. 세법, 공제, 계약 조건은 국가와 개인마다 다르므로 결과는 출발점으로 삼고 중요한 숫자는 자격을 갖춘 회계사나 세무 전문가와 확인하세요.'
    },
    'home.faq.q4': { en: 'Can I share or cite a calculator?', ko: '계산기를 공유하거나 인용할 수 있나요?' },
    'home.faq.a4': {
      en: 'Yes — link to the page you used and cite RatePuffin. Please do not copy the calculators or guides in full onto another site; see the <a href="terms.html">Terms of Service</a> for details.',
      ko: '네. 사용한 페이지를 링크하고 RatePuffin을 출처로 밝혀 주세요. 계산기나 안내서 전체를 다른 사이트에 복제하는 것은 삼가 주시고, 자세한 내용은 <a href="terms.html">이용약관</a>을 참고하세요.'
    },
    'home.faq.q5': { en: 'What is the Daily Finance & Logic Quiz?', ko: '오늘의 금융·논리 퀴즈는 무엇인가요?' },
    'home.faq.a5': {
      en: 'It is a free daily quiz with five multiple-choice questions — one each on budgeting, investing, economics, credit and logic. Everyone gets the same puzzle for the day (UTC date), and when you finish you can copy an emoji score grid to share.',
      ko: '예산, 투자, 경제, 신용, 논리에서 각각 한 문제씩 총 5개의 객관식 문제가 매일 나오는 무료 퀴즈입니다. 같은 날(UTC 기준)에는 모든 사람이 같은 문제를 풀고, 완료하면 이모지 점수 그리드를 복사해 공유할 수 있습니다.'
    },
    'home.faq.q6': { en: 'How accurate is the Money Personality Test?', ko: '머니 성향 테스트는 얼마나 정확한가요?' },
    'home.faq.a6': {
      en: 'It is a quick seven-question reflection tool, not a psychological or financial assessment. Use the result as a fun starting point for thinking about your spending, saving and investing habits — not as professional advice.',
      ko: '7문항으로 빠르게 돌아보는 참고용 도구이며 심리 검사나 재무 평가가 아닙니다. 소비·저축·투자 습관을 생각해 보는 재미있는 출발점으로만 활용하고 전문적인 조언으로 받아들이지 마세요.'
    },
    'home.faq.q7': { en: 'What does the YouTube Revenue & Script Timer do?', ko: '유튜브 예상 수익·대본 시간 계산기는 무엇을 하나요?' },
    'home.faq.a7': {
      en: 'It estimates YouTube ad revenue from daily or monthly views using niche RPM presets (with the 55/45 creator split shown), and it times a Korean or English script against the 60-second and 180-second Shorts limits. Both tools run entirely in your browser.',
      ko: '니치별 RPM 프리셋으로 하루·월 조회수의 유튜브 광고 수익을 추정하고(크리에이터 55% 분담 표시), 한국어·영어 대본이 쇼츠 60초·180초 기준에 들어가는지 계산합니다. 두 도구 모두 브라우저에서만 실행됩니다.'
    },
    'home.faq.q8': { en: 'How do I compare a freelance rate with a salary offer?', ko: '프리랜서 단가와 연봉 제안은 어떻게 비교하나요?' },
    'home.faq.a8': {
      en: 'Use the Contractor vs Employee calculator. It turns the job into take-home pay plus employer benefits and paid days off, and the freelance rate into take-home after expenses, self-paid insurance and tax — then shows the break-even hourly rate.',
      ko: '프리랜서 vs 정규직 비교 계산기를 쓰면 됩니다. 정규직은 실수령액에 회사 복리후생과 유급 휴가를 더하고, 프리랜서는 경비·자가 보험료·세금을 뺀 순수령으로 바꿔 손익분기 시급까지 보여 줍니다.'
    },
    'home.faq.q9': { en: 'How does the compound interest calculator handle tax?', ko: '복리 계산기는 세금을 어떻게 반영하나요?' },
    'home.faq.a9': {
      en: 'Enter your tax rate on gains and the calculator subtracts it once from the total interest at the end, alongside a year-by-year table showing contributions, interest and balance for every year.',
      ko: '이익에 대한 세율을 입력하면 마지막에 총이자에서 한 번 차감하며, 매년의 납입액·이자·잔액을 보여 주는 연도별 표도 함께 제공합니다.'
    },
    'home.cta.title': { en: 'Ready to price your work properly?', ko: '이제 내 일의 값어치를 제대로 매겨 볼까요?' },
    'home.cta.p': { en: 'Start with the take-home pay you actually need, then work backwards.', ko: '정말 필요한 실수령액에서 시작해 거꾸로 계산해 보세요.' },
    'home.cta.btn': { en: 'Open the Freelance Rate Calculator', ko: '프리랜서 단가 계산기 열기' }
  };

  function merge(target) {
    Object.keys(target).forEach(function (key) {
      var pair = target[key];
      if (!pair) return;
      if (typeof pair.en === 'string') dict.en[key] = pair.en;
      if (typeof pair.ko === 'string') dict.ko[key] = pair.ko;
    });
  }

  merge(CHROME);
  merge(HOME);

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */

  function normalize(lang) {
    return LANGS.indexOf(lang) !== -1 ? lang : 'en';
  }

  function storedLang() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved && LANGS.indexOf(saved) !== -1) return saved;
    } catch (e) {}
    return 'en';
  }

  var current = storedLang();

  function t(key, vars) {
    var table = dict[current] || dict.en;
    var value = table[key];
    if (typeof value !== 'string') value = dict.en[key];
    if (typeof value !== 'string') value = '';
    if (vars) {
      value = value.replace(/\{(\w+)\}/g, function (match, name) {
        return Object.prototype.hasOwnProperty.call(vars, name) ? String(vars[name]) : match;
      });
    }
    return value;
  }

  function apply(root) {
    var scope = root || document;
    document.documentElement.setAttribute('lang', current);

    Array.prototype.forEach.call(scope.querySelectorAll('[data-i18n]'), function (el) {
      var key = el.getAttribute('data-i18n');
      var value = t(key);
      if (value) el.textContent = value;
    });

    Array.prototype.forEach.call(scope.querySelectorAll('[data-i18n-html]'), function (el) {
      var key = el.getAttribute('data-i18n-html');
      var value = t(key);
      if (value) el.innerHTML = value;
    });

    Array.prototype.forEach.call(scope.querySelectorAll('[data-i18n-aria-label]'), function (el) {
      var value = t(el.getAttribute('data-i18n-aria-label'));
      if (value) el.setAttribute('aria-label', value);
    });

    Array.prototype.forEach.call(scope.querySelectorAll('[data-i18n-title]'), function (el) {
      var value = t(el.getAttribute('data-i18n-title'));
      if (value) el.setAttribute('title', value);
    });

    Array.prototype.forEach.call(scope.querySelectorAll('[data-i18n-placeholder]'), function (el) {
      var value = t(el.getAttribute('data-i18n-placeholder'));
      if (value) el.setAttribute('placeholder', value);
    });

    // Shared controls
    var nav = document.getElementById('site-nav');
    if (nav) nav.setAttribute('aria-label', t('nav.main'));

    var navToggle = document.querySelector('[data-nav-toggle]');
    if (navToggle) navToggle.setAttribute('aria-label', t('nav.openMenu'));

    syncThemeLabel();

    var langButton = document.querySelector('[data-lang-toggle]');
    if (langButton) {
      var next = current === 'en' ? 'ko' : 'en';
      langButton.setAttribute('aria-label', t(next === 'ko' ? 'lang.switchToKo' : 'lang.switchToEn'));
      langButton.setAttribute('title', t(next === 'ko' ? 'lang.switchToKo' : 'lang.switchToEn'));
      var label = langButton.querySelector('[data-lang-label]');
      if (label) label.textContent = next === 'ko' ? 'KO' : 'EN';
    }

    applyLangNote();
  }

  function syncThemeLabel() {
    var themeButton = document.querySelector('[data-theme-toggle]');
    if (!themeButton) return;
    var dark = document.documentElement.getAttribute('data-theme') === 'dark';
    var label = t(dark ? 'theme.toLight' : 'theme.toDark');
    themeButton.setAttribute('aria-label', label);
    themeButton.setAttribute('title', label);
  }

  function applyLangNote() {
    var partial = document.documentElement.getAttribute('data-i18n-scope') === 'chrome';
    if (!partial) return;
    var main = document.getElementById('main');
    if (!main) return;
    var note = main.querySelector('.lang-note');
    if (current !== 'ko') {
      if (note) note.hidden = true;
      return;
    }
    if (!note) {
      note = document.createElement('div');
      note.className = 'container lang-note';
      var p = document.createElement('p');
      var prefix = document.createElement('span');
      prefix.textContent = t('langNote.prefix') + ' ';
      p.appendChild(prefix);
      var links = [
        ['index.html', 'langNote.home'],
        ['youtube-calculator.html', 'langNote.youtube'],
        ['contractor-vs-employee.html', 'langNote.contractor'],
        ['compound-interest-calculator.html', 'langNote.compound'],
        ['daily-finance-quiz.html', 'langNote.quiz'],
        ['money-personality-test.html', 'langNote.archetype']
      ];
      links.forEach(function (item, index) {
        if (index > 0) p.appendChild(document.createTextNode(' · '));
        var a = document.createElement('a');
        a.href = item[0];
        a.textContent = t(item[1]);
        p.appendChild(a);
      });
      note.appendChild(p);
      main.insertBefore(note, main.firstChild);
    } else {
      note.hidden = false;
    }
  }

  function setLang(lang) {
    current = normalize(lang);
    try {
      localStorage.setItem(STORAGE_KEY, current);
    } catch (e) {}
    apply(document);
    listeners.forEach(function (fn) {
      try {
        fn(current);
      } catch (e) {
        if (window.console && console.error) console.error(e);
      }
    });
  }

  function onChange(fn) {
    if (typeof fn === 'function') listeners.push(fn);
  }

  function register(entries) {
    merge(entries);
    if (initialized) apply(document);
  }

  function init() {
    initialized = true;
    apply(document);

    var langButton = document.querySelector('[data-lang-toggle]');
    if (langButton) {
      langButton.addEventListener('click', function () {
        setLang(current === 'en' ? 'ko' : 'en');
      });
    }

    var themeButton = document.querySelector('[data-theme-toggle]');
    if (themeButton) {
      themeButton.addEventListener('click', function () {
        window.setTimeout(syncThemeLabel, 0);
      });
    }
  }

  window.RPI18N = {
    getLang: function () {
      return current;
    },
    t: t,
    setLang: setLang,
    onChange: onChange,
    register: register,
    apply: apply
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
