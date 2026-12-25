/* ==========================================================================
   RatePuffin — Contractor vs Employee take-home comparison
   100% client-side JavaScript. No server, no upload, no external API.
   ========================================================================== */

(function () {
  'use strict';

  var SITE_URL = 'https://starandpine.github.io/contractor-vs-employee.html';
  var STRINGS = {
  "cv.meta.title": {
    "en": "Contractor vs Employee Calculator: Take-Home Pay Compared — RatePuffin",
    "ko": "프리랜서 vs 정규직 실수령 비교 계산기 — RatePuffin"
  },
  "cv.meta.desc": {
    "en": "Compare a salaried job with freelancing: salary, benefits, paid leave and tax against an hourly rate, expenses and self-paid insurance.",
    "ko": "정규직 연봉·복리후생·유급휴가·세금과 프리랜서 시급·경비·자가 건강보험을 나란히 비교해 실질 순수익을 계산합니다."
  },
  "cv.crumb": {
    "en": "Contractor vs Employee Calculator",
    "ko": "프리랜서 vs 정규직 비교"
  },
  "cv.h1": {
    "en": "Contractor vs Employee: Which Pays More?",
    "ko": "프리랜서 vs 정규직, 실수령은 어느 쪽이 많을까?"
  },
  "cv.lead": {
    "en": "Put a job offer and a freelance rate side by side. Enter what a salary really includes — benefits, paid leave, deductions — and what contracting really costs, then see which one leaves you with more.",
    "ko": "정규직 제안과 프리랜서 단가를 나란히 놓고 비교합니다. 연봉에 숨은 복리후생·유급휴가·공제와 프리랜서에 드는 실제 비용을 넣으면 어느 쪽이 더 많이 남는지 바로 보입니다."
  },
  "cv.badge1": {
    "en": "Side-by-side comparison",
    "ko": "정규직·프리랜서 나란히 비교"
  },
  "cv.badge2": {
    "en": "Break-even hourly rate",
    "ko": "손익분기 시급 계산"
  },
  "cv.badge3": {
    "en": "Bilingual EN / KO",
    "ko": "한국어·영어 지원"
  },
  "cv.form.title": {
    "en": "Your inputs",
    "ko": "입력 값"
  },
  "cv.group.employee": {
    "en": "Salaried job",
    "ko": "정규직"
  },
  "cv.group.contractor": {
    "en": "Contracting / freelancing",
    "ko": "프리랜서·계약직"
  },
  "cv.currency": {
    "en": "Currency",
    "ko": "통화"
  },
  "cv.currency.hint": {
    "en": "Only changes the symbol shown.",
    "ko": "표시 기호만 바뀝니다."
  },
  "cv.emp.salary": {
    "en": "Gross annual salary",
    "ko": "세전 연봉"
  },
  "cv.emp.salary.hint": {
    "en": "Before tax and deductions.",
    "ko": "세금과 공제 전 금액입니다."
  },
  "cv.emp.tax": {
    "en": "Tax & payroll deductions",
    "ko": "세금·급여 공제율"
  },
  "cv.emp.tax.hint": {
    "en": "Income tax plus your share of social insurance.",
    "ko": "소득세와 직원 부담 사회보험료를 합친 비율입니다."
  },
  "cv.emp.benefits": {
    "en": "Employer benefits & insurance",
    "ko": "회사 복리후생·보험"
  },
  "cv.emp.benefits.hint": {
    "en": "Employer health premium share, retirement match, perks.",
    "ko": "회사가 내 주는 건강보험료, 퇴직연금 매칭, 복리후생."
  },
  "cv.emp.pto": {
    "en": "Paid days off per year",
    "ko": "유급 휴가·공휴일"
  },
  "cv.emp.pto.hint": {
    "en": "Paid vacation plus public holidays, in days.",
    "ko": "유급 연차와 공휴일을 합친 일수입니다."
  },
  "cv.emp.hours": {
    "en": "Hours per week",
    "ko": "주 근무시간"
  },
  "cv.emp.hours.hint": {
    "en": "Your contracted working hours.",
    "ko": "계약상 근무 시간입니다."
  },
  "cv.con.rate": {
    "en": "Your hourly rate",
    "ko": "내 시급"
  },
  "cv.con.rate.hint": {
    "en": "What you bill clients per hour.",
    "ko": "고객에게 청구하는 시간당 단가입니다."
  },
  "cv.con.billable": {
    "en": "Billable hours per week",
    "ko": "주 청구 가능 시간"
  },
  "cv.con.billable.hint": {
    "en": "Hours you can actually invoice.",
    "ko": "실제로 청구서에 넣을 수 있는 시간입니다."
  },
  "cv.con.admin": {
    "en": "Unpaid admin hours per week",
    "ko": "주 무급 행정 시간"
  },
  "cv.con.admin.hint": {
    "en": "Proposals, invoicing, learning — not billable.",
    "ko": "제안서, 세금계산서, 공부 등 청구할 수 없는 시간입니다."
  },
  "cv.con.weeks": {
    "en": "Weeks worked per year",
    "ko": "연간 근무 주수"
  },
  "cv.con.weeks.hint": {
    "en": "52 minus unpaid time off and holidays.",
    "ko": "52주에서 무급 휴가·공휴일을 뺀 주수입니다."
  },
  "cv.con.tax": {
    "en": "Tax rate on profit",
    "ko": "사업소득 세율"
  },
  "cv.con.tax.hint": {
    "en": "Income tax plus self-employment contributions.",
    "ko": "소득세와 자영업자 사회보험료를 합친 비율입니다."
  },
  "cv.con.expenses": {
    "en": "Business expenses per year",
    "ko": "연간 사업 경비"
  },
  "cv.con.expenses.hint": {
    "en": "Software, equipment, fees, accounting.",
    "ko": "소프트웨어, 장비, 수수료, 기장료 등입니다."
  },
  "cv.con.insurance": {
    "en": "Self-paid insurance & benefits",
    "ko": "자가 건강보험·복리후생"
  },
  "cv.con.insurance.hint": {
    "en": "Health insurance, retirement — no employer share.",
    "ko": "건강보험료·연금 등 회사가 내 주지 않는 몫입니다."
  },
  "cv.field.days": {
    "en": "days",
    "ko": "일"
  },
  "cv.field.wk": {
    "en": "h/wk",
    "ko": "시간/주"
  },
  "cv.result.title": {
    "en": "Your result",
    "ko": "계산 결과"
  },
  "cv.res.labelAhead": {
    "en": "Contracting comes out ahead by (per year)",
    "ko": "프리랜서가 더 많이 남는 금액 (연)"
  },
  "cv.res.labelBehind": {
    "en": "The salaried job is worth more by (per year)",
    "ko": "정규직이 더 많은 금액 (연)"
  },
  "cv.res.labelTie": {
    "en": "It is a tie",
    "ko": "비슷한 수준"
  },
  "cv.res.sub": {
    "en": "Effective hourly value — salaried job {emp}/h vs contracting {con}/h.",
    "ko": "시간당 실질 가치 — 정규직 {emp}/시간, 프리랜서 {con}/시간."
  },
  "cv.res.stat.emp": {
    "en": "Salaried job: total value",
    "ko": "정규직 총 가치"
  },
  "cv.res.stat.con": {
    "en": "Contracting: take-home",
    "ko": "프리랜서 순수령"
  },
  "cv.res.stat.break": {
    "en": "Break-even hourly rate",
    "ko": "손익분기 시급"
  },
  "cv.res.stat.gap": {
    "en": "Gap per hour worked",
    "ko": "시간당 차이"
  },
  "cv.res.bdAria": {
    "en": "Annual money flow comparison",
    "ko": "연간 현금 흐름 비교"
  },
  "cv.res.meta": {
    "en": "Estimates only — tax, benefit and insurance rules differ by country. The break-even rate assumes expenses and insurance are tax-deductible.",
    "ko": "참고용 추정치입니다. 세금·복리후생·보험 제도는 국가마다 다릅니다. 손익분기 시급은 경비와 보험료가 공제된다고 가정합니다."
  },
  "cv.copy": {
    "en": "Copy results",
    "ko": "결과 복사"
  },
  "cv.copyDone": {
    "en": "Comparison copied to clipboard!",
    "ko": "비교 결과를 클립보드에 복사했습니다!"
  },
  "cv.copyFail": {
    "en": "Could not copy — select the numbers and copy manually.",
    "ko": "복사하지 못했습니다. 숫자를 선택해 직접 복사해 주세요."
  },
  "cv.reset": {
    "en": "Reset to defaults",
    "ko": "기본값으로 되돌리기"
  },
  "cv.err.salary": {
    "en": "Enter a salary of 0 or more.",
    "ko": "연봉은 0 이상으로 입력하세요."
  },
  "cv.err.tax": {
    "en": "Tax rates must be between 0 and 89%.",
    "ko": "세율은 0~89% 사이여야 합니다."
  },
  "cv.err.hours": {
    "en": "Hours per week must be greater than 0.",
    "ko": "주 근무시간은 0보다 커야 합니다."
  },
  "cv.err.rate": {
    "en": "Enter an hourly rate of 0 or more.",
    "ko": "시급은 0 이상으로 입력하세요."
  },
  "cv.err.weeks": {
    "en": "Enter 1 to 52 weeks.",
    "ko": "근무 주수는 1~52주 사이로 입력하세요."
  },
  "cv.err.pto": {
    "en": "Paid days off must be between 0 and 260 days.",
    "ko": "유급 휴가는 0~260일 사이여야 합니다."
  },
  "cv.err.billable": {
    "en": "Billable hours must be greater than 0.",
    "ko": "청구 가능 시간은 0보다 커야 합니다."
  },
  "cv.bd.emp.gross": {
    "en": "Gross salary",
    "ko": "세전 연봉"
  },
  "cv.bd.emp.taxSub": {
    "en": "Tax & payroll deductions ({pct}%)",
    "ko": "세금·급여 공제 ({pct}%)"
  },
  "cv.bd.emp.net": {
    "en": "Take-home cash",
    "ko": "세후 실수령 현금"
  },
  "cv.bd.emp.benefits": {
    "en": "Employer benefits & insurance",
    "ko": "회사 복리후생·보험"
  },
  "cv.bd.emp.total": {
    "en": "Total value of the salaried job",
    "ko": "정규직 총 가치"
  },
  "cv.bd.emp.pto": {
    "en": "Paid days off ({days} days)",
    "ko": "유급 휴가 ({days}일)"
  },
  "cv.bd.emp.ptoSub": {
    "en": "Gross value of time paid but not worked",
    "ko": "일하지 않아도 받는 유급 시간의 가치"
  },
  "cv.bd.emp.hours": {
    "en": "Hours actually worked",
    "ko": "실제 근무 시간"
  },
  "cv.bd.emp.hoursSub": {
    "en": "{wk} h/week × {weeks} working weeks",
    "ko": "주 {wk}시간 × {weeks}주"
  },
  "cv.bd.emp.hourly": {
    "en": "Effective hourly value",
    "ko": "시간당 실질 가치"
  },
  "cv.bd.emp.hourlySub": {
    "en": "Total value ÷ hours worked",
    "ko": "총 가치 ÷ 실제 근무 시간"
  },
  "cv.bd.con.rev": {
    "en": "Contract revenue",
    "ko": "프리랜서 매출"
  },
  "cv.bd.con.revSub": {
    "en": "{rate}/h × {bh} billable hours",
    "ko": "시급 {rate} × 청구 {bh}시간"
  },
  "cv.bd.con.exp": {
    "en": "Business expenses",
    "ko": "사업 경비"
  },
  "cv.bd.con.ins": {
    "en": "Self-paid insurance & benefits",
    "ko": "자가 건강보험·복리후생"
  },
  "cv.bd.con.tax": {
    "en": "Tax on profit ({pct}%)",
    "ko": "사업소득세 ({pct}%)"
  },
  "cv.bd.con.net": {
    "en": "Contractor take-home",
    "ko": "프리랜서 순수령"
  },
  "cv.bd.con.hours": {
    "en": "Hours actually worked",
    "ko": "실제 근무 시간"
  },
  "cv.bd.con.hoursSub": {
    "en": "{wk} h/week (billable + admin) × {weeks} weeks",
    "ko": "주 {wk}시간(청구+행정) × {weeks}주"
  },
  "cv.bd.con.hourly": {
    "en": "Effective hourly take-home",
    "ko": "시간당 실질 순수령"
  },
  "cv.bd.con.hourlySub": {
    "en": "Take-home ÷ hours worked",
    "ko": "순수령 ÷ 실제 근무 시간"
  },
  "cv.bd.break": {
    "en": "Break-even contractor rate",
    "ko": "손익분기 시급"
  },
  "cv.bd.breakSub": {
    "en": "The hourly rate that matches the job's total value",
    "ko": "정규직 총 가치와 같아지는 시간당 단가"
  },
  "cv.bd.gap": {
    "en": "Gap per hour worked",
    "ko": "시간당 차이"
  },
  "cv.bd.gapSub": {
    "en": "Contracting minus salaried job",
    "ko": "프리랜서 − 정규직"
  },
  "cv.copy.title": {
    "en": "Contractor vs Employee — RatePuffin",
    "ko": "프리랜서 vs 정규직 — RatePuffin"
  },
  "cv.copy.resultAhead": {
    "en": "Contracting is ahead by {v} a year",
    "ko": "프리랜서가 연 {v} 더 많음"
  },
  "cv.copy.resultBehind": {
    "en": "The salaried job is worth {v} a year more",
    "ko": "정규직이 연 {v} 더 많음"
  },
  "cv.copy.resultTie": {
    "en": "Both options are about equal",
    "ko": "두 선택지가 비슷함"
  },
  "cv.copy.empLine": {
    "en": "Salaried job: {net} take-home + {ben} benefits = {total} total value ({hourly}/h)",
    "ko": "정규직: 실수령 {net} + 복리후생 {ben} = 총 가치 {total} (시간당 {hourly})"
  },
  "cv.copy.conLine": {
    "en": "Contracting: {rate}/h × {bh} billable hours = {rev} revenue → {net} take-home ({hourly}/h)",
    "ko": "프리랜서: 시급 {rate} × 청구 {bh}시간 = 매출 {rev} → 순수령 {net} (시간당 {hourly})"
  },
  "cv.copy.break": {
    "en": "Break-even contractor rate: {rate}/h",
    "ko": "손익분기 시급: {rate}"
  },
  "cv.copy.url": {
    "en": "https://starandpine.github.io/contractor-vs-employee.html",
    "ko": "https://starandpine.github.io/contractor-vs-employee.html"
  },
  "cv.guide.h2a": {
    "en": "How to compare a contractor rate with an employee salary",
    "ko": "프리랜서 단가와 정규직 연봉, 이렇게 비교합니다"
  },
  "cv.guide.p1": {
    "en": "A salary and an hourly rate cannot be compared as they are. A salaried job comes with employer-paid insurance, a retirement match, paid days off and a predictable paycheque. Contracting comes with a higher headline rate but no paid leave, no employer benefits and a bill for your own insurance. The only fair comparison is the total value of each option over a year — and the effective value of each hour you actually work.",
    "ko": "연봉과 시급은 그대로 비교할 수 없습니다. 정규직에는 회사가 내 주는 보험료, 퇴직연금 매칭, 유급휴가, 매달 들어오는 안정적인 급여가 붙어 있습니다. 프리랜서는 겉보기 단가는 높지만 유급휴가도, 회사 복리후생도 없고 건강보험료를 직접 내야 합니다. 공정한 비교는 두 선택지의 1년 총가치, 그리고 실제로 일한 시간당 가치를 견주는 것입니다."
  },
  "cv.guide.p2": {
    "en": "This calculator turns both offers into the same units: money kept after tax, plus benefits, divided by hours worked.",
    "ko": "이 계산기는 두 제안을 같은 기준으로 바꿉니다. 세금을 뺀 실수령액에 복리후생을 더하고, 실제 근무 시간으로 나눕니다."
  },
  "cv.guide.stepsTitle": {
    "en": "Step by step",
    "ko": "계산 순서"
  },
  "cv.guide.step1": {
    "en": "Salaried value. Take the gross salary, subtract tax and payroll deductions, then add the value of employer benefits and insurance. That is the cash and benefits you receive for the year.",
    "ko": "정규직 가치: 세전 연봉에서 세금과 급여 공제를 빼고, 회사가 내 주는 복리후생과 보험료를 더합니다. 1년 동안 받는 현금과 복리후생의 합입니다."
  },
  "cv.guide.step2": {
    "en": "Paid days off. Subtract paid vacation and public holidays from the 260 working days in a year to see how many hours the job really asks of you — and what the paid leave is worth.",
    "ko": "유급 휴가: 1년 근무일 260일에서 유급 연차와 공휴일을 뺍니다. 그러면 회사가 실제로 요구하는 근무 시간과 유급 휴가의 가치가 보입니다."
  },
  "cv.guide.step3": {
    "en": "Contract value. Multiply your hourly rate by billable hours per week and weeks worked. Subtract business expenses and self-paid insurance, then tax on what is left.",
    "ko": "프리랜서 가치: 시급 × 주 청구 시간 × 연간 근무 주수로 매출을 구한 뒤, 사업 경비와 자가 건강보험·복리후생을 빼고 남은 금액에 세금을 적용합니다."
  },
  "cv.guide.step4": {
    "en": "Hours worked. For contracting, add admin hours to billable hours — proposals, invoicing and learning are real work even though no client pays for them.",
    "ko": "근무 시간: 프리랜서는 청구 시간에 행정 시간을 더합니다. 제안서 작성, 세금계산서 발행, 공부도 아무도 돈을 주지 않을 뿐 실제로 일한 시간입니다."
  },
  "cv.guide.step5": {
    "en": "Compare. The difference in yearly value shows which option pays more; the break-even hourly rate shows exactly what you would need to charge to match the job.",
    "ko": "비교: 연간 가치 차이로 어느 쪽이 더 남는지 확인하고, 손익분기 시급으로 정규직과 맞먹으려면 시간당 얼마를 받아야 하는지 알 수 있습니다."
  },
  "cv.guide.formulaTitle": {
    "en": "The formula",
    "ko": "공식"
  },
  "cv.guide.formula": {
    "en": "EMPLOYEE\nnet cash         = salary × (1 − tax rate)\ntotal value      = net cash + employer benefits\nworking days     = 260 − paid days off\nhours worked     = hours/week × working days ÷ 5\nhourly value     = total value ÷ hours worked\n\nCONTRACTOR\nrevenue          = hourly rate × billable hours/week × weeks worked\ntaxable profit   = revenue − business expenses − self-paid insurance\ntake-home        = taxable profit × (1 − tax rate)\nhours worked     = (billable + admin hours) × weeks worked\nhourly take-home = take-home ÷ hours worked\n\nBREAK-EVEN RATE\nbreak-even = (total value ÷ (1 − contractor tax) + expenses + insurance)\n             ÷ billable hours per year",
    "ko": "정규직\n실수령 현금    = 연봉 × (1 − 세율)\n총 가치        = 실수령 현금 + 회사 복리후생\n근무일         = 260 − 유급 휴가일\n실제 근무시간  = 주 근무시간 × 근무일 ÷ 5\n시간당 가치    = 총 가치 ÷ 실제 근무시간\n\n프리랜서\n매출           = 시급 × 주 청구시간 × 연간 근무 주수\n과세 소득      = 매출 − 사업 경비 − 자가 건강보험·복리후생\n순수령         = 과세 소득 × (1 − 세율)\n실제 근무시간  = (청구시간 + 행정시간) × 연간 근무 주수\n시간당 순수령  = 순수령 ÷ 실제 근무시간\n\n손익분기 시급\n손익분기 시급 = (정규직 총 가치 ÷ (1 − 프리랜서 세율) + 경비 + 보험료)\n                ÷ 연간 청구시간"
  },
  "cv.guide.exampleTitle": {
    "en": "A worked example",
    "ko": "계산 예시"
  },
  "cv.guide.example": {
    "en": "Say a job pays <strong>$85,000</strong> with a <strong>25%</strong> combined tax and payroll rate, <strong>$9,500</strong> of employer benefits and <strong>20</strong> paid days off for <strong>40</strong> hours a week. Take-home cash is $63,750, so the job's total value is $73,250. After 20 paid days off you work 240 days, or 1,920 hours — an effective <strong>$38.15</strong> an hour. Now say you bill <strong>$85</strong> an hour for <strong>30</strong> billable hours a week over <strong>47</strong> weeks, with 8 admin hours, $5,000 of expenses, $8,000 of self-paid insurance and a 28% tax rate. Revenue is $119,850, taxable profit $106,850 and take-home <strong>$76,932</strong> — about <strong>$43.08</strong> per hour worked (1,786 hours). Contracting comes out about <strong>$3,682</strong> ahead, and the break-even rate is <strong>$81.37</strong> an hour.",
    "ko": "연봉 <strong>$85,000</strong>, 세금·공제율 <strong>25%</strong>, 회사 복리후생 <strong>$9,500</strong>, 유급 휴가 <strong>20일</strong>, 주 <strong>40</strong>시간 근무하는 정규직을 가정해 보겠습니다. 실수령 현금은 $63,750이고 총 가치는 $73,250입니다. 유급 휴가 20일을 빼면 240일, 1,920시간을 일하므로 시간당 실질 가치는 <strong>$38.15</strong>입니다. 이제 시급 <strong>$85</strong>, 주 청구 <strong>30</strong>시간, 연간 <strong>47</strong>주, 행정 <strong>8</strong>시간, 경비 $5,000, 자가 건강보험 $8,000, 세율 28%로 일한다고 해 보겠습니다. 매출은 $119,850, 과세 소득은 $106,850, 순수령은 <strong>$76,932</strong>로 1,786시간을 일한 셈이라 시간당 약 <strong>$43.08</strong>입니다. 프리랜서가 연 <strong>$3,682</strong> 더 남고, 손익분기 시급은 <strong>$81.37</strong>입니다."
  },
  "cv.guide.tableTitle": {
    "en": "What each side carries",
    "ko": "양쪽이 부담하는 것"
  },
  "cv.guide.th.item": {
    "en": "Item",
    "ko": "항목"
  },
  "cv.guide.th.emp": {
    "en": "Salaried job",
    "ko": "정규직"
  },
  "cv.guide.th.con": {
    "en": "Contractor",
    "ko": "프리랜서"
  },
  "cv.guide.t.tax.i": {
    "en": "Income tax & social contributions",
    "ko": "소득세·사회보험료"
  },
  "cv.guide.t.tax.e": {
    "en": "Withheld from every payslip",
    "ko": "매달 급여에서 자동 공제"
  },
  "cv.guide.t.tax.c": {
    "en": "You set it aside and pay it yourself",
    "ko": "직접 적립해 신고·납부"
  },
  "cv.guide.t.health.i": {
    "en": "Health insurance",
    "ko": "건강보험"
  },
  "cv.guide.t.health.e": {
    "en": "Employer pays part of the premium",
    "ko": "회사가 보험료 일부 부담"
  },
  "cv.guide.t.health.c": {
    "en": "You pay the full premium",
    "ko": "보험료 전액 본인 부담"
  },
  "cv.guide.t.retire.i": {
    "en": "Retirement",
    "ko": "노후·퇴직연금"
  },
  "cv.guide.t.retire.e": {
    "en": "Employer match is common",
    "ko": "회사 매칭 납입이 일반적"
  },
  "cv.guide.t.retire.c": {
    "en": "You fund it yourself",
    "ko": "본인이 직접 마련"
  },
  "cv.guide.t.leave.i": {
    "en": "Paid leave",
    "ko": "유급 휴가"
  },
  "cv.guide.t.leave.e": {
    "en": "Vacation and public holidays are paid",
    "ko": "연차·공휴일에도 급여 지급"
  },
  "cv.guide.t.leave.c": {
    "en": "Days off are unpaid — fewer billable weeks",
    "ko": "쉬는 날은 무급 — 청구 주수가 줄어듦"
  },
  "cv.guide.t.gear.i": {
    "en": "Equipment & software",
    "ko": "장비·소프트웨어"
  },
  "cv.guide.t.gear.e": {
    "en": "Usually provided",
    "ko": "보통 회사가 제공"
  },
  "cv.guide.t.gear.c": {
    "en": "A business expense you deduct",
    "ko": "사업 경비로 지출·공제"
  },
  "cv.guide.t.stable.i": {
    "en": "Income stability",
    "ko": "수입 안정성"
  },
  "cv.guide.t.stable.e": {
    "en": "Predictable monthly pay",
    "ko": "매달 일정한 급여"
  },
  "cv.guide.t.stable.c": {
    "en": "Varies with clients and late payments",
    "ko": "고객·미수금에 따라 변동"
  },
  "cv.guide.t.protect.i": {
    "en": "Job protections",
    "ko": "고용 보호"
  },
  "cv.guide.t.protect.e": {
    "en": "Notice, severance, unemployment benefits",
    "ko": "해고 예고·퇴직금·실업급여"
  },
  "cv.guide.t.protect.c": {
    "en": "None — build your own buffer",
    "ko": "없음 — 스스로 완충 자금 마련"
  },
  "cv.guide.tipsTitle": {
    "en": "What people forget",
    "ko": "놓치기 쉬운 것"
  },
  "cv.guide.tips.1": {
    "en": "Count admin time. A freelancer who bills 30 of 40 hours is already earning 25% less per hour worked than the timesheet suggests.",
    "ko": "행정 시간을 세세요. 40시간 중 30시간만 청구하는 프리랜서는 실제 근무 시간당 수익이 표면 시급보다 이미 25% 낮습니다."
  },
  "cv.guide.tips.2": {
    "en": "Price unpaid vacation. Contractors work fewer billable weeks, so the hourly rate has to carry the time off.",
    "ko": "무급 휴가를 단가에 넣으세요. 프리랜서는 청구 주수가 적으므로 쉬는 기간도 시급이 감당해야 합니다."
  },
  "cv.guide.tips.3": {
    "en": "Compare insurance like for like. Employer health cover and retirement matches are real money — add them to the salaried side.",
    "ko": "보험은 같은 기준으로 비교하세요. 회사가 내 주는 건강보험료와 퇴직연금 매칭도 분명한 돈이므로 정규직 쪽에 더해야 합니다."
  },
  "cv.guide.tips.4": {
    "en": "Add a buffer for risk. Irregular income, late invoices and no unemployment insurance are worth a margin on your rate.",
    "ko": "위험에 대한 완충분을 얹으세요. 불규칙한 수입, 미수금, 실업급여 부재는 시급에 마진으로 반영할 가치가 있습니다."
  },
  "cv.guide.tips.5": {
    "en": "Check the break-even rate before negotiating. If the offer is below it, you know exactly how much room you need.",
    "ko": "협상 전에 손익분기 시급을 확인하세요. 제안이 그보다 낮다면 얼마를 더 요구해야 하는지 정확히 알 수 있습니다."
  },
  "cv.guide.callout": {
    "en": "This comparison is an estimate for planning. Tax rules, social insurance, benefits and employment law differ by country and by contract. Confirm important figures with a qualified accountant or tax professional.",
    "ko": "이 비교는 계획을 위한 추정치입니다. 세법, 사회보험, 복리후생, 노동법은 국가와 계약마다 다릅니다. 중요한 숫자는 자격을 갖춘 회계사나 세무 전문가와 확인하세요."
  },
  "cv.faq.title": {
    "en": "Frequently asked questions",
    "ko": "자주 묻는 질문"
  },
  "cv.faq.q1": {
    "en": "How do I compare a contractor rate with a salaried salary?",
    "ko": "프리랜서 단가와 정규직 연봉은 어떻게 비교하나요?"
  },
  "cv.faq.a1": {
    "en": "Convert both to a yearly total value and an effective hourly value. For the job, subtract tax and payroll deductions from salary and add employer benefits. For contracting, multiply rate by billable hours and weeks, subtract expenses and self-paid insurance, then apply tax. Divide each by the hours actually worked.",
    "ko": "두 제안을 모두 연간 총가치와 시간당 가치로 바꿔 비교합니다. 정규직은 연봉에서 세금·공제를 뺀 뒤 회사 복리후생을 더합니다. 프리랜서는 시급 × 청구 시간 × 근무 주수로 매출을 구해 경비와 자가 보험료를 빼고 세금을 적용합니다. 각각을 실제 근무 시간으로 나누면 됩니다."
  },
  "cv.faq.q2": {
    "en": "What is the break-even hourly rate?",
    "ko": "손익분기 시급이란 무엇인가요?"
  },
  "cv.faq.a2": {
    "en": "It is the hourly rate a contractor must charge to end up with the same yearly value as the salaried job, after expenses, self-paid insurance and tax. In the worked example it is $81.37 an hour. Any rate above it leaves contracting ahead; below it, the job pays more.",
    "ko": "정규직과 같은 연간 가치를 남기려면 프리랜서가 시간당 얼마를 받아야 하는지를 뜻합니다. 경비, 자가 보험료, 세금을 모두 반영한 금액입니다. 계산 예시에서는 시간당 $81.37이며, 이보다 높으면 프리랜서가, 낮으면 정규직이 더 남습니다."
  },
  "cv.faq.q3": {
    "en": "What counts as employer benefits?",
    "ko": "회사 복리후생에는 무엇이 들어가나요?"
  },
  "cv.faq.a3": {
    "en": "Anything the employer pays on top of salary: its share of health insurance, retirement or 401(k) matching, bonuses, paid leave, equipment, training, meal or transport allowances and other perks. Add their yearly cash value.",
    "ko": "연봉 위에 회사가 추가로 부담하는 모든 것입니다. 회사가 내는 건강보험료, 퇴직연금·401(k) 매칭, 상여금, 유급휴가, 장비, 교육, 식대·교통비 등 복리후생의 연간 금액을 더하세요."
  },
  "cv.faq.q4": {
    "en": "How is tax different for contractors?",
    "ko": "프리랜서 세금은 무엇이 다른가요?"
  },
  "cv.faq.a4": {
    "en": "Employees have income tax and their share of social insurance withheld from each payslip. Contractors usually pay income tax plus self-employment or social contributions themselves, often in instalments, and can usually deduct business expenses. Enter your combined effective rate on profit.",
    "ko": "직장인은 매달 급여에서 소득세와 사회보험료 직원 부담분이 공제됩니다. 프리랜서는 보통 소득세에 자영업자 사회보험료를 더해 직접 부담하며, 흔히 분할 납부하고 사업 경비를 공제할 수 있습니다. 이익에 적용되는 합산 실효세율을 입력하세요."
  },
  "cv.faq.q5": {
    "en": "Do contractors get paid vacation?",
    "ko": "프리랜서도 유급휴가를 받나요?"
  },
  "cv.faq.a5": {
    "en": "No. When a contractor takes a day off, no client pays for it. That time shows up as fewer weeks worked per year, which is why the hourly rate must cover it. Enter weeks worked after unpaid time off and holidays.",
    "ko": "아니요. 프리랜서가 쉬는 날에는 아무도 급여를 주지 않습니다. 그 기간은 연간 근무 주수가 줄어드는 것으로 나타나므로 시급이 이를 감당해야 합니다. 무급 휴가와 공휴일을 뺀 근무 주수를 입력하세요."
  },
  "cv.faq.q6": {
    "en": "What about risk and job security?",
    "ko": "위험과 고용 안정성은 어떻게 봐야 하나요?"
  },
  "cv.faq.a6": {
    "en": "This calculator compares money, not security. A salaried job usually brings notice periods, severance and unemployment benefits, while contracting brings irregular income, late payments and no such protections. Many people add a risk buffer to their target rate — or value the flexibility separately.",
    "ko": "이 계산기는 돈을 비교할 뿐 안정성은 다루지 않습니다. 정규직에는 해고 예고, 퇴직금, 실업급여가 따르지만 프리랜서는 수입이 불규칙하고 미수금 위험이 있으며 그런 보호가 없습니다. 목표 단가에 위험 완충분을 더하거나 유연성의 가치를 따로 평가하는 경우가 많습니다."
  },
  "cv.ui.breakeven": {
    "en": "Break-even check",
    "ko": "손익분기 확인"
  },
  "cv.ui.related": {
    "en": "Related calculators",
    "ko": "관련 계산기"
  },
  "cv.rel.p1": {
    "en": "Work backwards from the take-home pay you want to the hourly rate you need.",
    "ko": "원하는 실수령액에서 시작해 필요한 시급을 거꾸로 계산합니다."
  },
  "cv.rel.p2": {
    "en": "Project how savings and monthly contributions grow with compound interest.",
    "ko": "저축과 월 납입금이 복리로 얼마나 늘어나는지 계산합니다."
  },
  "cv.rel.p3": {
    "en": "Convert an hourly wage into daily, weekly, monthly and annual pay.",
    "ko": "시급을 일급·주급·월급·연봉으로 바꿔 줍니다."
  },
  "cv.rel.l": {
    "en": "Open calculator",
    "ko": "계산기 열기"
  }
};

  if (window.RPI18N) window.RPI18N.register(STRINGS);

  var SYMBOLS = { USD: '$', EUR: '\u20AC', GBP: '\u00A3', CAD: 'CA$', AUD: 'A$', INR: '\u20B9', SGD: 'S$' };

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
    var sel = $('cv-currency');
    var code = sel ? sel.value : 'USD';
    return SYMBOLS[code] || '$';
  }

  function fmtMoney(v, digits) {
    var d = typeof digits === 'number' ? digits : 0;
    if (!isFinite(v)) v = 0;
    var body = new Intl.NumberFormat('en-US', { minimumFractionDigits: d, maximumFractionDigits: d }).format(Math.abs(v));
    return (v < 0 ? '\u2212' : '') + symbol() + body;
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

  function bdHead(label) {
    return '<li class="bd-head">' + esc(label) + '</li>';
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
     Currency symbols
     ------------------------------------------------------------------------ */

  function syncCurrency() {
    var sym = symbol();
    var nodes = document.querySelectorAll('.cv-cur-sym');
    for (var i = 0; i < nodes.length; i++) nodes[i].textContent = sym;
  }

  /* ------------------------------------------------------------------------
     Compute
     ------------------------------------------------------------------------ */

  function validate(v) {
    if (isNaN(v.salary) || v.salary < 0) return 'cv.err.salary';
    if (isNaN(v.empTax) || v.empTax < 0 || v.empTax > 89) return 'cv.err.tax';
    if (isNaN(v.conTax) || v.conTax < 0 || v.conTax > 89) return 'cv.err.tax';
    if (isNaN(v.empHours) || v.empHours <= 0) return 'cv.err.hours';
    if (isNaN(v.pto) || v.pto < 0 || v.pto > 260) return 'cv.err.pto';
    if (isNaN(v.rate) || v.rate < 0) return 'cv.err.rate';
    if (isNaN(v.billable) || v.billable <= 0) return 'cv.err.billable';
    if (isNaN(v.weeks) || v.weeks < 1 || v.weeks > 52) return 'cv.err.weeks';
    return '';
  }

  function compute() {
    var errBox = $('cv-error');
    var v = {
      salary: read('cv-emp-salary'),
      empTax: read('cv-emp-tax'),
      benefits: read('cv-emp-benefits'),
      pto: read('cv-emp-pto'),
      empHours: read('cv-emp-hours'),
      rate: read('cv-con-rate'),
      billable: read('cv-con-billable'),
      admin: read('cv-con-admin'),
      weeks: read('cv-con-weeks'),
      conTax: read('cv-con-tax'),
      expenses: read('cv-con-expenses'),
      insurance: read('cv-con-insurance')
    };
    if (isNaN(v.benefits) || v.benefits < 0) v.benefits = 0;
    if (isNaN(v.admin) || v.admin < 0) v.admin = 0;
    if (isNaN(v.expenses) || v.expenses < 0) v.expenses = 0;
    if (isNaN(v.insurance) || v.insurance < 0) v.insurance = 0;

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

    var empDed = v.salary * v.empTax / 100;
    var empNet = v.salary - empDed;
    var empTotal = empNet + v.benefits;
    var workDays = 260 - v.pto;
    var empHoursYr = v.empHours * workDays / 5;
    var empHourly = empHoursYr > 0 ? empTotal / empHoursYr : 0;
    var ptoValue = v.salary / 260 * v.pto;

    var billableYr = v.billable * v.weeks;
    var revenue = v.rate * billableYr;
    var profit = revenue - v.expenses - v.insurance;
    var conTaxAmt = Math.max(0, profit) * v.conTax / 100;
    var conNet = profit - conTaxAmt;
    var conHoursYr = (v.billable + v.admin) * v.weeks;
    var conHourly = conHoursYr > 0 ? conNet / conHoursYr : 0;
    var breakEven = billableYr > 0
      ? (empTotal / (1 - v.conTax / 100) + v.expenses + v.insurance) / billableYr
      : 0;
    var diff = conNet - empTotal;
    var gapHourly = conHourly - empHourly;

    state = {
      v: v,
      empDed: empDed,
      empNet: empNet,
      empTotal: empTotal,
      workDays: workDays,
      empWeeks: workDays / 5,
      empHoursYr: empHoursYr,
      empHourly: empHourly,
      ptoValue: ptoValue,
      billableYr: billableYr,
      revenue: revenue,
      profit: profit,
      conTaxAmt: conTaxAmt,
      conNet: conNet,
      conHoursYr: conHoursYr,
      conHourly: conHourly,
      breakEven: breakEven,
      diff: diff,
      gapHourly: gapHourly
    };
    render();
  }

  /* ------------------------------------------------------------------------
     Render
     ------------------------------------------------------------------------ */

  function fmtStatInt(n) {
    return new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(n);
  }

  function render() {
    var label = $('cv-primary-label');
    var value = $('cv-primary-value');
    var sub = $('cv-primary-sub');
    var statsEl = $('cv-stats');
    var bdEl = $('cv-breakdown');
    if (!value) return;
    var s = state;
    if (!s) {
      if (label) label.textContent = '';
      value.textContent = '\u2014';
      if (sub) sub.textContent = '';
      if (statsEl) statsEl.innerHTML = '';
      if (bdEl) bdEl.innerHTML = '';
      return;
    }
    var v = s.v;

    var tie = Math.abs(s.diff) < 1;
    if (tie) {
      if (label) label.textContent = t('cv.res.labelTie');
      value.textContent = fmtMoney(0);
      value.classList.remove('is-negative');
    } else if (s.diff > 0) {
      if (label) label.textContent = t('cv.res.labelAhead');
      value.textContent = fmtMoney(s.diff);
      value.classList.remove('is-negative');
    } else {
      if (label) label.textContent = t('cv.res.labelBehind');
      value.textContent = fmtMoney(-s.diff);
      value.classList.add('is-negative');
    }
    if (sub) {
      sub.textContent = t('cv.res.sub', { emp: fmtMoney(s.empHourly, 2), con: fmtMoney(s.conHourly, 2) });
    }

    if (statsEl) {
      statsEl.innerHTML = [
        statCard(t('cv.res.stat.emp'), fmtMoney(s.empTotal)),
        statCard(t('cv.res.stat.con'), fmtMoney(s.conNet)),
        statCard(t('cv.res.stat.break'), fmtMoney(s.breakEven, 2)),
        statCard(t('cv.res.stat.gap'), (s.gapHourly >= 0 ? '+' : '\u2212') + fmtMoney(Math.abs(s.gapHourly), 2))
      ].join('');
    }

    if (bdEl) {
      bdEl.innerHTML = [
        bdHead(t('cv.group.employee')),
        bdRow(t('cv.bd.emp.gross'), '', fmtMoney(v.salary)),
        bdRow(t('cv.bd.emp.taxSub', { pct: fmtStatInt(v.empTax) }), '', '\u2212 ' + fmtMoney(s.empDed)),
        bdRow(t('cv.bd.emp.net'), '', fmtMoney(s.empNet)),
        bdRow(t('cv.bd.emp.benefits'), '', '+ ' + fmtMoney(v.benefits)),
        bdRow(t('cv.bd.emp.total'), '', fmtMoney(s.empTotal), true),
        bdRow(t('cv.bd.emp.pto', { days: fmtStatInt(v.pto) }), t('cv.bd.emp.ptoSub'), fmtMoney(s.ptoValue)),
        bdRow(t('cv.bd.emp.hours'), t('cv.bd.emp.hoursSub', { wk: fmtStatInt(v.empHours), weeks: fmtStatInt(s.empWeeks) }), fmtStatInt(s.empHoursYr) + ' h'),
        bdRow(t('cv.bd.emp.hourly'), t('cv.bd.emp.hourlySub'), fmtMoney(s.empHourly, 2) + ' / h'),
        bdHead(t('cv.group.contractor')),
        bdRow(t('cv.bd.con.rev'), t('cv.bd.con.revSub', { rate: fmtMoney(v.rate, 2), bh: fmtStatInt(s.billableYr) }), fmtMoney(s.revenue)),
        bdRow(t('cv.bd.con.exp'), '', '\u2212 ' + fmtMoney(v.expenses)),
        bdRow(t('cv.bd.con.ins'), '', '\u2212 ' + fmtMoney(v.insurance)),
        bdRow(t('cv.bd.con.tax', { pct: fmtStatInt(v.conTax) }), '', '\u2212 ' + fmtMoney(s.conTaxAmt)),
        bdRow(t('cv.bd.con.net'), '', fmtMoney(s.conNet), true),
        bdRow(t('cv.bd.con.hours'), t('cv.bd.con.hoursSub', { wk: fmtStatInt(v.billable + v.admin), weeks: fmtStatInt(v.weeks) }), fmtStatInt(s.conHoursYr) + ' h'),
        bdRow(t('cv.bd.con.hourly'), t('cv.bd.con.hourlySub'), fmtMoney(s.conHourly, 2) + ' / h'),
        bdHead(t('cv.ui.breakeven')),
        bdRow(t('cv.bd.break'), t('cv.bd.breakSub'), fmtMoney(s.breakEven, 2) + ' / h'),
        bdRow(t('cv.bd.gap'), t('cv.bd.gapSub'), (s.gapHourly >= 0 ? '+' : '\u2212') + fmtMoney(Math.abs(s.gapHourly), 2) + ' / h')
      ].join('');
    }
  }

  function buildCopy() {
    var s = state;
    if (!s) return '';
    var lines = [];
    lines.push(t('cv.copy.title'));
    if (Math.abs(s.diff) < 1) lines.push(t('cv.copy.resultTie'));
    else if (s.diff > 0) lines.push(t('cv.copy.resultAhead', { v: fmtMoney(s.diff) }));
    else lines.push(t('cv.copy.resultBehind', { v: fmtMoney(-s.diff) }));
    lines.push(t('cv.copy.empLine', {
      net: fmtMoney(s.empNet),
      ben: fmtMoney(s.v.benefits),
      total: fmtMoney(s.empTotal),
      hourly: fmtMoney(s.empHourly, 2)
    }));
    lines.push(t('cv.copy.conLine', {
      rate: fmtMoney(s.v.rate, 2),
      bh: fmtStatInt(s.billableYr),
      rev: fmtMoney(s.revenue),
      net: fmtMoney(s.conNet),
      hourly: fmtMoney(s.conHourly, 2)
    }));
    lines.push(t('cv.copy.break', { rate: fmtMoney(s.breakEven, 2) }));
    lines.push(SITE_URL);
    return lines.join('\n');
  }

  /* ------------------------------------------------------------------------
     Wiring
     ------------------------------------------------------------------------ */

  function init() {
    var form = $('cv-form');
    if (!form) return;
    var ids = ['cv-emp-salary', 'cv-emp-tax', 'cv-emp-benefits', 'cv-emp-pto', 'cv-emp-hours',
      'cv-con-rate', 'cv-con-billable', 'cv-con-admin', 'cv-con-weeks', 'cv-con-tax',
      'cv-con-expenses', 'cv-con-insurance'];
    ids.forEach(function (id) {
      var el = $(id);
      if (el) el.addEventListener('input', compute);
    });
    var cur = $('cv-currency');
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
    var copyBtn = $('cv-copy');
    var statusEl = $('cv-copy-status');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        if (!state) return;
        copyText(buildCopy(), function (ok) {
          flashStatus(statusEl, ok ? t('cv.copyDone') : t('cv.copyFail'), ok);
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
