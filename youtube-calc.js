/* ==========================================================================
   RatePuffin — YouTube Revenue Estimator & Shorts Script Timer
   100% client-side JavaScript. No server, no upload, no external API.
   ========================================================================== */

(function () {
  'use strict';

  var SITE_URL = 'https://starandpine.github.io/youtube-calculator.html';
  var STRINGS = {
  "yt.meta.title": {
    "en": "YouTube Revenue Calculator & Shorts Script Timer | RatePuffin",
    "ko": "유튜브 예상 수익 계산기 · 쇼츠 대본 시간 계산기 | RatePuffin"
  },
  "yt.crumb": {
    "en": "YouTube Revenue & Script Timer",
    "ko": "유튜브 수익·대본 시간 계산기"
  },
  "yt.h1": {
    "en": "YouTube Revenue & Shorts Script Timer",
    "ko": "유튜브 예상 수익 · 쇼츠 대본 시간 계산기"
  },
  "yt.lead": {
    "en": "Estimate how much a YouTube channel earns from ads with niche RPM presets, and check whether a Korean or English script fits the 60-second or 180-second Shorts limit — or works better as long-form. Free and private: nothing you type leaves your browser.",
    "ko": "니치별 RPM 프리셋으로 유튜브 광고 수익을 추정하고, 한국어·영어 대본이 쇼츠 60초·180초 제한에 들어가는지 또는 롱폼 분량인지 확인하세요. 무료이며, 입력한 내용은 브라우저 밖으로 나가지 않습니다."
  },
  "yt.badge1": {
    "en": "Two tools in one",
    "ko": "도구 2개를 한 페이지에"
  },
  "yt.badge2": {
    "en": "Free · no sign-up",
    "ko": "무료 · 가입 불필요"
  },
  "yt.badge3": {
    "en": "Runs in your browser",
    "ko": "브라우저에서만 실행"
  },
  "yt.ui.h2": {
    "en": "YouTube creator calculators",
    "ko": "유튜브 크리에이터 계산기"
  },
  "yt.ui.tabsAria": {
    "en": "Choose a tool",
    "ko": "도구 선택"
  },
  "yt.ui.tabRevenue": {
    "en": "💰 Revenue estimator",
    "ko": "💰 예상 수익 계산기"
  },
  "yt.ui.tabTimer": {
    "en": "⏱️ Shorts script timer",
    "ko": "⏱️ 쇼츠 대본 시간 계산기"
  },
  "yt.ui.related": {
    "en": "Related free tools",
    "ko": "함께 쓰면 좋은 무료 도구"
  },
  "yt.rel.p1": {
    "en": "Turn a creator income goal into the hourly and project rate you need to charge.",
    "ko": "크리에이터 수입 목표를 시간당·프로젝트 단가로 바꿔 보세요."
  },
  "yt.rel.l1": {
    "en": "Open calculator",
    "ko": "계산기 열기"
  },
  "yt.rel.p2": {
    "en": "Check margin, markup and what a discount does to your profit — handy for merch or digital products.",
    "ko": "마진·마크업과 할인이 수익에 어떤 영향을 주는지 확인하세요. 굿즈나 디지털 상품 판매에 유용합니다."
  },
  "yt.rel.l2": {
    "en": "Open calculator",
    "ko": "계산기 열기"
  },
  "yt.rev.panelTitle": {
    "en": "Revenue inputs",
    "ko": "수익 계산 입력"
  },
  "yt.rev.niche": {
    "en": "Niche preset",
    "ko": "니치 프리셋"
  },
  "yt.niche.finance": {
    "en": "Finance & business — $12 RPM",
    "ko": "금융·비즈니스 — $12 RPM"
  },
  "yt.niche.tech": {
    "en": "Tech & software — $8 RPM",
    "ko": "테크·IT — $8 RPM"
  },
  "yt.niche.education": {
    "en": "Education & how-to — $6 RPM",
    "ko": "교육·정보 — $6 RPM"
  },
  "yt.niche.health": {
    "en": "Health & fitness — $5 RPM",
    "ko": "건강·피트니스 — $5 RPM"
  },
  "yt.niche.food": {
    "en": "Food & cooking — $3.50 RPM",
    "ko": "음식·요리 — $3.50 RPM"
  },
  "yt.niche.vlog": {
    "en": "Vlog & lifestyle — $2.50 RPM",
    "ko": "일상·브이로그 — $2.50 RPM"
  },
  "yt.niche.gaming": {
    "en": "Gaming & entertainment — $2 RPM",
    "ko": "게임·엔터테인먼트 — $2 RPM"
  },
  "yt.niche.music": {
    "en": "Music & kids — $1.20 RPM",
    "ko": "음악·키즈 — $1.20 RPM"
  },
  "yt.niche.shorts": {
    "en": "YouTube Shorts — $0.08 RPM",
    "ko": "유튜브 쇼츠 — $0.08 RPM"
  },
  "yt.niche.custom": {
    "en": "Custom RPM (type your own)",
    "ko": "직접 입력 (사용자 지정 RPM)"
  },
  "yt.rev.rpmLabel": {
    "en": "Creator RPM — your revenue per 1,000 views (USD)",
    "ko": "크리에이터 RPM — 1,000회 조회당 내 수익 (USD)"
  },
  "yt.rev.rpmHint": {
    "en": "RPM is what you keep per 1,000 views after YouTube takes its share. Pick a preset above or type your own.",
    "ko": "RPM은 유튜브 몫을 떼고 난 뒤 1,000회 조회에서 내가 받는 수익입니다. 위 프리셋을 고르거나 직접 입력하세요."
  },
  "yt.rev.cpm": {
    "en": "This figure is advertiser CPM (before YouTube's cut) — apply the creator's 55% share",
    "ko": "이 숫자는 광고주 CPM(유튜브 몫 공제 전) — 크리에이터 55% 지분을 적용"
  },
  "yt.rev.cpmHint": {
    "en": "Leave unchecked if the number is already your RPM (what you keep per 1,000 views).",
    "ko": "이미 내가 받는 RPM(1,000회당 실수령)이라면 체크하지 마세요."
  },
  "yt.rev.dailyLabel": {
    "en": "Views per day",
    "ko": "하루 조회수"
  },
  "yt.rev.dailyHint": {
    "en": "Average daily views on monetized videos.",
    "ko": "수익이 발생하는 영상의 하루 평균 조회수."
  },
  "yt.rev.monthlyLabel": {
    "en": "Views per month",
    "ko": "월 조회수"
  },
  "yt.rev.monthlyHint": {
    "en": "Either field updates the other (1 month = 365 ÷ 12 days).",
    "ko": "한쪽을 입력하면 다른 쪽이 자동으로 바뀝니다 (1개월 = 365 ÷ 12일)."
  },
  "yt.rev.note": {
    "en": "Presets are rough planning benchmarks, already net of YouTube keeping 45%. Real RPM varies by audience country, season, ad formats and watch time.",
    "ko": "프리셋은 유튜브가 가져가는 45%를 뺀 뒤의 대략적인 계획용 기준값입니다. 실제 RPM은 시청자 국가, 시즌, 광고 형식, 시청 시간에 따라 크게 달라집니다."
  },
  "yt.rev.errRpm": {
    "en": "Enter an RPM greater than 0 to estimate revenue.",
    "ko": "수익을 추정하려면 0보다 큰 RPM을 입력하세요."
  },
  "yt.rev.errViews": {
    "en": "Views cannot be negative.",
    "ko": "조회수는 음수가 될 수 없습니다."
  },
  "yt.rev.resultTitle": {
    "en": "Estimated YouTube ad revenue",
    "ko": "유튜브 광고 수익 추정"
  },
  "yt.rev.primaryLabel": {
    "en": "Estimated monthly ad revenue",
    "ko": "월 예상 광고 수익"
  },
  "yt.rev.primarySub": {
    "en": "≈ {day} per day · {year} per year",
    "ko": "하루 약 {day} · 연간 약 {year}"
  },
  "yt.rev.bdAria": {
    "en": "Revenue breakdown",
    "ko": "수익 산출 내역"
  },
  "yt.rev.stat.daily": {
    "en": "Per day",
    "ko": "하루"
  },
  "yt.rev.stat.yearly": {
    "en": "Per year",
    "ko": "연간"
  },
  "yt.rev.stat.rpm": {
    "en": "Effective creator RPM",
    "ko": "적용 크리에이터 RPM"
  },
  "yt.rev.stat.views": {
    "en": "Monthly views",
    "ko": "월 조회수"
  },
  "yt.rev.bd.views": {
    "en": "Monthly views",
    "ko": "월 조회수"
  },
  "yt.rev.bd.viewsSub": {
    "en": "{daily} per day × 365 ÷ 12",
    "ko": "하루 {daily} × 365 ÷ 12"
  },
  "yt.rev.bd.gross": {
    "en": "Total ad revenue behind it (100%)",
    "ko": "뒤에 있는 총 광고 수익 (100%)"
  },
  "yt.rev.bd.grossSub": {
    "en": "Estimated advertiser spend for this audience",
    "ko": "이 시청자층에 대한 예상 광고주 지출"
  },
  "yt.rev.bd.ytcut": {
    "en": "YouTube's share (45%)",
    "ko": "유튜브 몫 (45%)"
  },
  "yt.rev.bd.ytcutSub": {
    "en": "YouTube keeps 45% of ad revenue",
    "ko": "유튜브가 광고 수익의 45%를 가져갑니다"
  },
  "yt.rev.bd.mine": {
    "en": "Your share (55%)",
    "ko": "내 몫 (55%)"
  },
  "yt.rev.bd.mineSub": {
    "en": "Paid to the creator — the estimate above",
    "ko": "크리에이터에게 지급 — 위 추정치와 같습니다"
  },
  "yt.rev.bd.cpmEq": {
    "en": "Equivalent advertiser CPM",
    "ko": "환산 광고주 CPM"
  },
  "yt.rev.bd.cpmEqSub": {
    "en": "Gross ad cost per 1,000 views",
    "ko": "1,000회 노출당 총 광고비"
  },
  "yt.rev.copy": {
    "en": "Copy results",
    "ko": "결과 복사"
  },
  "yt.rev.reset": {
    "en": "Reset",
    "ko": "초기화"
  },
  "yt.rev.copyDone": {
    "en": "Revenue estimate copied to clipboard!",
    "ko": "수익 추정 결과를 클립보드에 복사했습니다!"
  },
  "yt.rev.copyFail": {
    "en": "Copy failed — select the text and copy it manually.",
    "ko": "복사에 실패했습니다. 텍스트를 선택해 직접 복사해 주세요."
  },
  "yt.time.panelTitle": {
    "en": "Script inputs",
    "ko": "대본 입력"
  },
  "yt.time.scriptLabel": {
    "en": "Paste your script",
    "ko": "대본 붙여넣기"
  },
  "yt.time.scriptPlaceholder": {
    "en": "Paste or type your Korean or English script here…",
    "ko": "한국어 또는 영어 대본을 여기에 붙여넣거나 입력하세요…"
  },
  "yt.time.scriptHint": {
    "en": "Korean is timed by characters (syllables) and English by words; mixed scripts add both together. Spaces, punctuation and numbers are not counted as time. The text stays in your browser.",
    "ko": "한국어는 글자(음절) 수, 영어는 단어 수로 계산하며, 섞여 있으면 둘을 합칩니다. 공백·문장부호·숫자는 시간에 넣지 않습니다. 입력한 대본은 브라우저 밖으로 나가지 않습니다."
  },
  "yt.time.or": {
    "en": "Or, without pasting text, enter a length:",
    "ko": "텍스트 없이 길이만 입력하려면:"
  },
  "yt.time.charsLabel": {
    "en": "Characters (Korean)",
    "ko": "글자 수 (한국어)"
  },
  "yt.time.charsHint": {
    "en": "Korean characters excluding spaces.",
    "ko": "공백을 제외한 한국어 글자 수."
  },
  "yt.time.wordsLabel": {
    "en": "Words (English)",
    "ko": "단어 수 (영어)"
  },
  "yt.time.wordsHint": {
    "en": "English words.",
    "ko": "영어 단어 수."
  },
  "yt.time.paceLabel": {
    "en": "Speaking pace",
    "ko": "말하기 속도"
  },
  "yt.time.paceSlow": {
    "en": "Slow",
    "ko": "느림"
  },
  "yt.time.paceNormal": {
    "en": "Normal",
    "ko": "보통"
  },
  "yt.time.paceFast": {
    "en": "Fast",
    "ko": "빠름"
  },
  "yt.time.paceHint": {
    "en": "Rates used — Korean: 220 / 290 / 360 characters per minute; English: 110 / 140 / 170 words per minute (Slow / Normal / Fast).",
    "ko": "적용 속도 — 한국어: 분당 220 / 290 / 360자, 영어: 분당 110 / 140 / 170단어 (느림 / 보통 / 빠름)."
  },
  "yt.time.resultTitle": {
    "en": "Estimated read time",
    "ko": "예상 재생 시간"
  },
  "yt.time.primaryLabel": {
    "en": "Estimated read time",
    "ko": "예상 재생 시간"
  },
  "yt.time.primarySub": {
    "en": "≈ {sec} seconds · {pace} pace · {lang} detected",
    "ko": "약 {sec}초 · {pace} 속도 · {lang} 감지"
  },
  "yt.time.statChars": {
    "en": "Korean characters",
    "ko": "한국어 글자"
  },
  "yt.time.statWords": {
    "en": "English words",
    "ko": "영어 단어"
  },
  "yt.time.statLang": {
    "en": "Language detected",
    "ko": "감지된 언어"
  },
  "yt.time.statSeconds": {
    "en": "Total seconds",
    "ko": "총 초"
  },
  "yt.lang.ko": {
    "en": "Korean",
    "ko": "한국어"
  },
  "yt.lang.en": {
    "en": "English",
    "ko": "영어"
  },
  "yt.lang.mixed": {
    "en": "Korean + English",
    "ko": "한국어 + 영어"
  },
  "yt.lang.none": {
    "en": "—",
    "ko": "—"
  },
  "yt.time.unitSec": {
    "en": "{n} s",
    "ko": "{n}초"
  },
  "yt.time.ok60": {
    "en": "✅ Fits a 60-second Short — {left} s to spare",
    "ko": "✅ 쇼츠 60초 이내 — {left}초 여유"
  },
  "yt.time.over60": {
    "en": "❌ Over the 60-second Shorts limit by {over} s — cut about {pct}% of the script",
    "ko": "❌ 쇼츠 60초 기준 {over}초 초과 — 대본의 약 {pct}%를 줄이세요"
  },
  "yt.time.ok180": {
    "en": "✅ Fits the 180-second (3-minute) Shorts limit — {left} s to spare",
    "ko": "✅ 쇼츠 180초(3분) 이내 — {left}초 여유"
  },
  "yt.time.over180": {
    "en": "❌ Over the 180-second Shorts limit by {over} s — better as a long-form video, or cut about {pct}%",
    "ko": "❌ 쇼츠 180초 기준 {over}초 초과 — 롱폼 영상으로 만들거나 대본의 약 {pct}%를 줄이세요"
  },
  "yt.time.bdAria": {
    "en": "Read time breakdown",
    "ko": "재생 시간 산출 내역"
  },
  "yt.time.bd.ko": {
    "en": "Korean portion",
    "ko": "한국어 부분"
  },
  "yt.time.bd.koSub": {
    "en": "{chars} chars ÷ {rate} chars/min",
    "ko": "{chars}자 ÷ 분당 {rate}자"
  },
  "yt.time.bd.en": {
    "en": "English portion",
    "ko": "영어 부분"
  },
  "yt.time.bd.enSub": {
    "en": "{words} words ÷ {rate} words/min",
    "ko": "{words}단어 ÷ 분당 {rate}단어"
  },
  "yt.time.bd.spaces": {
    "en": "Characters including spaces",
    "ko": "공백 포함 글자 수"
  },
  "yt.time.bd.spacesSub": {
    "en": "Shown for reference — timing excludes spaces",
    "ko": "참고용 — 시간 계산에서는 공백 제외"
  },
  "yt.time.bd.max60": {
    "en": "Fits in 60 s at this pace",
    "ko": "이 속도로 60초에 들어가는 분량"
  },
  "yt.time.bd.max60Sub": {
    "en": "Up to {chars} Korean chars or {words} English words",
    "ko": "한국어 {chars}자 또는 영어 {words}단어까지"
  },
  "yt.time.bd.max180": {
    "en": "Fits in 180 s at this pace",
    "ko": "이 속도로 180초에 들어가는 분량"
  },
  "yt.time.bd.max180Sub": {
    "en": "Up to {chars} Korean chars or {words} English words",
    "ko": "한국어 {chars}자 또는 영어 {words}단어까지"
  },
  "yt.time.bd.cut60": {
    "en": "Cut for 60 s",
    "ko": "60초에 맞춰 줄이기"
  },
  "yt.time.bd.cut60Sub": {
    "en": "Remove about {chars} Korean chars or {words} English words ({pct}%)",
    "ko": "한국어 {chars}자 또는 영어 {words}단어(약 {pct}%) 삭제"
  },
  "yt.time.bd.cutKoSub": {
    "en": "Remove about {chars} Korean chars ({pct}%)",
    "ko": "한국어 {chars}자(약 {pct}%) 삭제"
  },
  "yt.time.bd.cutEnSub": {
    "en": "Remove about {words} English words ({pct}%)",
    "ko": "영어 {words}단어(약 {pct}%) 삭제"
  },
  "yt.time.bd.cut180": {
    "en": "Cut for 180 s",
    "ko": "180초에 맞춰 줄이기"
  },
  "yt.time.bd.cut180Sub": {
    "en": "Remove about {chars} Korean chars or {words} English words ({pct}%)",
    "ko": "한국어 {chars}자 또는 영어 {words}단어(약 {pct}%) 삭제"
  },
  "yt.time.empty": {
    "en": "Paste a script or enter a character or word count to see the estimated read time.",
    "ko": "대본을 붙여넣거나 글자·단어 수를 입력하면 예상 재생 시간이 표시됩니다."
  },
  "yt.time.copy": {
    "en": "Copy results",
    "ko": "결과 복사"
  },
  "yt.time.reset": {
    "en": "Reset",
    "ko": "초기화"
  },
  "yt.time.copyDone": {
    "en": "Script timing copied to clipboard!",
    "ko": "대본 시간 결과를 클립보드에 복사했습니다!"
  },
  "yt.time.copyFail": {
    "en": "Copy failed — select the text and copy it manually.",
    "ko": "복사에 실패했습니다. 텍스트를 선택해 직접 복사해 주세요."
  },
  "yt.copy.revTitle": {
    "en": "RatePuffin — YouTube Revenue Estimate",
    "ko": "RatePuffin — 유튜브 예상 수익"
  },
  "yt.copy.revViews": {
    "en": "Views: {daily} per day · {monthly} per month · {yearly} per year",
    "ko": "조회수: 하루 {daily} · 월 {monthly} · 연 {yearly}"
  },
  "yt.copy.revRpm": {
    "en": "Creator RPM: {rpm} per 1,000 views",
    "ko": "크리에이터 RPM: 1,000회당 {rpm}"
  },
  "yt.copy.revRpmCpm": {
    "en": "Creator RPM: {rpm} per 1,000 views (advertiser CPM {cpm} × 55%)",
    "ko": "크리에이터 RPM: 1,000회당 {rpm} (광고주 CPM {cpm} × 55%)"
  },
  "yt.copy.revEst": {
    "en": "Estimated ad revenue: {day} per day · {month} per month · {year} per year (creators keep 55%; estimate only)",
    "ko": "예상 광고 수익: 하루 {day} · 월 {month} · 연 {year} (크리에이터 55% 지분 반영, 추정치)"
  },
  "yt.time.copyTitle": {
    "en": "RatePuffin — YouTube Script Timer",
    "ko": "RatePuffin — 유튜브 대본 시간 계산기"
  },
  "yt.time.copyLine": {
    "en": "Estimated read time: {dur} ({sec} s) · {pace} pace · {lang}",
    "ko": "예상 재생 시간: {dur} ({sec}초) · {pace} 속도 · {lang}"
  },
  "yt.time.copyCounts": {
    "en": "Korean characters: {ko} · English words: {en}",
    "ko": "한국어 글자: {ko} · 영어 단어: {en}"
  },
  "yt.time.copy60fit": {
    "en": "60-second Shorts limit: fits, {left} s to spare",
    "ko": "쇼츠 60초 기준: 이내, {left}초 여유"
  },
  "yt.time.copy60over": {
    "en": "60-second Shorts limit: over by {over} s (cut about {pct}%)",
    "ko": "쇼츠 60초 기준: {over}초 초과 (약 {pct}% 삭제)"
  },
  "yt.time.copy180fit": {
    "en": "180-second Shorts limit: fits, {left} s to spare",
    "ko": "쇼츠 180초 기준: 이내, {left}초 여유"
  },
  "yt.time.copy180over": {
    "en": "180-second Shorts limit: over by {over} s (cut about {pct}%)",
    "ko": "쇼츠 180초 기준: {over}초 초과 (약 {pct}% 삭제)"
  },
  "yt.guide.revTitle": {
    "en": "How the YouTube revenue estimator works",
    "ko": "유튜브 예상 수익 계산기 사용법"
  },
  "yt.guide.revP1": {
    "en": "YouTube pays creators a share of the ad revenue shown on their videos. For standard long-form ads, creators receive 55% of net ad revenue and YouTube keeps 45%. The estimator multiplies your views by a creator RPM — revenue per 1,000 views after that split — so the figure it shows is what could reach you, not what advertisers spent.",
    "ko": "유튜브는 영상에 붙는 광고 수익의 일부를 크리에이터에게 지급합니다. 일반 롱폼 광고의 경우 크리에이터가 순광고 수익의 55%를 받고 유튜브가 45%를 가져갑니다. 이 계산기는 조회수에 크리에이터 RPM(유튜브 몫을 뗀 뒤 1,000회 조회당 수익)을 곱하므로, 화면에 나오는 금액은 광고주가 쓴 돈이 아니라 실제로 내게 들어올 수 있는 수익입니다."
  },
  "yt.guide.revP2": {
    "en": "If the number you have is an advertiser CPM (what advertisers pay per 1,000 impressions, before the split), tick the CPM box: the calculator multiplies it by 0.55 first and shows the 45/55 breakdown.",
    "ko": "가지고 있는 숫자가 광고주 CPM(유튜브 몫 공제 전, 1,000회 노출당 광고비)이라면 CPM 체크박스를 선택하세요. 계산기가 먼저 0.55를 곱한 뒤 45/55 분담 내역을 함께 보여 줍니다."
  },
  "yt.guide.formulaTitle": {
    "en": "The formulas",
    "ko": "계산 공식"
  },
  "yt.guide.formula": {
    "en": "monthly views    = views per day × 365 ÷ 12\ncreator RPM      = advertiser CPM × 0.55        (only if you entered CPM)\ndaily revenue    = views per day ÷ 1,000 × creator RPM\nmonthly revenue  = views per month ÷ 1,000 × creator RPM\nyearly revenue   = monthly revenue × 12\nYouTube's 45%    = total ad revenue × 0.45",
    "ko": "월 조회수        = 하루 조회수 × 365 ÷ 12\n크리에이터 RPM   = 광고주 CPM × 0.55           (CPM을 입력한 경우에만)\n하루 수익        = 하루 조회수 ÷ 1,000 × 크리에이터 RPM\n월 수익          = 월 조회수 ÷ 1,000 × 크리에이터 RPM\n연 수익          = 월 수익 × 12\n유튜브 몫(45%)   = 총 광고 수익 × 0.45"
  },
  "yt.guide.example": {
    "en": "Worked example: 10,000 views a day in the Finance & business niche at a $12 RPM gives 304,167 monthly views and about <strong>$3,650 a month</strong> — roughly $43,800 a year. The same audience is backed by about $6,636 of total ad revenue a month, of which YouTube keeps around $2,986 and the creator receives $3,650.",
    "ko": "계산 예시: 금융·비즈니스 니치에서 하루 10,000회 조회, RPM $12이면 월 조회수는 304,167회, 월 수익은 약 <strong>$3,650</strong>, 연간으로는 약 $43,800입니다. 이 시청자층 뒤에는 월 약 $6,636의 총 광고 수익이 있으며, 유튜브가 약 $2,986을 가져가고 크리에이터가 $3,650을 받습니다."
  },
  "yt.guide.tableTitle": {
    "en": "Typical creator RPM by niche (planning benchmarks)",
    "ko": "니치별 크리에이터 RPM 참고값 (계획용 기준)"
  },
  "yt.guide.tableP": {
    "en": "Use these ranges as a starting point, then replace them with your own RPM from YouTube Analytics → Revenue once you have real data. Values are USD per 1,000 views and already include the creator's 55% share.",
    "ko": "아래 범위를 출발점으로 삼고, 실제 데이터가 쌓이면 YouTube 스튜디오 분석 → 수익 탭의 내 RPM으로 바꿔 보세요. 값은 1,000회 조회당 미국 달러(USD)이며 크리에이터 55% 지분이 반영된 금액입니다."
  },
  "yt.guide.th.niche": {
    "en": "Niche",
    "ko": "니치"
  },
  "yt.guide.th.rpm": {
    "en": "Typical creator RPM",
    "ko": "일반적인 크리에이터 RPM"
  },
  "yt.guide.th.preset": {
    "en": "Preset in calculator",
    "ko": "계산기 프리셋"
  },
  "yt.guide.th.notes": {
    "en": "Notes",
    "ko": "메모"
  },
  "yt.guide.r.finance.n": {
    "en": "Finance & business",
    "ko": "금융·비즈니스"
  },
  "yt.guide.r.finance.rpm": {
    "en": "$8 – $15",
    "ko": "$8 – $15"
  },
  "yt.guide.r.finance.preset": {
    "en": "$12",
    "ko": "$12"
  },
  "yt.guide.r.finance.notes": {
    "en": "Insurance, loans, investing and B2B software attract the highest ad bids.",
    "ko": "보험·대출·투자·B2B 소프트웨어가 가장 높은 광고 단가를 받습니다."
  },
  "yt.guide.r.tech.n": {
    "en": "Tech & software",
    "ko": "테크·IT"
  },
  "yt.guide.r.tech.rpm": {
    "en": "$5 – $10",
    "ko": "$5 – $10"
  },
  "yt.guide.r.tech.preset": {
    "en": "$8",
    "ko": "$8"
  },
  "yt.guide.r.tech.notes": {
    "en": "Gadget reviews, coding tutorials and SaaS.",
    "ko": "기기 리뷰, 코딩 튜토리얼, SaaS."
  },
  "yt.guide.r.education.n": {
    "en": "Education & how-to",
    "ko": "교육·정보"
  },
  "yt.guide.r.education.rpm": {
    "en": "$4 – $8",
    "ko": "$4 – $8"
  },
  "yt.guide.r.education.preset": {
    "en": "$6",
    "ko": "$6"
  },
  "yt.guide.r.education.notes": {
    "en": "Tutorials and study content with long watch time.",
    "ko": "시청 시간이 긴 강좌·학습 콘텐츠."
  },
  "yt.guide.r.health.n": {
    "en": "Health & fitness",
    "ko": "건강·피트니스"
  },
  "yt.guide.r.health.rpm": {
    "en": "$3 – $7",
    "ko": "$3 – $7"
  },
  "yt.guide.r.health.preset": {
    "en": "$5",
    "ko": "$5"
  },
  "yt.guide.r.health.notes": {
    "en": "Wellness, diet plans and workout routines.",
    "ko": "웰니스, 식단, 운동 루틴."
  },
  "yt.guide.r.food.n": {
    "en": "Food & cooking",
    "ko": "음식·요리"
  },
  "yt.guide.r.food.rpm": {
    "en": "$2 – $5",
    "ko": "$2 – $5"
  },
  "yt.guide.r.food.preset": {
    "en": "$3.50",
    "ko": "$3.50"
  },
  "yt.guide.r.food.notes": {
    "en": "Recipes, mukbang and restaurant tours.",
    "ko": "레시피, 먹방, 맛집 투어."
  },
  "yt.guide.r.vlog.n": {
    "en": "Vlog & lifestyle",
    "ko": "일상·브이로그"
  },
  "yt.guide.r.vlog.rpm": {
    "en": "$1.50 – $4",
    "ko": "$1.50 – $4"
  },
  "yt.guide.r.vlog.preset": {
    "en": "$2.50",
    "ko": "$2.50"
  },
  "yt.guide.r.vlog.notes": {
    "en": "Everyday vlogs, travel and family content.",
    "ko": "일상 브이로그, 여행, 가족 콘텐츠."
  },
  "yt.guide.r.gaming.n": {
    "en": "Gaming & entertainment",
    "ko": "게임·엔터테인먼트"
  },
  "yt.guide.r.gaming.rpm": {
    "en": "$1 – $3",
    "ko": "$1 – $3"
  },
  "yt.guide.r.gaming.preset": {
    "en": "$2",
    "ko": "$2"
  },
  "yt.guide.r.gaming.notes": {
    "en": "High view counts but lower RPM.",
    "ko": "조회수는 많지만 RPM은 낮은 편."
  },
  "yt.guide.r.music.n": {
    "en": "Music & kids",
    "ko": "음악·키즈"
  },
  "yt.guide.r.music.rpm": {
    "en": "$0.50 – $2",
    "ko": "$0.50 – $2"
  },
  "yt.guide.r.music.preset": {
    "en": "$1.20",
    "ko": "$1.20"
  },
  "yt.guide.r.music.notes": {
    "en": "Often limited or made-for-kids advertising.",
    "ko": "광고가 제한되거나 아동용으로 분류되는 경우가 많음."
  },
  "yt.guide.r.shorts.n": {
    "en": "YouTube Shorts",
    "ko": "유튜브 쇼츠"
  },
  "yt.guide.r.shorts.rpm": {
    "en": "$0.03 – $0.15",
    "ko": "$0.03 – $0.15"
  },
  "yt.guide.r.shorts.preset": {
    "en": "$0.08",
    "ko": "$0.08"
  },
  "yt.guide.r.shorts.notes": {
    "en": "Pooled Shorts revenue — far lower RPM than long-form.",
    "ko": "풀(pool) 방식으로 나뉘는 쇼츠 수익 — 롱폼보다 RPM이 훨씬 낮음."
  },
  "yt.guide.revNote": {
    "en": "What the ad revenue estimate does not include: channel memberships, Super Thanks and Super Chat, YouTube Premium revenue, sponsorships, affiliate income, merch or tax. It also assumes every view is monetized — ad blockers, unsold ad inventory and non-monetized views push the real RPM lower.",
    "ko": "광고 수익 추정에 포함되지 않는 것: 채널 멤버십, 슈퍼 땡스·슈퍼챗, 유튜브 프리미엄 수익, 스폰서십, 제휴 수익, 굿즈 판매, 세금. 또한 모든 조회에 광고가 붙는다고 가정하므로, 광고 차단기·미판매 광고 지면·수익 미적용 조회가 있으면 실제 RPM은 더 낮아집니다."
  },
  "yt.guide.timeTitle": {
    "en": "How the Shorts & long-form script timer works",
    "ko": "쇼츠·롱폼 대본 시간 계산기 사용법"
  },
  "yt.guide.timeP1": {
    "en": "Paste a script and the timer counts Korean characters (syllables) and English words, detects which language it is — or both, for mixed scripts — and divides by the speaking pace you choose. Korean is counted per character because each Hangul syllable is one spoken beat; English is counted per word. Spaces, punctuation and numbers are not counted as time.",
    "ko": "대본을 붙여넣으면 한국어 글자(음절) 수와 영어 단어 수를 세어 언어를 자동으로 판별하고(섞여 있으면 둘 다 합산), 선택한 말하기 속도로 나눠 예상 재생 시간을 구합니다. 한국어는 한글 음절 하나가 말하는 한 박자라서 글자 수로, 영어는 단어 수로 셉니다. 공백·문장부호·숫자는 시간에 넣지 않습니다."
  },
  "yt.guide.timeFormulaTitle": {
    "en": "The formulas",
    "ko": "계산 공식"
  },
  "yt.guide.timeFormula": {
    "en": "Korean seconds  = Korean characters ÷ (characters per minute ÷ 60)\nEnglish seconds = English words ÷ (words per minute ÷ 60)\nread time       = Korean seconds + English seconds\n\nKorean:  Slow 220 · Normal 290 · Fast 360 characters / min\nEnglish: Slow 110 · Normal 140 · Fast 170 words / min",
    "ko": "한국어 초       = 한국어 글자 수 ÷ (분당 글자 수 ÷ 60)\n영어 초         = 영어 단어 수 ÷ (분당 단어 수 ÷ 60)\n재생 시간       = 한국어 초 + 영어 초\n\n한국어:  느림 220 · 보통 290 · 빠름 360 자/분\n영어:    느림 110 · 보통 140 · 빠름 170 단어/분"
  },
  "yt.guide.timeExample": {
    "en": "Worked example: a 580-character Korean script read at Normal pace (290 characters per minute) takes 580 ÷ 290 = 2 minutes, or 120 seconds. That is 60 seconds over the 60-second Shorts limit yet comfortably inside the 180-second limit. To fit 60 seconds you would cut it to about 290 characters — roughly half.",
    "ko": "계산 예시: 580자의 한국어 대본을 보통 속도(분당 290자)로 읽으면 580 ÷ 290 = 2분, 즉 120초입니다. 쇼츠 60초 기준보다 60초 길지만 180초 기준에는 여유 있게 들어갑니다. 60초에 맞추려면 약 290자, 대략 절반으로 줄여야 합니다."
  },
  "yt.guide.limitsTitle": {
    "en": "Shorts length limits at a glance",
    "ko": "한눈에 보는 쇼츠 길이 제한"
  },
  "yt.guide.limitsP": {
    "en": "YouTube Shorts used to be capped at 60 seconds; since October 2024 you can upload Shorts of up to 3 minutes (180 seconds). Anything longer is a regular long-form video. The table shows how much script fits at each pace:",
    "ko": "유튜브 쇼츠는 예전에는 60초까지만 가능했지만 2024년 10월부터 최대 3분(180초)까지 올릴 수 있습니다. 그보다 길면 일반 롱폼 영상이 됩니다. 아래 표는 말하기 속도별로 각 기준에 들어가는 대본 분량입니다."
  },
  "yt.guide.th.pace": {
    "en": "Pace",
    "ko": "속도"
  },
  "yt.guide.th.koRate": {
    "en": "Korean chars / min",
    "ko": "한국어 자/분"
  },
  "yt.guide.th.enRate": {
    "en": "English words / min",
    "ko": "영어 단어/분"
  },
  "yt.guide.th.ko60": {
    "en": "60 s — Korean chars",
    "ko": "60초 — 한국어 글자"
  },
  "yt.guide.th.en60": {
    "en": "60 s — English words",
    "ko": "60초 — 영어 단어"
  },
  "yt.guide.th.ko180": {
    "en": "180 s — Korean chars",
    "ko": "180초 — 한국어 글자"
  },
  "yt.guide.th.en180": {
    "en": "180 s — English words",
    "ko": "180초 — 영어 단어"
  },
  "yt.guide.tipsTitle": {
    "en": "Five tips for timing a YouTube script",
    "ko": "유튜브 대본 시간을 맞추는 다섯 가지 팁"
  },
  "yt.guide.tips.1": {
    "en": "Aim under the limit, not at it: target 50–55 seconds for a 60-second Short and 165–175 seconds for a 3-minute Short, so pauses and edits do not push you over.",
    "ko": "제한에 딱 맞추기보다 조금 남기세요. 60초 쇼츠는 50~55초, 3분 쇼츠는 165~175초를 목표로 하면 편집과 호흡 때문에 넘치지 않습니다."
  },
  "yt.guide.tips.2": {
    "en": "Read the script aloud once with a stopwatch. The timer gets you close; your own voice confirms it.",
    "ko": "스톱워치를 켜고 대본을 한 번 소리 내어 읽어 보세요. 계산기는 근사치를 주고, 실제 목소리가 최종 확인입니다."
  },
  "yt.guide.tips.3": {
    "en": "Shorts are usually read faster than long-form. Try the Fast pace for punchy voice-over and Normal for talking-head videos.",
    "ko": "쇼츠는 보통 롱폼보다 빠르게 읽습니다. 힘 있는 내레이션은 빠름, 얼굴이 나오는 영상은 보통 속도로 맞춰 보세요."
  },
  "yt.guide.tips.4": {
    "en": "Numbers, URLs and English brand names are spoken differently by every creator — count them by hand if precision matters.",
    "ko": "숫자, URL, 영어 브랜드명은 크리에이터마다 읽는 방식이 다릅니다. 정확도가 중요하면 따로 세어 더하세요."
  },
  "yt.guide.tips.5": {
    "en": "Leave room for the hook and call to action: the first 1–3 seconds and the last 5 seconds are often on-screen text rather than spoken script.",
    "ko": "첫인사와 행동 유도 문구(Call to action) 자리를 남겨 두세요. 첫 1~3초와 마지막 5초는 말이 아니라 자막으로 채우는 경우가 많습니다."
  },
  "yt.guide.timeNote": {
    "en": "This is a reading-time estimate for a single narrator at a steady pace. Music, B-roll pauses, editing and on-screen text change the final length, so use the result as a trimming guide rather than an exact cut.",
    "ko": "한 명의 화자가 일정한 속도로 읽는다는 가정의 예상 재생 시간입니다. 음악, 비롤 구간, 편집, 화면 자막에 따라 최종 길이는 달라지므로 정확한 컷 기준보다는 대본을 다듬는 지침으로 활용하세요."
  },
  "yt.faq.title": {
    "en": "Frequently asked questions",
    "ko": "자주 묻는 질문"
  },
  "yt.faq.q1": {
    "en": "What is YouTube RPM and how is it different from CPM?",
    "ko": "유튜브 RPM과 CPM은 어떻게 다른가요?"
  },
  "yt.faq.a1": {
    "en": "RPM (revenue per mille) is the money a creator actually keeps per 1,000 views after YouTube takes its share. CPM (cost per mille) is what advertisers pay per 1,000 ad impressions. Because creators keep 55% of long-form ad revenue and not every view shows an ad, creator RPM is always lower than advertiser CPM — roughly 55% of it or less.",
    "ko": "RPM(revenue per mille)은 유튜브 몫을 뗀 뒤 크리에이터가 1,000회 조회에서 실제로 챙기는 수익입니다. CPM(cost per mille)은 광고주가 1,000회 노출에 지불하는 비용입니다. 크리에이터는 롱폼 광고 수익의 55%를 받고 모든 조회에 광고가 붙지는 않으므로, 크리에이터 RPM은 항상 광고주 CPM보다 낮습니다(대략 55% 이하)."
  },
  "yt.faq.q2": {
    "en": "How much does YouTube pay creators — what is the 55/45 split?",
    "ko": "유튜브는 크리에이터에게 얼마를 주나요? 55/45 분배는 무엇인가요?"
  },
  "yt.faq.a2": {
    "en": "For standard long-form ads, YouTube pays creators 55% of net ad revenue and keeps 45%. The revenue estimator applies this split explicitly: it shows your 55% share and the 45% YouTube keeps. Shorts revenue works through a pooled model and works out far lower per view — usually a few cents per 1,000 views.",
    "ko": "일반 롱폼 광고의 경우 유튜브는 순광고 수익의 55%를 크리에이터에게 지급하고 45%를 가져갑니다. 이 계산기는 이 분담을 그대로 반영해 내 몫 55%와 유튜브 몫 45%를 함께 보여 줍니다. 쇼츠 수익은 풀(pool) 방식으로 나뉘어 1,000회당 몇 센트 수준으로 훨씬 낮습니다."
  },
  "yt.faq.q3": {
    "en": "How much can I earn from 1,000 or 10,000 views?",
    "ko": "1,000회 또는 10,000회 조회로 얼마를 벌 수 있나요?"
  },
  "yt.faq.a3": {
    "en": "At a creator RPM of $2.50, 1,000 views earn about $2.50 and 10,000 views about $25. In a finance niche at $12 RPM, the same 10,000 views earn about $120. Use the preset that matches your niche and replace it with your own RPM from YouTube Analytics once you have a few months of data.",
    "ko": "크리에이터 RPM이 $2.50이라면 1,000회 조회로 약 $2.50, 10,000회로 약 $25를 법니다. 금융 니치에서 RPM이 $12라면 같은 10,000회 조회가 약 $120이 됩니다. 내 니치에 맞는 프리셋을 고르고, 몇 달치 데이터가 쌓이면 YouTube 분석의 내 RPM으로 바꿔 보세요."
  },
  "yt.faq.q4": {
    "en": "How many Korean characters or English words fit in a 60-second Short?",
    "ko": "60초 쇼츠에는 한국어 몇 자, 영어 몇 단어가 들어가나요?"
  },
  "yt.faq.a4": {
    "en": "At a normal pace (290 Korean characters per minute, 140 English words per minute) a 60-second Short holds about 290 Korean characters or 140 English words. At a slow pace it is about 220 characters or 110 words; at a fast pace about 360 characters or 170 words. For a 3-minute Short, multiply by three.",
    "ko": "보통 속도(한국어 분당 290자, 영어 분당 140단어)에서 60초 쇼츠에는 한국어 약 290자 또는 영어 약 140단어가 들어갑니다. 느린 속도는 약 220자·110단어, 빠른 속도는 약 360자·170단어입니다. 3분 쇼츠라면 세 배로 계산하세요."
  },
  "yt.faq.q5": {
    "en": "How long can YouTube Shorts be?",
    "ko": "유튜브 쇼츠는 최대 몇 초까지 가능한가요?"
  },
  "yt.faq.a5": {
    "en": "Since October 2024, YouTube Shorts can be up to 3 minutes (180 seconds) long; the classic limit was 60 seconds. Anything longer is published as a regular long-form video. The timer checks your script against both the 60-second and the 180-second limits.",
    "ko": "2024년 10월부터 유튜브 쇼츠는 최대 3분(180초)까지 올릴 수 있고, 기존 기준은 60초였습니다. 그보다 길면 일반 롱폼 영상으로 게시됩니다. 이 계산기는 대본을 60초와 180초 두 기준에 모두 대조해 줍니다."
  },
  "yt.faq.q6": {
    "en": "Is my script stored or uploaded anywhere?",
    "ko": "입력한 대본은 어딘가에 저장되거나 전송되나요?"
  },
  "yt.faq.a6": {
    "en": "No. The timer and the revenue estimator run entirely in your browser with local JavaScript. The script you paste is never sent to a server, and nothing is saved — closing the tab clears everything.",
    "ko": "아니요. 대본 시간 계산기와 수익 계산기 모두 브라우저 안의 로컬 자바스크립트로만 실행됩니다. 붙여넣은 대본은 서버로 전송되지 않으며 아무것도 저장되지 않습니다. 탭을 닫으면 모두 사라집니다."
  }
};

  if (window.RPI18N) window.RPI18N.register(STRINGS);

  var DAYS_PER_MONTH = 365 / 12;
  var CREATOR_SHARE = 0.55;
  var YT_SHARE = 0.45;

  var NICHES = [
    { id: 'finance', rpm: 12 },
    { id: 'tech', rpm: 8 },
    { id: 'education', rpm: 6 },
    { id: 'health', rpm: 5 },
    { id: 'food', rpm: 3.5 },
    { id: 'vlog', rpm: 2.5 },
    { id: 'gaming', rpm: 2 },
    { id: 'music', rpm: 1.2 },
    { id: 'shorts', rpm: 0.08 }
  ];

  var PACES = {
    slow: { koCpm: 220, enWpm: 110, labelKey: 'yt.time.paceSlow' },
    normal: { koCpm: 290, enWpm: 140, labelKey: 'yt.time.paceNormal' },
    fast: { koCpm: 360, enWpm: 170, labelKey: 'yt.time.paceFast' }
  };

  var revState = null;
  var timeState = null;
  var lastFromText = false;

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */

  function t(key, vars) {
    if (window.RPI18N) return window.RPI18N.t(key, vars);
    return '';
  }

  function $(id) {
    return document.getElementById(id);
  }

  function esc(value) {
    return String(value).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function pad2(n) {
    return (n < 10 ? '0' : '') + n;
  }

  function parseNum(value) {
    if (value === null || value === undefined) return NaN;
    var s = String(value).trim().replace(/,/g, '');
    if (s === '') return NaN;
    return Number(s);
  }

  function fmtInt(v) {
    return new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(Math.round(v));
  }

  function fmtRate(v) {
    return new Intl.NumberFormat('en-US', { maximumFractionDigits: 1 }).format(v);
  }

  function fmtMoney(v) {
    if (!isFinite(v)) return '$0.00';
    return '$' + new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(v);
  }

  function fmtDuration(totalSeconds) {
    var s = Math.max(0, Math.round(totalSeconds));
    var h = Math.floor(s / 3600);
    var m = Math.floor((s % 3600) / 60);
    var r = s % 60;
    if (h > 0) return h + ':' + pad2(m) + ':' + pad2(r);
    return m + ':' + pad2(r);
  }

  function statCard(label, value) {
    return (
      '<div class="stat"><span class="stat-label">' + esc(label) +
      '</span><span class="stat-value">' + esc(value) + '</span></div>'
    );
  }

  function bdRow(label, sub, value, total) {
    return (
      '<li class="breakdown-row' + (total ? ' breakdown-row--total' : '') +
      '"><span class="bd-label">' + esc(label) +
      (sub ? '<small>' + esc(sub) + '</small>' : '') +
      '</span><strong>' + esc(value) + '</strong></li>'
    );
  }

  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-1000px';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (e) {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok;
  }

  function copyText(text, done) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(
        function () { done(true); },
        function () { done(fallbackCopy(text)); }
      );
    } else {
      done(fallbackCopy(text));
    }
  }

  function flashStatus(el, message, ok) {
    if (!el) return;
    el.textContent = message;
    el.style.color = ok ? '' : 'var(--danger)';
    window.clearTimeout(el._timer);
    el._timer = window.setTimeout(function () {
      el.textContent = '';
      el.style.color = '';
    }, 4000);
  }

  /* ------------------------------------------------------------------------
     Tabs (Revenue estimator / Script timer)
     ------------------------------------------------------------------------ */

  function initTabs() {
    var radios = document.querySelectorAll('input[name="yt-mode"]');
    function show() {
      var mode = 'revenue';
      for (var i = 0; i < radios.length; i++) {
        if (radios[i].checked) mode = radios[i].value;
      }
      var rev = $('yt-panel-revenue');
      var tm = $('yt-panel-timer');
      if (rev) rev.hidden = mode !== 'revenue';
      if (tm) tm.hidden = mode !== 'timer';
    }
    for (var i = 0; i < radios.length; i++) {
      radios[i].addEventListener('change', show);
    }
    show();
  }

  /* ------------------------------------------------------------------------
     Tool A — YouTube revenue estimator
     ------------------------------------------------------------------------ */

  function nicheForRpm(rpm) {
    for (var i = 0; i < NICHES.length; i++) {
      if (Math.abs(NICHES[i].rpm - rpm) < 1e-9) return NICHES[i].id;
    }
    return null;
  }

  function computeRevenue() {
    var form = $('yt-rev-form');
    if (!form) return;
    var nicheSel = $('yt-niche');
    var rpmInput = $('yt-rpm');
    var cpmBox = $('yt-cpm');
    var dailyInput = $('yt-daily');
    var monthlyInput = $('yt-monthly');
    var errBox = $('yt-rev-error');

    var daily = parseNum(dailyInput.value);
    var monthly = parseNum(monthlyInput.value);
    var rpm = parseNum(rpmInput.value);
    var isCpm = !!(cpmBox && cpmBox.checked);

    var message = '';
    if (isNaN(daily) || daily < 0 || isNaN(monthly) || monthly < 0) message = t('yt.rev.errViews');
    else if (isNaN(rpm) || rpm <= 0) message = t('yt.rev.errRpm');

    if (errBox) {
      errBox.textContent = message;
      errBox.hidden = !message;
    }
    if (message) {
      revState = null;
      renderRevenue();
      return;
    }

    var effRpm = isCpm ? rpm * CREATOR_SHARE : rpm;
    var adCpm = effRpm / CREATOR_SHARE;
    var dailyRev = daily / 1000 * effRpm;
    var monthlyRev = monthly / 1000 * effRpm;
    var yearlyRev = monthlyRev * 12;
    var grossMonthly = monthlyRev / CREATOR_SHARE;
    var ytCut = grossMonthly * YT_SHARE;

    revState = {
      daily: daily,
      monthly: monthly,
      rpm: rpm,
      isCpm: isCpm,
      effRpm: effRpm,
      adCpm: adCpm,
      dailyRev: dailyRev,
      monthlyRev: monthlyRev,
      yearlyRev: yearlyRev,
      grossMonthly: grossMonthly,
      ytCut: ytCut,
      niche: nicheSel ? nicheSel.value : 'custom'
    };
    renderRevenue();
  }

  function renderRevenue() {
    var primary = $('yt-rev-primary-value');
    var sub = $('yt-rev-primary-sub');
    var statsEl = $('yt-rev-stats');
    var bdEl = $('yt-rev-breakdown');
    if (!primary) return;
    var r = revState;
    if (!r) {
      primary.textContent = '—';
      if (sub) sub.textContent = '';
      if (statsEl) statsEl.innerHTML = '';
      if (bdEl) bdEl.innerHTML = '';
      return;
    }
    primary.textContent = fmtMoney(r.monthlyRev);
    if (sub) {
      sub.textContent = t('yt.rev.primarySub', { day: fmtMoney(r.dailyRev), year: fmtMoney(r.yearlyRev) });
    }
    if (statsEl) {
      statsEl.innerHTML = [
        statCard(t('yt.rev.stat.daily'), fmtMoney(r.dailyRev)),
        statCard(t('yt.rev.stat.yearly'), fmtMoney(r.yearlyRev)),
        statCard(t('yt.rev.stat.rpm'), fmtMoney(r.effRpm)),
        statCard(t('yt.rev.stat.views'), fmtInt(r.monthly))
      ].join('');
    }
    if (bdEl) {
      bdEl.innerHTML = [
        bdRow(t('yt.rev.bd.views'), t('yt.rev.bd.viewsSub', { daily: fmtInt(r.daily) }), fmtInt(r.monthly)),
        bdRow(t('yt.rev.bd.gross'), t('yt.rev.bd.grossSub'), fmtMoney(r.grossMonthly)),
        bdRow(t('yt.rev.bd.ytcut'), t('yt.rev.bd.ytcutSub'), '\u2212 ' + fmtMoney(r.ytCut)),
        bdRow(t('yt.rev.bd.mine'), t('yt.rev.bd.mineSub'), fmtMoney(r.monthlyRev), true),
        bdRow(t('yt.rev.bd.cpmEq'), t('yt.rev.bd.cpmEqSub'), fmtMoney(r.adCpm))
      ].join('');
    }
  }

  function buildRevenueCopy() {
    var r = revState;
    if (!r) return '';
    var lines = [];
    lines.push(t('yt.copy.revTitle'));
    lines.push(t('yt.copy.revViews', {
      daily: fmtInt(r.daily),
      monthly: fmtInt(r.monthly),
      yearly: fmtInt(r.monthly * 12)
    }));
    lines.push(r.isCpm
      ? t('yt.copy.revRpmCpm', { rpm: fmtMoney(r.effRpm), cpm: fmtMoney(r.rpm) })
      : t('yt.copy.revRpm', { rpm: fmtMoney(r.effRpm) }));
    lines.push(t('yt.copy.revEst', {
      day: fmtMoney(r.dailyRev),
      month: fmtMoney(r.monthlyRev),
      year: fmtMoney(r.yearlyRev)
    }));
    lines.push(SITE_URL);
    return lines.join('\n');
  }

  function initRevenue() {
    var form = $('yt-rev-form');
    if (!form) return;
    var daily = $('yt-daily');
    var monthly = $('yt-monthly');
    var rpm = $('yt-rpm');
    var niche = $('yt-niche');
    var cpm = $('yt-cpm');
    var copyBtn = $('yt-rev-copy');
    var statusEl = $('yt-rev-copy-status');

    if (daily && monthly) {
      daily.addEventListener('input', function () {
        var v = parseNum(daily.value);
        if (!isNaN(v) && v >= 0) monthly.value = Math.round(v * DAYS_PER_MONTH);
        computeRevenue();
      });
      monthly.addEventListener('input', function () {
        var v = parseNum(monthly.value);
        if (!isNaN(v) && v >= 0) daily.value = Math.round(v / DAYS_PER_MONTH);
        computeRevenue();
      });
    }
    if (rpm && niche) {
      rpm.addEventListener('input', function () {
        var v = parseNum(rpm.value);
        var id = isNaN(v) ? null : nicheForRpm(v);
        niche.value = id || 'custom';
        computeRevenue();
      });
      niche.addEventListener('change', function () {
        for (var i = 0; i < NICHES.length; i++) {
          if (NICHES[i].id === niche.value) {
            rpm.value = NICHES[i].rpm;
            break;
          }
        }
        computeRevenue();
      });
    }
    if (cpm) cpm.addEventListener('change', computeRevenue);
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      computeRevenue();
    });
    form.addEventListener('reset', function () {
      window.setTimeout(computeRevenue, 0);
    });
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        if (!revState) return;
        copyText(buildRevenueCopy(), function (ok) {
          flashStatus(statusEl, ok ? t('yt.rev.copyDone') : t('yt.rev.copyFail'), ok);
        });
      });
    }
    computeRevenue();
  }

  /* ------------------------------------------------------------------------
     Tool B — Shorts & long-form script timer
     ------------------------------------------------------------------------ */

  function analyzeScript(text) {
    var hangul = (text.match(/[\uAC00-\uD7A3\u1100-\u11FF\u3130-\u318F]/g) || []).length;
    var wordsArr = text.match(/[A-Za-z][A-Za-z\u2019'\-]*/g) || [];
    var words = wordsArr.length;
    var codePoints = 0;
    for (var i = 0; i < text.length; i++) {
      var code = text.charCodeAt(i);
      if (code >= 0xD800 && code <= 0xDBFF) {
        codePoints += 1;
        i += 1;
      } else {
        codePoints += 1;
      }
    }
    var hasKo = hangul > 0;
    var hasEn = words > 0;
    var langCode = hasKo && hasEn ? 'mixed' : hasKo ? 'ko' : hasEn ? 'en' : 'none';
    return { hangul: hangul, words: words, langCode: langCode, charsWithSpaces: codePoints };
  }

  function currentPace() {
    var name = 'normal';
    var radios = document.querySelectorAll('input[name="yt-pace"]');
    for (var i = 0; i < radios.length; i++) {
      if (radios[i].checked) {
        name = radios[i].value;
        break;
      }
    }
    if (!PACES[name]) name = 'normal';
    var pace = PACES[name];
    return { name: name, koCpm: pace.koCpm, enWpm: pace.enWpm, labelKey: pace.labelKey };
  }

  function computeTimer() {
    var form = $('yt-time-form');
    if (!form) return;
    var scriptEl = $('yt-script');
    var charsEl = $('yt-chars');
    var wordsEl = $('yt-words');
    var text = scriptEl ? scriptEl.value : '';
    var fromText = /[\uAC00-\uD7A3A-Za-z]/.test(text);
    var hangul = 0;
    var words = 0;
    var charsWithSpaces = null;
    var langCode = 'none';

    if (fromText) {
      var a = analyzeScript(text);
      hangul = a.hangul;
      words = a.words;
      langCode = a.langCode;
      charsWithSpaces = a.charsWithSpaces;
      if (charsEl) {
        charsEl.value = hangul;
        charsEl.readOnly = true;
        charsEl.classList.add('yt-readonly');
      }
      if (wordsEl) {
        wordsEl.value = words;
        wordsEl.readOnly = true;
        wordsEl.classList.add('yt-readonly');
      }
    } else {
      if (charsEl) {
        charsEl.readOnly = false;
        charsEl.classList.remove('yt-readonly');
      }
      if (wordsEl) {
        wordsEl.readOnly = false;
        wordsEl.classList.remove('yt-readonly');
      }
      if (lastFromText) {
        // The pasted script was cleared: drop the counts that came from it.
        if (charsEl) charsEl.value = '';
        if (wordsEl) wordsEl.value = '';
      }
      var c = parseInt(charsEl ? charsEl.value : '', 10);
      var w = parseInt(wordsEl ? wordsEl.value : '', 10);
      hangul = isFinite(c) && c > 0 ? c : 0;
      words = isFinite(w) && w > 0 ? w : 0;
      if (hangul > 0 && words > 0) langCode = 'mixed';
      else if (hangul > 0) langCode = 'ko';
      else if (words > 0) langCode = 'en';
    }
    lastFromText = fromText;

    var pace = currentPace();
    var koRate = pace.koCpm / 60;
    var enRate = pace.enWpm / 60;

    if (hangul === 0 && words === 0) {
      timeState = null;
      renderTimer();
      return;
    }

    var koSec = hangul / koRate;
    var enSec = words / enRate;
    var secExact = koSec + enSec;
    var sec = Math.max(1, Math.round(secExact));

    var fit60 = sec <= 60;
    var left60 = Math.max(0, 60 - sec);
    var over60 = Math.max(0, sec - 60);
    var pct60 = over60 > 0 ? Math.min(100, Math.max(1, Math.round((secExact - 60) / secExact * 100))) : 0;
    var fit180 = sec <= 180;
    var left180 = Math.max(0, 180 - sec);
    var over180 = Math.max(0, sec - 180);
    var pct180 = over180 > 0 ? Math.min(100, Math.max(1, Math.round((secExact - 180) / secExact * 100))) : 0;

    function cutUnits(limit) {
      if (secExact <= limit) return { chars: 0, words: 0 };
      var ratio = 1 - limit / secExact;
      return { chars: Math.ceil(hangul * ratio), words: Math.ceil(words * ratio) };
    }

    timeState = {
      fromText: fromText,
      hangul: hangul,
      words: words,
      charsWithSpaces: charsWithSpaces,
      langCode: langCode,
      sec: sec,
      secExact: secExact,
      koSec: koSec,
      enSec: enSec,
      koCpm: pace.koCpm,
      enWpm: pace.enWpm,
      paceLabelKey: pace.labelKey,
      fit60: fit60, left60: left60, over60: over60, pct60: pct60,
      fit180: fit180, left180: left180, over180: over180, pct180: pct180,
      cut60: cutUnits(60),
      cut180: cutUnits(180),
      max60ko: Math.floor(pace.koCpm),
      max60en: Math.floor(pace.enWpm),
      max180ko: Math.floor(pace.koCpm * 3),
      max180en: Math.floor(pace.enWpm * 3)
    };
    renderTimer();
  }

  function cutSub(r, cut, pct) {
    if (r.hangul > 0 && r.words > 0) {
      return t('yt.time.bd.cut60Sub', { chars: fmtInt(cut.chars), words: fmtInt(cut.words), pct: pct });
    }
    if (r.hangul > 0) return t('yt.time.bd.cutKoSub', { chars: fmtInt(cut.chars), pct: pct });
    return t('yt.time.bd.cutEnSub', { words: fmtInt(cut.words), pct: pct });
  }

  function renderTimer() {
    var primary = $('yt-time-primary-value');
    var sub = $('yt-time-primary-sub');
    var limitsEl = $('yt-time-limits');
    var statsEl = $('yt-time-stats');
    var bdEl = $('yt-time-breakdown');
    if (!primary) return;
    var r = timeState;
    if (!r) {
      primary.textContent = '—';
      if (sub) sub.textContent = t('yt.time.empty');
      if (limitsEl) limitsEl.innerHTML = '';
      if (statsEl) statsEl.innerHTML = '';
      if (bdEl) bdEl.innerHTML = '';
      return;
    }
    var langLabel = t('yt.lang.' + r.langCode);
    primary.textContent = fmtDuration(r.sec);
    if (sub) {
      sub.textContent = t('yt.time.primarySub', {
        sec: fmtInt(r.sec),
        pace: t(r.paceLabelKey),
        lang: langLabel
      });
    }
    if (limitsEl) {
      var box60 = r.fit60
        ? '<div class="yt-limit is-ok">' + esc(t('yt.time.ok60', { left: fmtInt(r.left60) })) + '</div>'
        : '<div class="yt-limit is-over">' + esc(t('yt.time.over60', { over: fmtInt(r.over60), pct: r.pct60 })) + '</div>';
      var box180 = r.fit180
        ? '<div class="yt-limit is-ok">' + esc(t('yt.time.ok180', { left: fmtInt(r.left180) })) + '</div>'
        : '<div class="yt-limit is-over">' + esc(t('yt.time.over180', { over: fmtInt(r.over180), pct: r.pct180 })) + '</div>';
      limitsEl.innerHTML = box60 + box180;
    }
    if (statsEl) {
      statsEl.innerHTML = [
        statCard(t('yt.time.statChars'), fmtInt(r.hangul)),
        statCard(t('yt.time.statWords'), fmtInt(r.words)),
        statCard(t('yt.time.statLang'), langLabel),
        statCard(t('yt.time.statSeconds'), t('yt.time.unitSec', { n: fmtInt(r.sec) }))
      ].join('');
    }
    if (bdEl) {
      var rows = [];
      if (r.hangul > 0) {
        rows.push(bdRow(
          t('yt.time.bd.ko'),
          t('yt.time.bd.koSub', { chars: fmtInt(r.hangul), rate: fmtRate(r.koCpm) }),
          fmtDuration(r.koSec)
        ));
      }
      if (r.words > 0) {
        rows.push(bdRow(
          t('yt.time.bd.en'),
          t('yt.time.bd.enSub', { words: fmtInt(r.words), rate: fmtRate(r.enWpm) }),
          fmtDuration(r.enSec)
        ));
      }
      if (r.fromText && r.charsWithSpaces !== null) {
        rows.push(bdRow(t('yt.time.bd.spaces'), t('yt.time.bd.spacesSub'), fmtInt(r.charsWithSpaces)));
      }
      rows.push(bdRow(
        t('yt.time.bd.max60'),
        t('yt.time.bd.max60Sub', { chars: fmtInt(r.max60ko), words: fmtInt(r.max60en) }),
        fmtDuration(60)
      ));
      rows.push(bdRow(
        t('yt.time.bd.max180'),
        t('yt.time.bd.max180Sub', { chars: fmtInt(r.max180ko), words: fmtInt(r.max180en) }),
        fmtDuration(180)
      ));
      if (!r.fit60) {
        rows.push(bdRow(
          t('yt.time.bd.cut60'),
          cutSub(r, r.cut60, r.pct60),
          '\u2212 ' + t('yt.time.unitSec', { n: fmtInt(r.over60) })
        ));
      }
      if (!r.fit180) {
        rows.push(bdRow(
          t('yt.time.bd.cut180'),
          cutSub(r, r.cut180, r.pct180),
          '\u2212 ' + t('yt.time.unitSec', { n: fmtInt(r.over180) })
        ));
      }
      bdEl.innerHTML = rows.join('');
    }
  }

  function buildTimerCopy() {
    var r = timeState;
    if (!r) return '';
    var lines = [];
    lines.push(t('yt.time.copyTitle'));
    lines.push(t('yt.time.copyLine', {
      dur: fmtDuration(r.sec),
      sec: fmtInt(r.sec),
      pace: t(r.paceLabelKey),
      lang: t('yt.lang.' + r.langCode)
    }));
    lines.push(t('yt.time.copyCounts', { ko: fmtInt(r.hangul), en: fmtInt(r.words) }));
    lines.push(r.fit60
      ? t('yt.time.copy60fit', { left: fmtInt(r.left60) })
      : t('yt.time.copy60over', { over: fmtInt(r.over60), pct: r.pct60 }));
    lines.push(r.fit180
      ? t('yt.time.copy180fit', { left: fmtInt(r.left180) })
      : t('yt.time.copy180over', { over: fmtInt(r.over180), pct: r.pct180 }));
    lines.push(SITE_URL);
    return lines.join('\n');
  }

  function initTimer() {
    var form = $('yt-time-form');
    if (!form) return;
    var script = $('yt-script');
    var chars = $('yt-chars');
    var words = $('yt-words');
    var copyBtn = $('yt-time-copy');
    var statusEl = $('yt-time-copy-status');
    var paceRadios = document.querySelectorAll('input[name="yt-pace"]');

    if (script) script.addEventListener('input', computeTimer);
    if (chars) chars.addEventListener('input', computeTimer);
    if (words) words.addEventListener('input', computeTimer);
    for (var i = 0; i < paceRadios.length; i++) {
      paceRadios[i].addEventListener('change', computeTimer);
    }
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      computeTimer();
    });
    form.addEventListener('reset', function () {
      window.setTimeout(computeTimer, 0);
    });
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        if (!timeState) return;
        copyText(buildTimerCopy(), function (ok) {
          flashStatus(statusEl, ok ? t('yt.time.copyDone') : t('yt.time.copyFail'), ok);
        });
      });
    }
    computeTimer();
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */

  function boot() {
    initTabs();
    initRevenue();
    initTimer();
    if (window.RPI18N) {
      window.RPI18N.onChange(function () {
        computeRevenue();
        computeTimer();
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
