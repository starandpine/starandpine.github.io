/* ==========================================================================
   RatePuffin — Compound Interest & Savings Goal Calculator
   100% client-side JavaScript. No server, no upload, no external API.
   ========================================================================== */

(function () {
  'use strict';

  var SITE_URL = 'https://starandpine.github.io/compound-interest-calculator.html';
  var STRINGS = {
  "ci.meta.title": {
    "en": "Compound Interest & Savings Goal Calculator — RatePuffin",
    "ko": "복리·목표 저축 계산기 — RatePuffin"
  },
  "ci.meta.desc": {
    "en": "See how savings grow with compound interest: starting amount, monthly contribution, return rate, years, tax and compounding frequency, with a yearly table.",
    "ko": "초기 원금, 월 납입액, 연 수익률, 기간, 세율, 복리 주기를 넣으면 최종 자산과 연도별 요약표를 보여 주는 복리 계산기입니다."
  },
  "ci.crumb": {
    "en": "Compound Interest Calculator",
    "ko": "복리 계산기"
  },
  "ci.h1": {
    "en": "Compound Interest Calculator",
    "ko": "복리·목표 저축 계산기"
  },
  "ci.lead": {
    "en": "Watch a starting amount and steady monthly contributions grow over time. Enter your return rate, time horizon, tax and compounding frequency to see the final after-tax balance and a year-by-year breakdown.",
    "ko": "초기 원금과 매달 꾸준히 넣는 돈이 시간이 지나며 어떻게 불어나는지 확인하세요. 수익률, 기간, 세율, 복리 주기를 넣으면 세후 최종 잔액과 연도별 요약표가 나옵니다."
  },
  "ci.badge1": {
    "en": "After-tax result",
    "ko": "세후 결과"
  },
  "ci.badge2": {
    "en": "Year-by-year table",
    "ko": "연도별 요약표"
  },
  "ci.badge3": {
    "en": "Bilingual EN / KO",
    "ko": "한국어·영어 지원"
  },
  "ci.form.title": {
    "en": "Your inputs",
    "ko": "입력 값"
  },
  "ci.principal": {
    "en": "Starting amount",
    "ko": "초기 원금"
  },
  "ci.principal.hint": {
    "en": "What you invest or save today.",
    "ko": "지금 이미 넣어 둔 금액입니다."
  },
  "ci.monthly": {
    "en": "Monthly contribution",
    "ko": "월 납입액"
  },
  "ci.monthly.hint": {
    "en": "Added at the end of each month.",
    "ko": "매달 말에 추가로 넣는 금액입니다."
  },
  "ci.rate": {
    "en": "Annual return rate",
    "ko": "연 수익률"
  },
  "ci.rate.hint": {
    "en": "Average yearly return before tax, e.g. 5–8%.",
    "ko": "세전 연평균 수익률입니다. 예: 5~8%."
  },
  "ci.years": {
    "en": "Years",
    "ko": "기간"
  },
  "ci.years.hint": {
    "en": "How long the money stays invested (1–60).",
    "ko": "돈을 굴리는 기간입니다. 1~60년."
  },
  "ci.tax": {
    "en": "Tax on gains",
    "ko": "이익 세율"
  },
  "ci.tax.hint": {
    "en": "Applied once to total interest at the end.",
    "ko": "마지막에 총이자에 한 번 적용합니다."
  },
  "ci.compound": {
    "en": "Compounding frequency",
    "ko": "복리 주기"
  },
  "ci.compound.hint": {
    "en": "How often interest is added to the balance.",
    "ko": "이자가 잔액에 더해지는 주기입니다."
  },
  "ci.compound.monthly": {
    "en": "Monthly",
    "ko": "월 복리"
  },
  "ci.compound.quarterly": {
    "en": "Quarterly",
    "ko": "분기 복리"
  },
  "ci.compound.annually": {
    "en": "Annually",
    "ko": "연 복리"
  },
  "ci.compound.daily": {
    "en": "Daily",
    "ko": "일 복리"
  },
  "ci.currency": {
    "en": "Currency",
    "ko": "통화"
  },
  "ci.currency.hint": {
    "en": "Only changes the symbol shown.",
    "ko": "표시 기호만 바뀝니다."
  },
  "ci.field.years": {
    "en": "yrs",
    "ko": "년"
  },
  "ci.result.title": {
    "en": "Your result",
    "ko": "계산 결과"
  },
  "ci.res.label": {
    "en": "Balance after tax",
    "ko": "세후 최종 잔액"
  },
  "ci.res.sub": {
    "en": "In {years} years at {rate}% — {multiple}× the money you put in.",
    "ko": "{years}년 후 연 {rate}% 기준 — 납입 원금의 {multiple}배."
  },
  "ci.res.stat.contrib": {
    "en": "Total contributed",
    "ko": "총 납입 원금"
  },
  "ci.res.stat.interest": {
    "en": "Interest earned (before tax)",
    "ko": "이자 (세전)"
  },
  "ci.res.stat.tax": {
    "en": "Tax on gains",
    "ko": "이익 세금"
  },
  "ci.res.stat.profit": {
    "en": "After-tax interest",
    "ko": "세후 이익"
  },
  "ci.res.bdAria": {
    "en": "How the final balance is built",
    "ko": "최종 잔액 구성"
  },
  "ci.bd.principal": {
    "en": "Starting amount",
    "ko": "초기 원금"
  },
  "ci.bd.contribs": {
    "en": "Monthly contributions",
    "ko": "월 납입 합계"
  },
  "ci.bd.contribsSub": {
    "en": "{m} a month × {n} months",
    "ko": "월 {m} × {n}개월"
  },
  "ci.bd.totalContrib": {
    "en": "Total contributed",
    "ko": "총 납입 원금"
  },
  "ci.bd.interest": {
    "en": "Interest earned",
    "ko": "이자"
  },
  "ci.bd.interestSub": {
    "en": "{freq} compounding, {rate}% a year",
    "ko": "{freq} · 연 {rate}%"
  },
  "ci.bd.gross": {
    "en": "Balance before tax",
    "ko": "세전 잔액"
  },
  "ci.bd.tax": {
    "en": "Tax on gains ({pct}%)",
    "ko": "이익 세금 ({pct}%)"
  },
  "ci.bd.net": {
    "en": "Balance after tax",
    "ko": "세후 최종 잔액"
  },
  "ci.bar.contrib": {
    "en": "Your contributions",
    "ko": "내가 넣은 돈"
  },
  "ci.bar.growth": {
    "en": "After-tax growth",
    "ko": "세후 불어난 돈"
  },
  "ci.res.meta": {
    "en": "Estimates only. Investment returns are not guaranteed and inflation is not subtracted.",
    "ko": "참고용 추정치입니다. 투자 수익은 보장되지 않으며 물가상승률은 반영하지 않았습니다."
  },
  "ci.copy": {
    "en": "Copy results",
    "ko": "결과 복사"
  },
  "ci.copyDone": {
    "en": "Projection copied to clipboard!",
    "ko": "계산 결과를 클립보드에 복사했습니다!"
  },
  "ci.copyFail": {
    "en": "Could not copy — select the numbers and copy manually.",
    "ko": "복사하지 못했습니다. 숫자를 선택해 직접 복사해 주세요."
  },
  "ci.reset": {
    "en": "Reset to defaults",
    "ko": "기본값으로 되돌리기"
  },
  "ci.err.empty": {
    "en": "Enter a starting amount or a monthly contribution greater than 0.",
    "ko": "초기 원금이나 월 납입액 중 하나는 0보다 커야 합니다."
  },
  "ci.err.principal": {
    "en": "Enter a starting amount of 0 or more.",
    "ko": "초기 원금은 0 이상으로 입력하세요."
  },
  "ci.err.monthly": {
    "en": "Enter a monthly contribution of 0 or more.",
    "ko": "월 납입액은 0 이상으로 입력하세요."
  },
  "ci.err.rate": {
    "en": "Enter an annual return between 0 and 50%.",
    "ko": "연 수익률은 0~50% 사이로 입력하세요."
  },
  "ci.err.years": {
    "en": "Enter a number of years between 1 and 60.",
    "ko": "기간은 1~60년 사이로 입력하세요."
  },
  "ci.err.tax": {
    "en": "Tax must be between 0 and 89%.",
    "ko": "세율은 0~89% 사이여야 합니다."
  },
  "ci.copy.title": {
    "en": "Compound interest projection — RatePuffin",
    "ko": "복리 계산 결과 — RatePuffin"
  },
  "ci.copy.result": {
    "en": "After-tax balance in {years} years: {net}",
    "ko": "{years}년 후 세후 잔액: {net}"
  },
  "ci.copy.contrib": {
    "en": "Contributions: {c} · Interest before tax: {i} · Tax: {t}",
    "ko": "납입 원금: {c} · 세전 이자: {i} · 세금: {t}"
  },
  "ci.copy.line": {
    "en": "Year {y}: {bal} (contributions {c}, interest {i})",
    "ko": "{y}년차: {bal} (납입 {c}, 이자 {i})"
  },
  "ci.copy.url": {
    "en": "https://starandpine.github.io/compound-interest-calculator.html",
    "ko": "https://starandpine.github.io/compound-interest-calculator.html"
  },
  "ci.table.title": {
    "en": "Year-by-year summary",
    "ko": "연도별 요약"
  },
  "ci.table.p": {
    "en": "Balance before tax is the account value at the end of each year. The after-tax balance shows what you would keep if the interest earned so far were taxed at your rate.",
    "ko": "세전 잔액은 매년 말 계좌 평가액이고, 세후 잔액은 그 시점까지의 이자에 세율을 적용했을 때 남는 금액입니다."
  },
  "ci.table.th.year": {
    "en": "Year",
    "ko": "연차"
  },
  "ci.table.th.contrib": {
    "en": "Total contributed",
    "ko": "누적 납입"
  },
  "ci.table.th.interest": {
    "en": "Interest earned",
    "ko": "누적 이자"
  },
  "ci.table.th.balance": {
    "en": "Balance before tax",
    "ko": "세전 잔액"
  },
  "ci.table.th.aftertax": {
    "en": "After-tax balance",
    "ko": "세후 잔액"
  },
  "ci.table.rowLabel": {
    "en": "Year {y}",
    "ko": "{y}년차"
  },
  "ci.table.scrollAria": {
    "en": "Year-by-year compound interest table",
    "ko": "연도별 복리 계산 표"
  },
  "ci.table.empty": {
    "en": "Enter valid inputs above to see the year-by-year table.",
    "ko": "위에 값을 올바르게 입력하면 연도별 표가 표시됩니다."
  },
  "ci.guide.h2a": {
    "en": "How compound interest works",
    "ko": "복리, 이렇게 계산합니다"
  },
  "ci.guide.p1": {
    "en": "Compound interest means you earn a return on your returns. Each period, interest is added to the balance, and the next period's interest is calculated on the larger amount. Over long periods, that extra interest does more work than your contributions.",
    "ko": "복리란 이자에 다시 이자가 붙는 것입니다. 한 기간의 이자를 잔액에 더하고, 다음 기간에는 늘어난 잔액을 기준으로 이자를 계산합니다. 기간이 길어질수록 이자가 다시 낳은 이자가 내가 넣은 돈보다 더 큰 몫을 차지합니다."
  },
  "ci.guide.p2": {
    "en": "The calculator adds your monthly contribution at the end of each month, grows the balance at an effective monthly rate that matches your chosen compounding frequency, and records a snapshot at the end of every year.",
    "ko": "이 계산기는 매달 말에 월 납입액을 더하고, 선택한 복리 주기에 맞춘 월 실효이율로 잔액을 불린 뒤, 매년 말의 모습을 기록합니다."
  },
  "ci.guide.stepsTitle": {
    "en": "Step by step",
    "ko": "계산 순서"
  },
  "ci.guide.step1": {
    "en": "Set the starting amount. This is the money already invested on day one.",
    "ko": "초기 원금: 첫날 이미 넣어 둔 금액입니다."
  },
  "ci.guide.step2": {
    "en": "Add a monthly contribution. Regular deposits are what turn a modest start into a large balance over time.",
    "ko": "월 납입액: 매달 꾸준히 넣는 돈이 작은 시작을 큰 잔액으로 키웁니다."
  },
  "ci.guide.step3": {
    "en": "Choose an annual return. Use a realistic average — a savings account might pay 2–4%, while a diversified stock portfolio has historically averaged roughly 7% a year before inflation and tax. Returns are not guaranteed.",
    "ko": "연 수익률: 현실적인 평균값을 넣으세요. 예금은 연 2~4% 정도이고, 분산 투자한 주식 포트폴리오는 물가와 세금 전 기준으로 역사적으로 연 7% 안팎이었습니다. 수익은 보장되지 않습니다."
  },
  "ci.guide.step4": {
    "en": "Pick the compounding frequency. More frequent compounding gives a slightly higher effective annual rate.",
    "ko": "복리 주기: 주기가 짧을수록 실효 연수익률이 조금 더 높아집니다."
  },
  "ci.guide.step5": {
    "en": "Apply tax. The calculator applies your tax rate once to the total interest at the end, as if gains were taxed when you withdraw.",
    "ko": "세금: 이익에 대한 세율을 마지막에 총이자에 한 번 적용합니다. 인출할 때 과세된다고 가정하는 방식입니다."
  },
  "ci.guide.formulaTitle": {
    "en": "The formula",
    "ko": "공식"
  },
  "ci.guide.formula": {
    "en": "effective monthly rate = (1 + annual rate ÷ n)^(n ÷ 12) − 1\nbalance each month     = balance × (1 + monthly rate) + monthly contribution\n\ntotal contributed = starting amount + monthly contribution × months\ninterest earned   = final balance − total contributed\ntax on gains      = interest earned × tax rate\nafter-tax balance = total contributed + interest earned − tax on gains\n\neffective annual rate = (1 + annual rate ÷ n)^n − 1\n(n = compounding periods per year: 12 monthly, 4 quarterly, 1 annually, 365 daily)",
    "ko": "월 실효이율   = (1 + 연 수익률 ÷ n)^(n ÷ 12) − 1\n매달 잔액     = 잔액 × (1 + 월 실효이율) + 월 납입액\n\n총 납입 원금  = 초기 원금 + 월 납입액 × 개월 수\n이자          = 최종 잔액 − 총 납입 원금\n이익 세금     = 이자 × 세율\n세후 최종 잔액 = 총 납입 원금 + 이자 − 이익 세금\n\n실효 연수익률 = (1 + 연 수익률 ÷ n)^n − 1\n(n = 연간 복리 횟수: 월 12, 분기 4, 연 1, 일 365)"
  },
  "ci.guide.exampleTitle": {
    "en": "A worked example",
    "ko": "계산 예시"
  },
  "ci.guide.example": {
    "en": "Invest <strong>$10,000</strong> today, add <strong>$500</strong> a month for <strong>20 years</strong> at <strong>7%</strong> a year compounded monthly, with a <strong>15%</strong> tax on gains. You contribute $130,000 in total ($10,000 + $500 × 240 months). The balance grows to about <strong>$300,851</strong> before tax, so interest is about $170,851. After $25,628 of tax you keep roughly <strong>$275,223</strong> — more than double what you put in. Contributions were only 43% of the final balance; growth did the rest.",
    "ko": "오늘 <strong>$10,000</strong>을 넣고 <strong>20년</strong> 동안 매달 <strong>$500</strong>을, 연 <strong>7%</strong> 월 복리, 이익 세율 <strong>15%</strong>로 굴린다고 해 봅시다. 총 납입액은 $130,000($10,000 + $500 × 240개월)입니다. 세전 잔액은 약 <strong>$300,851</strong>로 이자가 약 $170,851입니다. 세금 $25,628을 빼면 약 <strong>$275,223</strong>이 남아 납입한 돈의 두 배가 넘습니다. 최종 잔액 중 내가 넣은 돈은 43%뿐이고 나머지는 복리로 불어난 몫입니다."
  },
  "ci.guide.tableTitle": {
    "en": "What compounding frequency changes",
    "ko": "복리 주기에 따른 차이"
  },
  "ci.guide.tableP": {
    "en": "Same 7% annual rate for one year, different compounding frequencies — the effective annual rate is what you actually earn.",
    "ko": "연 7%로 1년을 굴릴 때 복리 주기별 실제 수익률(실효 연수익률)입니다."
  },
  "ci.guide.th.freq": {
    "en": "Frequency",
    "ko": "복리 주기"
  },
  "ci.guide.th.times": {
    "en": "Times a year",
    "ko": "연 횟수"
  },
  "ci.guide.th.eff": {
    "en": "Effective annual rate",
    "ko": "실효 연수익률"
  },
  "ci.guide.f.monthly": {
    "en": "Monthly",
    "ko": "월 복리"
  },
  "ci.guide.f.quarterly": {
    "en": "Quarterly",
    "ko": "분기 복리"
  },
  "ci.guide.f.annually": {
    "en": "Annually",
    "ko": "연 복리"
  },
  "ci.guide.f.daily": {
    "en": "Daily",
    "ko": "일 복리"
  },
  "ci.guide.ruleTitle": {
    "en": "The Rule of 72",
    "ko": "72의 법칙"
  },
  "ci.guide.ruleP": {
    "en": "A quick way to estimate how long money takes to double: divide 72 by the annual return. At 7%, 72 ÷ 7 ≈ 10.3 years. At 3%, about 24 years.",
    "ko": "돈이 두 배가 되는 기간을 어림잡는 방법은 72를 연 수익률로 나누는 것입니다. 연 7%라면 72 ÷ 7 ≈ 10.3년, 연 3%라면 약 24년이 걸립니다."
  },
  "ci.guide.tipsTitle": {
    "en": "Tips",
    "ko": "팁"
  },
  "ci.guide.tips.1": {
    "en": "Start early rather than big. Ten extra years of compounding often beat doubling the monthly amount later.",
    "ko": "많이 넣기보다 일찍 시작하세요. 복리 10년이면 나중에 월 납입액을 두 배로 늘리는 것보다 더 큰 차이를 만드는 경우가 많습니다."
  },
  "ci.guide.tips.2": {
    "en": "Automate the contribution so it happens every month without a decision.",
    "ko": "납입을 자동화해 매달 고민 없이 빠져나가게 하세요."
  },
  "ci.guide.tips.3": {
    "en": "Use a conservative return for planning. A plan that works at 5% is safer than one that only works at 10%.",
    "ko": "계획에는 보수적인 수익률을 쓰세요. 5%로도 성립하는 계획이 10%에서만 맞는 계획보다 안전합니다."
  },
  "ci.guide.tips.4": {
    "en": "Check fees. A 1% fee taken off the return can cost a fifth of the final balance over 30 years.",
    "ko": "수수료를 확인하세요. 수익률에서 1%를 떼가면 30년 뒤 최종 잔액의 5분의 1이 줄어들 수 있습니다."
  },
  "ci.guide.tips.5": {
    "en": "Remember inflation. Subtract roughly 2–3% a year to convert this nominal result into today's money.",
    "ko": "물가상승을 잊지 마세요. 이 명목 금액을 현재 가치로 바꾸려면 연 2~3%를 빼야 합니다."
  },
  "ci.guide.callout": {
    "en": "This calculator gives estimates for planning and learning, not investment, tax or financial advice. Investment returns can be negative, and tax treatment differs by account and country.",
    "ko": "이 계산기는 계획과 학습을 위한 추정치이며 투자·세무·재무 자문이 아닙니다. 투자 수익률은 마이너스가 될 수 있고 세금 처리는 계좌와 국가마다 다릅니다."
  },
  "ci.faq.title": {
    "en": "Frequently asked questions",
    "ko": "자주 묻는 질문"
  },
  "ci.faq.q1": {
    "en": "What is compound interest?",
    "ko": "복리란 무엇인가요?"
  },
  "ci.faq.a1": {
    "en": "It is interest that is calculated on both the original amount and the interest already earned. Each period the interest joins the balance, so the next period's interest is larger. The more often it compounds and the longer it runs, the bigger the gap between simple and compound growth.",
    "ko": "원금과 이미 붙은 이자까지 합친 금액을 기준으로 다시 이자를 계산하는 방식입니다. 기간마다 이자가 잔액에 합쳐져 다음 이자가 더 커집니다. 복리가 잦을수록, 기간이 길수록 단리와의 차이가 커집니다."
  },
  "ci.faq.q2": {
    "en": "How does compounding frequency change the result?",
    "ko": "복리 주기는 결과를 얼마나 바꾸나요?"
  },
  "ci.faq.a2": {
    "en": "More frequent compounding gives a slightly higher effective annual rate for the same nominal rate. At 7% a year, annual compounding earns 7.000%, quarterly 7.186%, monthly 7.229% and daily 7.250%. The difference grows with the rate and the length of time.",
    "ko": "같은 명목 수익률이라도 복리 주기가 짧을수록 실효 연수익률이 조금씩 높아집니다. 연 7%라면 연 복리 7.000%, 분기 7.186%, 월 7.229%, 일 7.250%입니다. 수익률이 높고 기간이 길수록 차이가 커집니다."
  },
  "ci.faq.q3": {
    "en": "What return rate should I use?",
    "ko": "수익률은 얼마로 넣어야 하나요?"
  },
  "ci.faq.a3": {
    "en": "Use a long-term average you can defend. Savings accounts and bonds pay lower, more stable rates; a diversified stock portfolio has historically averaged around 7% a year before inflation and tax, but individual years can be very different. Returns are not guaranteed.",
    "ko": "장기 평균으로 납득할 수 있는 값을 넣으세요. 예금과 채권은 더 낮고 안정적인 수익률을 주고, 분산 투자한 주식 포트폴리오는 역사적으로 물가·세금 전 기준 연 7% 안팎이었지만 해마다 차이가 큽니다. 수익은 보장되지 않습니다."
  },
  "ci.faq.q4": {
    "en": "Are monthly contributions added at the start or end of the month?",
    "ko": "월 납입액은 월초에 넣나요, 월말에 넣나요?"
  },
  "ci.faq.a4": {
    "en": "They are added at the end of each month after that month's interest has been applied — a slightly conservative assumption. Depositing at the start of the month would add a little extra growth.",
    "ko": "이 계산기는 매달 이자가 붙은 뒤 월말에 납입액을 더합니다. 다소 보수적인 가정입니다. 월초에 넣는다면 그만큼 이자가 조금 더 붙습니다."
  },
  "ci.faq.q5": {
    "en": "How is tax handled?",
    "ko": "세금은 어떻게 반영되나요?"
  },
  "ci.faq.a5": {
    "en": "The tax rate you enter is applied once to the total interest at the end, as if gains were taxed when you withdraw. If tax is withheld every year, or your account is tax-free, use 0% or adjust the rate to approximate your situation.",
    "ko": "입력한 세율은 마지막에 총이자에 한 번 적용됩니다. 인출할 때 과세된다고 가정한 것입니다. 매년 원천징수되거나 세금이 없는 계좌라면 0%를 넣거나 상황에 맞게 세율을 조정하세요."
  },
  "ci.faq.q6": {
    "en": "Does this include inflation?",
    "ko": "물가상승률도 반영되나요?"
  },
  "ci.faq.a6": {
    "en": "No. The result is in nominal money. To estimate purchasing power in today's terms, subtract expected inflation (often around 2–3% a year) from your return rate, or lower the result by the cumulative inflation for the period.",
    "ko": "아니요. 결과는 명목 금액입니다. 현재 가치로 환산하려면 수익률에서 기대 물가상승률(보통 연 2~3%)을 빼거나, 결과에서 기간 동안의 누적 물가상승률만큼 낮추면 됩니다."
  },
  "ci.ui.related": {
    "en": "Related calculators",
    "ko": "관련 계산기"
  },
  "ci.rel.p1": {
    "en": "Compare a salaried job with freelancing after tax, benefits and expenses.",
    "ko": "세금·복리후생·경비를 반영해 정규직과 프리랜서를 비교합니다."
  },
  "ci.rel.p2": {
    "en": "Find the hourly rate you need to hit your take-home goal.",
    "ko": "원하는 실수령액에 맞는 시급을 계산합니다."
  },
  "ci.rel.p3": {
    "en": "Turn an hourly wage into daily, weekly, monthly and annual pay.",
    "ko": "시급을 일급·주급·월급·연봉으로 바꿔 줍니다."
  },
  "ci.rel.l": {
    "en": "Open calculator",
    "ko": "계산기 열기"
  }
};

  if (window.RPI18N) window.RPI18N.register(STRINGS);

  var SYMBOLS = { USD: '$', EUR: '\u20AC', GBP: '\u00A3', CAD: 'CA$', AUD: 'A$', INR: '\u20B9', SGD: 'S$' };

  var FREQ_KEYS = {
    '12': 'ci.compound.monthly',
    '4': 'ci.compound.quarterly',
    '1': 'ci.compound.annually',
    '365': 'ci.compound.daily'
  };

  var state = null;

  /* ------------------------------------------------------------------------ */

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

  function parseNum(value) {
    if (value === null || value === undefined) return NaN;
    var s = String(value).trim().replace(/,/g, '');
    if (s === '') return NaN;
    return Number(s);
  }

  function read(id) {
    var el = $(id);
    return el ? parseNum(el.value) : NaN;
  }

  function symbol() {
    var sel = $('ci-currency');
    var code = sel ? sel.value : 'USD';
    return SYMBOLS[code] || '$';
  }

  function fmtMoney(v, digits) {
    var d = typeof digits === 'number' ? digits : 0;
    if (!isFinite(v)) v = 0;
    var body = new Intl.NumberFormat('en-US', { minimumFractionDigits: d, maximumFractionDigits: d }).format(Math.abs(v));
    return (v < 0 ? '\u2212' : '') + symbol() + body;
  }

  function fmtInt(n) {
    return new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(n);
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

  function syncCurrency() {
    var sym = symbol();
    var nodes = document.querySelectorAll('.ci-cur-sym');
    for (var i = 0; i < nodes.length; i++) nodes[i].textContent = sym;
  }

  /* ------------------------------------------------------------------------
     Compute
     ------------------------------------------------------------------------ */

  function validate(v) {
    if (isNaN(v.principal) || v.principal < 0) return 'ci.err.principal';
    if (isNaN(v.monthly) || v.monthly < 0) return 'ci.err.monthly';
    if (isNaN(v.rate) || v.rate < 0 || v.rate > 50) return 'ci.err.rate';
    if (isNaN(v.years) || v.years < 1 || v.years > 60) return 'ci.err.years';
    if (isNaN(v.tax) || v.tax < 0 || v.tax > 89) return 'ci.err.tax';
    if (v.principal <= 0 && v.monthly <= 0) return 'ci.err.empty';
    return '';
  }

  function compute() {
    var errBox = $('ci-error');
    var n = 12;
    var sel = $('ci-compound');
    if (sel && FREQ_KEYS[sel.value]) n = Number(sel.value);

    var v = {
      principal: read('ci-principal'),
      monthly: read('ci-monthly'),
      rate: read('ci-rate'),
      years: read('ci-years'),
      tax: read('ci-tax'),
      n: n
    };

    var msg = validate(v);
    if (errBox) {
      errBox.textContent = msg ? t(msg) : '';
      errBox.hidden = !msg;
    }
    if (msg) {
      state = null;
      render();
      return;
    }

    var years = Math.round(v.years);
    var monthlyRate = Math.pow(1 + (v.rate / 100) / n, n / 12) - 1;
    var balance = v.principal;
    var contributed = v.principal;
    var interest = 0;
    var rows = [];
    for (var y = 1; y <= years; y++) {
      for (var m = 0; m < 12; m++) {
        var growth = balance * monthlyRate;
        balance += growth;
        interest += growth;
        balance += v.monthly;
        contributed += v.monthly;
      }
      rows.push({
        year: y,
        contributed: contributed,
        interest: interest,
        balance: balance,
        afterTax: contributed + interest * (1 - v.tax / 100)
      });
    }
    var taxAmt = interest * v.tax / 100;
    var afterTax = contributed + interest - taxAmt;

    state = {
      v: v,
      years: years,
      monthlyRate: monthlyRate,
      contributed: contributed,
      interest: interest,
      balance: balance,
      taxAmt: taxAmt,
      afterTax: afterTax,
      multiple: contributed > 0 ? afterTax / contributed : 0,
      rows: rows
    };
    render();
  }

  /* ------------------------------------------------------------------------
     Render
     ------------------------------------------------------------------------ */

  function freqLabel() {
    return state ? t(FREQ_KEYS[String(state.v.n)] || 'ci.compound.monthly') : '';
  }

  function render() {
    var value = $('ci-primary-value');
    var sub = $('ci-primary-sub');
    var statsEl = $('ci-stats');
    var bdEl = $('ci-breakdown');
    var tbody = $('ci-table-body');
    var barContrib = $('ci-bar-contrib');
    var barGrowth = $('ci-bar-growth');
    var barFillC = $('ci-bar-fill-contrib');
    var barFillG = $('ci-bar-fill-growth');
    if (!value) return;
    var s = state;

    if (!s) {
      value.textContent = '\u2014';
      if (sub) sub.textContent = '';
      if (statsEl) statsEl.innerHTML = '';
      if (bdEl) bdEl.innerHTML = '';
      if (barFillC) barFillC.style.width = '0%';
      if (barFillG) barFillG.style.width = '0%';
      if (barContrib) barContrib.textContent = '\u2014';
      if (barGrowth) barGrowth.textContent = '\u2014';
      if (tbody) {
        tbody.innerHTML = '<tr><td colspan="5" class="ci-empty">' + esc(t('ci.table.empty')) + '</td></tr>';
      }
      return;
    }
    var v = s.v;

    value.textContent = fmtMoney(s.afterTax);
    if (sub) {
      sub.textContent = t('ci.res.sub', {
        years: fmtInt(s.years),
        rate: fmtInt(v.rate * 10) / 10,
        multiple: (Math.round(s.multiple * 100) / 100).toFixed(2)
      });
    }

    if (statsEl) {
      statsEl.innerHTML = [
        statCard(t('ci.res.stat.contrib'), fmtMoney(s.contributed)),
        statCard(t('ci.res.stat.interest'), fmtMoney(s.interest)),
        statCard(t('ci.res.stat.tax'), '\u2212 ' + fmtMoney(s.taxAmt)),
        statCard(t('ci.res.stat.profit'), fmtMoney(s.interest - s.taxAmt))
      ].join('');
    }

    if (bdEl) {
      var deposits = Math.max(0, s.contributed - v.principal);
      bdEl.innerHTML = [
        bdRow(t('ci.bd.principal'), '', fmtMoney(v.principal)),
        bdRow(t('ci.bd.contribs'), t('ci.bd.contribsSub', { m: fmtMoney(v.monthly), n: fmtInt(s.years * 12) }), '+ ' + fmtMoney(deposits)),
        bdRow(t('ci.bd.totalContrib'), '', fmtMoney(s.contributed), true),
        bdRow(t('ci.bd.interest'), t('ci.bd.interestSub', { freq: freqLabel(), rate: fmtInt(v.rate * 10) / 10 }), '+ ' + fmtMoney(s.interest)),
        bdRow(t('ci.bd.gross'), '', fmtMoney(s.balance)),
        bdRow(t('ci.bd.tax', { pct: fmtInt(v.tax * 10) / 10 }), '', '\u2212 ' + fmtMoney(s.taxAmt)),
        bdRow(t('ci.bd.net'), '', fmtMoney(s.afterTax), true)
      ].join('');
    }

    var netInterest = Math.max(0, s.afterTax - s.contributed);
    var total = s.contributed + netInterest;
    var pctC = total > 0 ? (s.contributed / total) * 100 : 0;
    var pctG = total > 0 ? (netInterest / total) * 100 : 0;
    if (barFillC) barFillC.style.width = pctC.toFixed(1) + '%';
    if (barFillG) barFillG.style.width = pctG.toFixed(1) + '%';
    if (barContrib) barContrib.textContent = fmtMoney(s.contributed) + ' (' + Math.round(pctC) + '%)';
    if (barGrowth) barGrowth.textContent = fmtMoney(netInterest) + ' (' + Math.round(pctG) + '%)';

    if (tbody) {
      var html = [];
      for (var i = 0; i < s.rows.length; i++) {
        var r = s.rows[i];
        html.push(
          '<tr><th scope="row">' + esc(t('ci.table.rowLabel', { y: fmtInt(r.year) })) + '</th>' +
          '<td>' + esc(fmtMoney(r.contributed)) + '</td>' +
          '<td>' + esc(fmtMoney(r.interest)) + '</td>' +
          '<td>' + esc(fmtMoney(r.balance)) + '</td>' +
          '<td>' + esc(fmtMoney(r.afterTax)) + '</td></tr>'
        );
      }
      tbody.innerHTML = html.join('');
    }
  }

  function buildCopy() {
    var s = state;
    if (!s) return '';
    var lines = [];
    lines.push(t('ci.copy.title'));
    lines.push(t('ci.copy.result', { years: fmtInt(s.years), net: fmtMoney(s.afterTax) }));
    lines.push(t('ci.copy.contrib', { c: fmtMoney(s.contributed), i: fmtMoney(s.interest), t: fmtMoney(s.taxAmt) }));
    var step = Math.max(1, Math.ceil(s.rows.length / 10));
    for (var i = step - 1; i < s.rows.length; i += step) {
      var r = s.rows[i];
      lines.push(t('ci.copy.line', { y: fmtInt(r.year), bal: fmtMoney(r.afterTax), c: fmtMoney(r.contributed), i: fmtMoney(r.interest) }));
    }
    lines.push(SITE_URL);
    return lines.join('\n');
  }

  /* ------------------------------------------------------------------------
     Wiring
     ------------------------------------------------------------------------ */

  function init() {
    var form = $('ci-form');
    if (!form) return;
    var ids = ['ci-principal', 'ci-monthly', 'ci-rate', 'ci-years', 'ci-tax'];
    ids.forEach(function (id) {
      var el = $(id);
      if (el) el.addEventListener('input', compute);
    });
    var freq = $('ci-compound');
    if (freq) freq.addEventListener('change', compute);
    var cur = $('ci-currency');
    if (cur) {
      cur.addEventListener('change', function () {
        syncCurrency();
        compute();
      });
    }
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      compute();
    });
    form.addEventListener('reset', function () {
      window.setTimeout(function () {
        syncCurrency();
        compute();
      }, 0);
    });
    var copyBtn = $('ci-copy');
    var statusEl = $('ci-copy-status');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        if (!state) return;
        copyText(buildCopy(), function (ok) {
          flashStatus(statusEl, ok ? t('ci.copyDone') : t('ci.copyFail'), ok);
        });
      });
    }
    syncCurrency();
    compute();
  }

  function boot() {
    init();
    if (window.RPI18N) {
      window.RPI18N.onChange(function () {
        compute();
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
