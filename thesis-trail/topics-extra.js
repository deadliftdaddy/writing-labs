// Extra interest areas, debate questions, and research links for the Thesis Trail.
// To add a topic: copy one topic(...) block, give it a new id, and edit the text.
// Reasons must read correctly after the word "because" (lowercase, no period).
(() => {
const overview = (title, publisher, url, note) => ({ kind: "Balanced overview", title, publisher, url, note });
const evidence = (title, publisher, url, note) => ({ kind: "Evidence source", title, publisher, url, note });
const proCon = (term) => overview("Britannica ProCon Debate Library", "Britannica ProCon", "https://www.britannica.com/procon", `Search the library for “${term}” to see the main arguments on both sides before you follow the evidence.`);
const topics = [], sources = {};
const side = ([label, claim, ...reasons]) => ({ label, claim, reasons: reasons.map(([angle, text]) => ({ angle, text })) });
function topic(id, categories, question, context, yes, no, links) {
  topics.push({ id, categories, question, context, sides: { yes: side(yes), no: side(no) } });
  sources[id] = links;
}

/* ---------- WORK & MONEY ---------- */
topic("four-day-workweek", ["work", "health"],
  "Should a 32-hour, four-day workweek become the national standard?",
  "Trials report happier, less burned-out workers, but many jobs need coverage every day and results come from companies that volunteered.",
  ["Yes, shorten the week", "The United States should make a 32-hour workweek with no loss in pay the national standard",
    ["Well-being", "a shorter week can reduce burnout and stress"],
    ["Focus", "rested workers can cut low-value meetings and busywork"],
    ["Family", "an extra day off gives people time for caregiving, school, and community"],
    ["Hiring", "a better schedule helps employers keep good workers"]],
  ["No, keep 40 hours", "The United States should keep the 40-hour workweek as the national standard",
    ["Cost", "employers may have to hire more staff or pay more overtime"],
    ["Coverage", "hospitals, stores, and schools need people working every day"],
    ["Choice", "companies and workers should be free to set their own schedules"],
    ["Evidence", "trials with volunteer companies may not predict results for everyone else"]],
  [overview("Is US Ready for 32-Hour Workweek? Senate Hearing Weighs Pros, Cons", "SHRM", "https://www.shrm.org/topics-tools/news/is-us-ready-for-32-hour-workweek--senate-hearing-weighs-pros--co", "Summarizes what supporters and opponents told the U.S. Senate in 2024."),
   evidence("The Biggest Trial Yet Confirms Four-Day Workweek Makes Employees Happier", "Scientific American", "https://www.scientificamerican.com/article/biggest-trial-of-four-day-workweek-finds-workers-are-happier-and-feel-just/", "Reports on a 141-company study and explains its limits, including self-reported results.")]);

topic("gig-workers", ["work", "technology"],
  "Should app-based gig workers be classified as employees?",
  "Employee status brings protections such as sick pay and unemployment insurance, while contractor status lets drivers and couriers choose when they work.",
  ["Yes, make them employees", "States should classify app-based drivers and delivery workers as employees",
    ["Protection", "employees receive sick pay, overtime, and unemployment insurance"],
    ["Fair pay", "drivers should be paid for the time they spend waiting for an order"],
    ["Control", "apps set the prices and rules the way an employer does"],
    ["Fair competition", "companies that hire employees should not be undercut by those that do not"]],
  ["No, keep them contractors", "States should allow app-based drivers and delivery workers to remain independent contractors",
    ["Flexibility", "many workers depend on choosing their own hours"],
    ["Access", "gig work offers quick income to people who cannot hold a fixed schedule"],
    ["Price", "higher labor costs could raise prices and reduce available work"],
    ["Alternatives", "states can require some benefits without full employee status"]],
  [overview("Uber, Lyft, DoorDash Workers Remain Contractors Due to California Supreme Court Ruling", "CalMatters", "https://calmatters.org/economy/2024/07/prop-22-california-gig-work-law-upheld/", "Explains the 2024 Proposition 22 ruling with voices from companies, drivers, and labor groups."),
   evidence("Independent Contracting and Gig Work", "UC Berkeley Labor Center", "https://laborcenter.berkeley.edu/low-wage-work/independent-contracting-gig-work/", "A collection of studies on driver pay and worker classification. The center often supports stronger worker protections, so compare its findings with other sources."),
   evidence("Contingent Jobs and Alternative Work Arrangements: What You Need to Know", "U.S. Bureau of Labor Statistics", "https://www.bls.gov/blog/2024/contingent-jobs-and-alternative-work-arrangements-what-you-need-to-know.htm", "Federal data on how many people work as contractors or in temporary jobs.")]);

topic("unpaid-internships", ["work", "school"],
  "Should unpaid internships be banned?",
  "Internships can open doors, but working for free is easier for students who already have financial support.",
  ["Yes, ban them", "Employers should be required to pay all interns",
    ["Access", "unpaid positions shut out students who need a paycheck"],
    ["Outcomes", "paid interns tend to receive more job offers"],
    ["Fairness", "people who do useful work deserve wages"],
    ["Clarity", "one clear rule is easier to enforce than a case-by-case legal test"]],
  ["No, allow them", "Employers should be allowed to offer unpaid internships that focus on learning",
    ["Opportunity", "small organizations may cancel internships they cannot afford to pay for"],
    ["Learning", "a well-designed internship can work like a class"],
    ["Networking", "interns gain contacts and experience in competitive fields"],
    ["Credit", "college credit can be fair compensation"]],
  [overview("Are Unpaid Internships Worth It?", "KQED", "https://www.kqed.org/education/535152/are-unpaid-internships-worth-it", "A student-friendly look at what unpaid interns gain and what they give up."),
   evidence("Fact Sheet #71: Internship Programs Under the Fair Labor Standards Act", "U.S. Department of Labor", "https://www.dol.gov/agencies/whd/fact-sheets/71-flsa-internships", "The federal test for deciding when an intern must be paid."),
   evidence("Paid Interns/Co-ops See Greater Offer Rates and Salary Offers Than Their Unpaid Classmates", "National Association of Colleges and Employers", "https://www.naceweb.org/job-market/internships/paid-interns-co-ops-see-greater-offer-rates-and-salary-offers-than-their-unpaid-classmates/", "Survey data from the Class of 2015. Look for newer numbers, and ask whether pay caused the difference.")]);

topic("tipping", ["work", "culture"],
  "Should restaurants replace tipping with higher set wages?",
  "Tips can reward good service and boost pay, but they also make income unpredictable and leave customers unsure what is expected.",
  ["Yes, replace tips", "Restaurants should replace tipping with higher set wages",
    ["Stability", "workers deserve a predictable paycheck"],
    ["Fairness", "pay should not depend on a customer’s mood or bias"],
    ["Transparency", "customers should see the full cost of a meal up front"],
    ["Simplicity", "set prices remove the pressure of constant tip screens"]],
  ["No, keep tipping", "Restaurants should keep tipping as part of workers’ pay",
    ["Earnings", "many servers earn more with tips than they would from a flat wage"],
    ["Service", "tips let customers reward excellent work"],
    ["Price", "restaurants would likely raise menu prices or add service fees"],
    ["Choice", "customers should decide how much extra to pay"]],
  [overview("Should Tipping Culture in the U.S. Be Abolished?", "Bill of Rights Institute", "https://billofrightsinstitute.org/ttv/debates/should-tipping-culture-in-the-u-s-be-abolished/", "A short classroom debate page with arguments for both sides."),
   evidence("Tipping Culture in America: Public Sees a Changed Landscape", "Pew Research Center", "https://www.pewresearch.org/2023/11/09/tipping-culture-in-america/", "A 2023 survey of nearly 12,000 adults about when, why, and how much people tip."),
   evidence("The Varied Landscape of Minimum Wages and Tip Credits in the U.S.", "Pew Research Center", "https://www.pewresearch.org/short-reads/2023/11/21/the-varied-landscape-of-minimum-wages-and-tip-credits-in-the-us/", "Shows how wage rules for tipped workers differ from state to state.")]);

topic("credit-card-cap", ["work", "community"],
  "Should credit card interest rates be capped?",
  "A federal cap could save borrowers money, but lenders may respond by approving fewer people or cutting rewards.",
  ["Yes, cap rates", "Congress should cap credit card interest rates",
    ["Savings", "lower rates would leave families with more money"],
    ["Debt", "high interest can trap borrowers who are already struggling"],
    ["Profit", "card companies can afford to charge less"],
    ["Precedent", "federal law already limits rates on many loans to military members"]],
  ["No, do not cap rates", "Congress should not cap credit card interest rates",
    ["Access", "lenders may turn away people with low credit scores"],
    ["Alternatives", "borrowers who lose cards may turn to riskier loans"],
    ["Rewards", "banks may cut benefits or add new fees"],
    ["Choice", "adults should be able to compare cards and decide for themselves"]],
  [overview("Interest Rate Caps on Credit Cards (PDF)", "Congressional Research Service", "https://www.congress.gov/crs_external_products/IF/PDF/IF12861/IF12861.4.pdf", "A short nonpartisan summary of the proposals and the arguments for and against them."),
   evidence("Capping Credit Card Rates (PDF)", "Vanderbilt Policy Accelerator", "https://cdn.vanderbilt.edu/vu-URL/wp-content/uploads/sites/412/2025/10/01144344/Capping-Credit-Card-Rates.pdf", "Estimates how much borrowers would save at different caps. It favors a cap, so test it against the concerns in the Congressional report.")]);

topic("student-loan-forgiveness", ["work", "school"],
  "Should the federal government cancel student loan debt?",
  "Cancellation could help borrowers buy homes and build savings, but critics question who benefits most and who pays.",
  ["Yes, cancel debt", "The federal government should cancel a significant amount of student loan debt",
    ["Relief", "loan payments keep many borrowers from saving or buying a home"],
    ["Equity", "debt weighs most heavily on families with the least wealth"],
    ["Investment", "educated workers benefit the whole country"],
    ["Second chances", "some borrowers left college with debt but no degree"]],
  ["No, do not cancel it", "The federal government should not broadly cancel student loan debt",
    ["Fairness", "people who repaid loans or never attended college would share the cost"],
    ["Targeting", "broad cancellation would also help high-earning graduates"],
    ["Root cause", "cancellation does not lower the price of college"],
    ["Alternatives", "income-based repayment can focus help on struggling borrowers"]],
  [overview("What Are the Pros and Cons of Student Loan Forgiveness?", "Peter G. Peterson Foundation", "https://www.pgpf.org/article/what-are-the-pros-and-cons-of-student-loan-forgiveness/", "A short list of arguments on both sides from a group focused on the national debt. It is from 2022, so check for newer policies."),
   evidence("Student Debt Cancellation IS Progressive: Correcting Empirical and Conceptual Errors", "Roosevelt Institute", "https://rooseveltinstitute.org/publications/student-debt-cancellation-is-progressive/", "Argues that cancellation helps people with the least wealth. Read it beside the Brookings article and compare how each one measures fairness."),
   evidence("Student Loan Forgiveness Is Regressive Whether Measured by Income, Education, or Wealth", "Brookings Institution", "https://www.brookings.edu/articles/student-loan-forgiveness-is-regressive-whether-measured-by-income-education-or-wealth", "Argues the opposite: broad forgiveness gives the most to people who are better off.")]);

topic("surveillance-pricing", ["work", "technology"],
  "Should stores be banned from using personal data to set individual prices?",
  "Companies can use browsing, location, and shopping data to show different people different prices or discounts.",
  ["Yes, ban it", "Stores should be banned from using personal data to set individual prices",
    ["Fairness", "two people should not pay different prices for the same item because of their data"],
    ["Privacy", "shoppers rarely know what information is being collected"],
    ["Affordability", "personalized prices could hit low-income shoppers hardest"],
    ["Trust", "customers need to know that a posted price is the real price"]],
  ["No, allow it", "Stores should be allowed to use customer data to personalize prices and discounts",
    ["Savings", "customer data helps stores offer useful discounts"],
    ["Cost", "complicated rules could raise costs for businesses and shoppers"],
    ["Alternatives", "disclosure rules could inform shoppers without a full ban"],
    ["Competition", "shoppers can compare prices and buy somewhere else"]],
  [overview("Why Surveillance Pricing Bans Are Suddenly Gaining Traction This Year", "CalMatters", "https://calmatters.org/economy/technology/2026/05/why-surveillance-pricing-bans-are-suddenly-gaining-traction-this-year-and-not-just-in-california/", "Explains 2026 proposals in California and other states. Laws are changing quickly, so check for updates."),
   evidence("Surveillance Pricing", "Federal Trade Commission", "https://www.ftc.gov/news-events/features/surveillance-pricing", "The FTC’s collected research on how companies use personal data to set prices.")]);

topic("paid-family-leave", ["work", "health"],
  "Should the United States guarantee paid family leave?",
  "Federal law does not require private employers to offer paid leave, so access depends on a worker’s state and job.",
  ["Yes, guarantee it", "The United States should guarantee paid family leave for all workers",
    ["Health", "parents and newborns need time to recover and bond"],
    ["Equity", "low-wage workers are often the least able to take unpaid time off"],
    ["Retention", "workers are more likely to return to a job that supports them"],
    ["Experience", "state programs give the country working models to study"]],
  ["No, leave it to states and employers", "The United States should leave paid family leave to states and employers",
    ["Cost", "a national program would require higher taxes or spending cuts"],
    ["Flexibility", "employers and workers can design benefits that fit their needs"],
    ["Small business", "small companies may struggle to cover for absent workers"],
    ["Local control", "states can test different approaches"]],
  [overview("Paid Family and Medical Leave in the United States (PDF)", "Congressional Research Service", "https://www.congress.gov/crs_external_products/R/PDF/R44835/R44835.30.pdf", "A nonpartisan report on who has paid leave now and how state programs work."),
   evidence("California’s Paid Family Leave Law: Lessons from the First Decade", "U.S. Department of Labor", "https://www.dol.gov/agencies/oasp/evaluation/WorkerLeaveStudy/WL-California-Paid-Family-Leave-Law", "California’s program started in 2004. Open the full brief from this page."),
   evidence("Americans Want a National Paid Family Leave Program—But Not If They Have to Pay For It", "The Heritage Foundation", "https://www.heritage.org/budget-and-spending/report/americans-want-national-paid-family-leave-program-not-if-they-have-pay", "A conservative policy group’s case against a national program, with survey results.")]);

/* ---------- LAW & JUSTICE ---------- */
topic("death-penalty", ["law"],
  "Should the United States abolish the death penalty?",
  "The debate weighs justice for serious crimes against the risk of error, unequal treatment, and uncertain evidence about deterrence.",
  ["Yes, abolish it", "The United States should abolish the death penalty",
    ["Error", "a wrongful execution can never be undone"],
    ["Fairness", "outcomes can depend on location, race, and quality of legal help"],
    ["Evidence", "research has not shown that executions prevent murder"],
    ["Alternatives", "life in prison can protect the public without an execution"]],
  ["No, keep it as an option", "The United States should keep the death penalty for the most serious crimes",
    ["Justice", "some crimes are severe enough to deserve the strongest punishment"],
    ["Families", "a death sentence may bring some victims’ families a sense of justice"],
    ["Local choice", "voters in each state should decide"],
    ["Safeguards", "appeals and DNA testing can reduce mistakes"]],
  [proCon("death penalty"),
   evidence("Current Research Not Sufficient to Assess Deterrent Effect of the Death Penalty", "National Academies", "https://www.nationalacademies.org/news/current-research-not-sufficient-to-assess-deterrent-effect-of-the-death-penalty", "Explains why past studies cannot prove that the death penalty raises or lowers homicide rates."),
   evidence("Capital Punishment, 2023: Statistical Tables (PDF)", "Bureau of Justice Statistics", "https://bjs.ojp.gov/document/cp23st.pdf", "Federal counts of death sentences and executions by state and year."),
   evidence("Most Americans Favor the Death Penalty for Those Convicted of Murder", "Pew Research Center", "https://www.pewresearch.org/politics/2026/08/06/most-americans-favor-the-death-penalty-for-those-convicted-of-murder/", "August 2026 survey results on support, fairness, and whether people think it prevents crime.")]);

topic("felon-voting", ["law", "community"],
  "Should people with felony convictions be allowed to vote?",
  "State rules range from no restrictions at all to losing voting rights even after a sentence ends.",
  ["Yes, restore the vote", "States should allow people with felony convictions to vote",
    ["Citizenship", "people remain citizens who live under the law"],
    ["Reentry", "voting can help people reconnect with their communities"],
    ["Equity", "current bans affect Black citizens at higher rates"],
    ["Consistency", "basic rights should not change at a state border"]],
  ["No, allow limits", "States should be able to limit voting for people with felony convictions",
    ["Accountability", "losing the vote can be part of the consequence for a serious crime"],
    ["Trust", "people who break major laws should first show they will follow them"],
    ["Process", "people can apply to have their rights restored"],
    ["State authority", "each state should set its own voting rules"]],
  [overview("Arguments For and Against Allowing People Convicted of a Felony to Vote While Incarcerated", "Ballotpedia", "https://ballotpedia.org/Arguments_for_and_against_allowing_felons_to_vote_while_incarcerated", "Sorts quoted arguments from both sides. It focuses on voting from prison, the most debated part of the issue."),
   evidence("Locked Out 2024: Four Million Denied Voting Rights Due to a Felony Conviction", "The Sentencing Project", "https://www.sentencingproject.org/reports/locked-out-2024-four-million-denied-voting-rights-due-to-a-felony-conviction/", "State-by-state estimates from a group that supports restoring voting rights.")]);

topic("cash-bail", ["law"],
  "Should states end cash bail?",
  "Without cash bail, judges decide who waits for trial at home based on risk instead of ability to pay.",
  ["Yes, end cash bail", "States should end cash bail",
    ["Fairness", "freedom before trial should not depend on money"],
    ["Stability", "even a short jail stay can cost someone a job or housing"],
    ["Evidence", "several places reduced cash bail without a large drop in court appearances"],
    ["Presumption", "people awaiting trial have not been convicted"]],
  ["No, keep cash bail", "States should keep cash bail as an option for judges",
    ["Safety", "some people may commit new crimes after release"],
    ["Accountability", "money at stake gives defendants a reason to return to court"],
    ["Judgment", "judges need more than one tool for different cases"],
    ["Caution", "the results of zero-bail policies have been mixed"]],
  [overview("Cashless Bail, Explained: What It Is, How It Works and Why Trump Is Targeting It", "Stateline", "https://stateline.org/2025/09/23/cashless-bail-explained-what-it-is-how-it-works-and-why-trump-is-targeting-it/", "Defines the key terms and covers arguments and evidence from both sides."),
   evidence("Policy Brief: What Happened When California Suspended Bail During COVID?", "Public Policy Institute of California", "https://www.ppic.org/publication/policy-brief-what-happened-when-california-suspended-bail-during-covid/", "California data on rearrests, with findings that complicate both sides."),
   evidence("Promising Strategies for Reforming Pretrial Justice Systems", "MDRC", "https://www.mdrc.org/work/publications/promising-strategies-reforming-pretrial-justice-systems-strengthening-presumption", "Compares bail reforms in New Jersey, New York, Philadelphia, and Cook County.")]);

topic("juveniles-adult-court", ["law", "community"],
  "Should teenagers ever be tried as adults?",
  "Courts must balance public safety and the seriousness of a crime with what we know about teenage development.",
  ["Yes, in serious cases", "Courts should be able to try teenagers as adults for the most serious violent crimes",
    ["Safety", "some offenses pose a serious threat to the community"],
    ["Accountability", "older teens can understand that violent acts are wrong"],
    ["Victims", "the response should match the harm done"],
    ["Judgment", "a judge can weigh the facts of each case"]],
  ["No, keep them in juvenile court", "Teenagers should be tried only in juvenile court",
    ["Development", "teenagers have less impulse control than adults"],
    ["Rehabilitation", "juvenile programs are designed to help young people change"],
    ["Harm", "adult facilities can be dangerous for young people"],
    ["Evidence", "research does not clearly show that adult court prevents future crime"]],
  [overview("Why Prop. 57 Could Keep More Kids Out of Adult Court", "KQED", "https://www.kqed.org/news/11118917/why-prop-57-could-keep-more-kids-out-of-adult-court", "A prosecutor and reform advocates explain their views before California’s 2016 vote. Check how the law has changed since then."),
   evidence("Youth in the Adult Criminal Justice System", "Office of Juvenile Justice and Delinquency Prevention", "https://ojjdp.ojp.gov/model-programs-guide/literature-reviews/youth-in-the-adult-criminal-justice-system", "A 2024 federal review of studies on deterrence, repeat offenses, and safety.")]);

topic("prison-labor", ["law", "work"],
  "Should states ban required work in prison?",
  "California voters rejected a ban in 2024. The debate continues over pay, job training, punishment, and prison order.",
  ["Yes, make work voluntary", "States should ban required work in prison",
    ["Dignity", "no one should be forced to work as punishment"],
    ["Rehabilitation", "people could choose classes or treatment instead"],
    ["Safety", "workers should be able to refuse dangerous jobs"],
    ["Pay", "many incarcerated workers earn less than a dollar an hour"]],
  ["No, allow required work", "States should be allowed to require people in prison to work",
    ["Responsibility", "work can build habits that help after release"],
    ["Operations", "prisons depend on residents for cooking and cleaning"],
    ["Cost", "paying higher wages would cost taxpayers more"],
    ["Order", "a daily schedule can make prisons easier to manage"]],
  [overview("Prop. 6: Limit Forced Labor in State Prisons", "CalMatters", "https://calmatters.org/california-voter-guide-2024/propositions/prop-6-involuntary-servitude/", "A voter guide to California’s 2024 measure, including supporters and critics."),
   evidence("Proposition 6 Ballot Analysis", "California Legislative Analyst’s Office", "https://www.lao.ca.gov/BallotAnalysis/Proposition?number=6&year=2024", "Nonpartisan facts about prison work, pay, and possible costs."),
   evidence("Captive Labor: Exploitation of Incarcerated Workers", "ACLU and University of Chicago Law School", "https://www.aclu.org/publications/captive-labor-exploitation-incarcerated-workers", "National research from a civil-rights group that opposes forced prison labor.")]);

topic("private-prisons", ["law", "work"],
  "Should governments stop using private prisons?",
  "Private companies run some prisons and detention centers under contract. People disagree about cost, safety, and accountability.",
  ["Yes, stop using them", "Governments should stop contracting with private prison companies",
    ["Incentives", "companies should not profit when more people are locked up"],
    ["Safety", "a federal review found more safety incidents in contract prisons for most measures"],
    ["Transparency", "the public can find it harder to oversee a private company"],
    ["Responsibility", "punishment is a job for government"]],
  ["No, keep the option", "Governments should be allowed to contract with private prisons under strong oversight",
    ["Capacity", "contract prisons can relieve overcrowding"],
    ["Flexibility", "governments can end a contract when needs change"],
    ["Oversight", "better contracts and monitoring can fix many problems"],
    ["Comparison", "public prisons also have serious safety problems"]],
  [overview("Private Prisons, Explained", "The Conversation", "https://theconversation.com/private-prisons-explained-73038", "A researcher reviews claims about cost savings, quality, and the ethics of running prisons for profit."),
   evidence("Report on the Federal Bureau of Prisons’ Monitoring of Contract Prisons", "U.S. Department of Justice, Office of the Inspector General", "https://oig.justice.gov/news/doj-oig-releases-report-federal-bureau-prisons-monitoring-contract-prisons", "A 2016 federal comparison of safety in contract prisons and government-run prisons."),
   evidence("Examining the Inspector General’s Report on Private Prisons", "Reason Foundation", "https://reason.org/policy-brief/examining-the-inspector-generals-report-on-private-prisons/", "A libertarian group’s response to the federal report. Read the two together.")]);

topic("predictive-policing", ["law", "technology"],
  "Should police be allowed to use predictive software?",
  "These tools use past data to forecast where crime may happen, which may focus resources or repeat old patterns of bias.",
  ["Yes, with oversight", "Police should be allowed to use predictive software with independent oversight",
    ["Efficiency", "forecasts can help departments send limited staff where they are needed"],
    ["Prevention", "a visible presence in the right place may stop some crimes"],
    ["Consistency", "a tested tool can be more consistent than a hunch"],
    ["Accountability", "audits can show whether the software works"]],
  ["No, ban it", "Police should not use predictive software",
    ["Bias", "old arrest data can send officers back to the same neighborhoods"],
    ["Evidence", "few strong studies show that it reduces crime"],
    ["Rights", "people should not face extra scrutiny for crimes they have not committed"],
    ["Trust", "secret formulas can damage trust between police and residents"]],
  [overview("Law Enforcement Use of Predictive Policing Approaches: Proceedings of a Workshop", "National Academies", "https://www.nationalacademies.org/read/28037/chapter/1", "Police leaders and researchers discuss the promise, risks, and evidence."),
   evidence("Predictive Policing: Forecasting Crime for Law Enforcement", "RAND Corporation", "https://www.rand.org/pubs/research_briefs/RB9735.html", "A 2013 brief that explains what these tools can and cannot do.")]);

topic("federal-marijuana", ["law", "health"],
  "Should marijuana be legal under federal law?",
  "Many states allow marijuana while federal law still restricts it, which creates conflicts over health, business, and enforcement.",
  ["Yes, legalize it", "The federal government should legalize and regulate marijuana for adults",
    ["Consistency", "one national policy would end conflicts between state and federal law"],
    ["Regulation", "legal products can be tested, labeled, and taxed"],
    ["Justice", "fewer people would carry criminal records for possession"],
    ["Public opinion", "most Americans support some form of legalization"]],
  ["No, keep restrictions", "The federal government should keep restrictions on recreational marijuana",
    ["Health", "regular use can carry risks, especially for young people"],
    ["Road safety", "impaired driving is hard to measure and prevent"],
    ["Commercial pressure", "a national industry would have a reason to promote heavy use"],
    ["Unknowns", "researchers are still studying the effects of legalization"]],
  [overview("The Federal Status of Marijuana and the Policy Gap with States", "Congressional Research Service", "https://www.everycrsreport.com/reports/IF12270.html", "Explains how federal and state laws differ and the choices Congress has. Updated in March 2026, so check for newer changes."),
   evidence("Cannabis Policy Impacts Public Health and Health Equity", "National Academies", "https://www.nationalacademies.org/publications/27766", "A 2024 expert report on the public-health effects of state policies.")]);

/* ---------- INLAND EMPIRE ---------- */
topic("ie-warehouses", ["inland", "environment", "work"],
  "Should Inland Empire cities stop approving new warehouses near homes and schools?",
  "Logistics is one of the region’s largest sources of jobs, but truck traffic and diesel pollution often affect nearby neighborhoods.",
  ["Yes, stop approving them", "Inland Empire cities should stop approving new warehouses near homes and schools",
    ["Health", "diesel trucks add pollution where children live and play"],
    ["Traffic", "more trucks make local streets busier and less safe"],
    ["Equity", "warehouses are often built near lower-income communities"],
    ["Land use", "cities could save land for housing, parks, or other employers"]],
  ["No, keep approving them", "Inland Empire cities should keep approving warehouses that meet state and local rules",
    ["Jobs", "logistics employs many local residents"],
    ["Revenue", "new development can help pay for city services"],
    ["Regulation", "existing rules already push warehouses to cut emissions"],
    ["Cost", "tighter limits could raise prices or push businesses elsewhere"]],
  [overview("Job Killer or Neighborhood Protector? Proposed Warehouse Rules Divide Inland Empire", "LAist and CalMatters", "https://laist.com/news/climate-environment/job-killer-or-neighborhood-protector-proposed-warehouse-rules-divide-inland-empire", "Business, labor, city, and environmental voices on California’s 2024 warehouse bill, AB 98."),
   evidence("Warehouses, Pollution, and Social Disparities", "People’s Collective for Environmental Justice and University of Redlands", "https://earthjustice.org/documents/report/report-warehouses-pollution-and-social-disparities-in-southern-california", "A 2021 report by local advocates and Redlands students on who lives near warehouses."),
   evidence("2025 Southern California Economic Update: Riverside and San Bernardino Counties (PDF)", "Southern California Association of Governments", "https://scag.ca.gov/sites/default/files/2026-01/26-426-ES-0357-RegionalEconomicAnalysis2025CountyReportsRiversideSanBernardino-Final.pdf", "Regional job numbers, including how much the area depends on logistics."),
   evidence("WAIRE Program", "South Coast Air Quality Management District", "https://www.aqmd.gov/waire", "The rule that requires large warehouses to reduce or offset truck pollution.")]);

topic("ie-data-centers", ["inland", "technology", "environment"],
  "Should Southern California desert cities ban new data centers?",
  "AI and cloud computing need huge buildings with steady power and cooling. Coachella and Imperial County have both fought over proposals.",
  ["Yes, ban them", "Southern California desert cities should ban new data centers",
    ["Water", "cooling systems can add demand in a very dry region"],
    ["Power", "large data centers can strain the electric grid"],
    ["Health", "backup generators and power plants can worsen air quality"],
    ["Transparency", "companies may not report how much water they use"]],
  ["No, allow them with conditions", "Southern California desert cities should allow data centers that meet strict water and energy rules",
    ["Revenue", "projects can bring tax money and new infrastructure"],
    ["Technology", "modern cooling and recycled water can limit water use"],
    ["Conditions", "cities can require specific protections before approval"],
    ["Comparison", "some projects may use less water than the land’s current use"]],
  [overview("Massive, Water-Thirsty Data Centers Proposed in CA’s Hottest Communities", "Patch", "https://patch.com/california/across-ca/massive-water-thirsty-data-centers-proposed-cas-hottest-communities", "Covers residents’ concerns and the developer’s claims in May 2026. Search for what each city decided next."),
   evidence("Regulating Data Center Water Use in California", "UC Berkeley Center for Law, Energy and the Environment", "https://clee.berkeley.edu/publications/regulating-data-center-water-use-in-california/", "Explains what is known about water use and what local governments can require."),
   evidence("Data Centers Are Putting New Strain on California’s Grid", "CalMatters", "https://calmatters.org/environment/2025/11/data-center-environmental-report/", "Reports statewide estimates of electricity, water, emissions, and health costs.")]);

topic("ie-ebikes", ["inland", "health", "community"],
  "Should teenagers need a license to ride an e-bike?",
  "Yucaipa and other cities have written e-bike rules after complaints and crashes, while riders say e-bikes give them freedom.",
  ["Yes, require a license", "California should require teenagers to earn a license before riding an e-bike on public streets",
    ["Safety", "training teaches riders how to handle traffic"],
    ["Speed", "fast bikes demand more judgment than regular bikes"],
    ["Enforcement", "a license gives officers a clear rule to apply"],
    ["Responsibility", "riders who share the road should know its laws"]],
  ["No, do not require one", "California should not require teenagers to have a license to ride a legal e-bike",
    ["Access", "e-bikes get teens to school and work without a car"],
    ["Target", "illegal high-speed machines cause much of the danger"],
    ["Cost", "fees and tests could keep some families from using them"],
    ["Infrastructure", "protected bike lanes would prevent more serious crashes"]],
  [overview("License Plates for E-Bikes? California Bill Sparks Debate Over Safety", "Jefferson Public Radio", "https://www.ijpr.org/outdoors-leisure-and-sports/2026-02-28/license-plates-for-e-bikes-california-bill-sparks-debate-over-safety", "A lawmaker, a researcher, and a bike advocate debate registration, a question closely related to licensing."),
   evidence("Exploring Electric Bicycle Safety Performance Data and Policy Options for California", "Mineta Transportation Institute", "https://transweb.sjsu.edu/research/2423", "The state-requested study of e-bike crashes, injuries, and possible rules."),
   evidence("Deadly E-Bike Crashes Shaped 3 New California Safety Laws", "CalMatters", "https://calmatters.org/economy/2026/10/newsom-signs-ebike-safety-law/", "Explains the laws signed in 2026 and the criticism of them.")]);

topic("ie-short-term-rentals", ["inland", "community", "work"],
  "Should mountain and desert towns limit short-term rentals?",
  "Places such as Big Bear Lake and Joshua Tree depend on visitors, but residents worry about housing, noise, and neighborhood change.",
  ["Yes, set limits", "Mountain and desert towns should cap the number of short-term rentals",
    ["Housing", "some homes could serve year-round renters instead of visitors"],
    ["Neighborhoods", "limits can reduce noise, trash, and parking problems"],
    ["Services", "heavy visitor traffic can strain police and fire crews"],
    ["Community", "towns need full-time residents to support schools and local groups"]],
  ["No, avoid caps", "Mountain and desert towns should regulate short-term rentals without capping them",
    ["Economy", "visitors support local restaurants, shops, and jobs"],
    ["Revenue", "lodging taxes help pay for public services"],
    ["Property rights", "owners should be able to earn income from their homes"],
    ["Enforcement", "fines and permits can target problem rentals"]],
  [overview("Divide in Big Bear Lake Over Tourism and Short-Term Vacation Rentals", "San Bernardino County Sentinel", "https://sbcsentinel.com/2022/10/tourism-regulations-a-factor-in-2022-big-bear-lake-election/", "Covers both sides of Big Bear Lake’s 2022 vote. This local paper has a strong voice, so separate its facts from its opinions."),
   evidence("Summary of Short-Term Rental Outreach and Study Findings (PDF)", "County of San Bernardino", "https://lus.sbcounty.gov/wp-content/uploads/sites/48/Planning/STR_STUDY/FINAL-STR-Tech-Memo-and-Report.pdf", "The county’s 2023 study found no clear evidence that rentals were a main cause of rising rents."),
   evidence("What Impact Does Airbnb Have on Local Housing Prices and Rents?", "INFORMS", "https://www.informs.org/News-Room/INFORMS-Releases/News-Releases/What-Impact-Does-Airbnb-Have-on-Local-Housing-Prices-and-Rents", "Summarizes national research that did find higher prices and rents. Ask why the two studies differ.")]);

topic("ie-fire-zones", ["inland", "environment", "community"],
  "Should California stop new housing in the highest-risk wildfire areas?",
  "Foothill communities face growing fire danger, but California also needs more homes that people can afford.",
  ["Yes, stop new housing there", "California should stop approving new housing developments in the highest-risk wildfire areas",
    ["Safety", "fewer people would be in the path of a fast-moving fire"],
    ["Evacuation", "many foothill communities have only a few roads out"],
    ["Cost", "taxpayers and insurance customers share the price of rebuilding"],
    ["Smart growth", "cities can add housing in safer places"]],
  ["No, allow careful building", "California should allow new housing in wildfire areas when it meets strong safety standards",
    ["Supply", "the state cannot afford to lose more places to build"],
    ["Design", "fire-resistant materials and cleared space can lower the risk"],
    ["Property rights", "landowners should be able to use their land responsibly"],
    ["Local knowledge", "cities can judge the risk of each project"]],
  [overview("Why California Is Building New Houses in the Path of Wildfires", "Grist", "https://grist.org/cities/why-california-is-building-new-houses-in-the-path-of-wildfires/", "Explains the tension between fire safety and the housing shortage."),
   evidence("Rebuilding for a Resilient Recovery: Planning in California’s Wildland Urban Interface", "Next 10 and UC Berkeley", "https://www.next10.org/publications/rebuilding-resilient", "Compares rebuilding as usual with moving growth to safer areas.")]);

topic("ie-brightline", ["inland", "community"],
  "Should public money help pay for the Brightline West train to Las Vegas?",
  "The private high-speed line would run from Rancho Cucamonga to Las Vegas. Its costs have grown, and it has asked for a large federal loan.",
  ["Yes, support it", "The federal government should help pay for the Brightline West train",
    ["Traffic", "a train could take cars off Interstate 15"],
    ["Region", "a Rancho Cucamonga station could bring visitors and jobs"],
    ["Environment", "electric trains can move people with less pollution"],
    ["Progress", "the project could show that high-speed rail works in the United States"]],
  ["No, keep it private", "The federal government should not put more public money into the Brightline West train",
    ["Risk", "taxpayers could lose money if the company cannot repay its loans"],
    ["Rising cost", "the price has climbed far above early estimates"],
    ["Priorities", "local buses and commuter trains serve more daily riders"],
    ["Responsibility", "a private company should pay for its own project"]],
  [overview("Brightline Off the Rails? Financial Woes, Delayed Loan Lead to Concerns for Vegas High-Speed Train", "The Nevada Independent", "https://thenevadaindependent.com/article/brightline-off-the-rails-financial-woes-delayed-loan-lead-to-concerns-for-vegas-high-speed-rail-train", "A July 2026 look at the money, the delays, and the case for the train. Check for newer reports."),
   evidence("Brightline West Cajon Pass High-Speed Rail Environmental Assessment", "Federal Railroad Administration", "https://railroads.dot.gov/elibrary/brightline-west-cajon-pass-high-speed-rail-environmental-assessment", "The federal review of the Inland Empire section. Open the PDF from this page."),
   evidence("High-Speed Train from California to Las Vegas Tries to Slow Rising Costs", "LAist and NPR", "https://laist.com/news/transportation/high-speed-train-california-to-las-vegas-rising-costs", "Includes supporters and an analyst who doubts the project.")]);

topic("ie-lithium", ["inland", "environment", "work"],
  "Should California speed up lithium production near the Salton Sea?",
  "Lithium goes into the batteries for cars and power storage. The area southeast of the Coachella Valley has a large supply and serious air and water concerns.",
  ["Yes, speed it up", "California should speed up lithium production near the Salton Sea",
    ["Clean energy", "batteries for cars and the grid need lithium"],
    ["Jobs", "new industry could help an area with few high-paying jobs"],
    ["Supply", "local production would reduce dependence on other countries"],
    ["Revenue", "a lithium tax could fund local needs"]],
  ["No, slow down", "California should not speed up lithium production near the Salton Sea until the risks are resolved",
    ["Water", "projects would need water from a stressed river system"],
    ["Air", "residents already live with unhealthy dust"],
    ["Tribal land", "development could harm places that are sacred to local tribes"],
    ["Benefits", "promised jobs and money may not reach nearby communities"]],
  [overview("California Politicians Promised White Gold in “Lithium Valley.” But Are Those Dreams Fading?", "CalMatters", "https://calmatters.org/environment/2026/09/lithium-valley-salton-sea-projects/", "A September 2026 update with officials, companies, tribes, and community groups."),
   evidence("Lithium Valley Commission", "California Energy Commission", "https://www.energy.ca.gov/data-reports/california-power-generation-and-power-sources/geothermal-energy/lithium-valley", "The state commission’s report and its 15 recommendations."),
   evidence("The Devil Is in the Details", "Earthworks", "https://earthworks.org/resources/the-devil-is-in-the-details/", "An environmental group’s review of risks at one project.")]);

topic("ie-joshua-trees", ["inland", "environment"],
  "Should California loosen its protections for western Joshua trees?",
  "A 2023 state law limits cutting down the trees. High desert cities say it slows housing and jobs, while scientists warn about climate change and lost habitat.",
  ["Yes, loosen them", "California should loosen its protections for western Joshua trees",
    ["Housing", "tree fees and surveys raise the cost of new homes"],
    ["Jobs", "high desert cities need room for new employers"],
    ["Local control", "cities know which projects their communities need"],
    ["Clean energy", "strict rules can slow solar projects"]],
  ["No, keep them strong", "California should keep strong protections for western Joshua trees",
    ["Climate", "the trees already face hotter and drier conditions"],
    ["Habitat", "desert animals depend on them"],
    ["Compromise", "the current law already lets projects move forward for a fee"],
    ["Heritage", "the trees are part of the desert’s identity and tourism"]],
  [overview("California Protects Its Joshua Trees. A New Bill Could Allow More to Be Cut Down for Development", "CalMatters", "https://calmatters.org/environment/2024/05/california-joshua-tree/", "A 2024 article with a High Desert lawmaker’s case and environmental groups’ response."),
   evidence("Western Joshua Tree Conservation Plan", "California Department of Fish and Wildlife", "https://wildlife.ca.gov/Conservation/Environmental-Review/WJT/Conservation-Plan", "The state’s official plan and the reasons for protecting the tree."),
   evidence("Cities Worry New Protections for the Joshua Tree Will Halt Housing in the High Desert", "Western City, League of California Cities", "https://www.westerncity.com/article/cities-worry-new-protections-joshua-tree-will-halt-housing-high-desert", "The cities’ side, with examples of costs and delays.")]);

/* ---------- AREAS AND GENERAL SOURCES ---------- */
/* ---------- SPECIFIC SOURCES FOR THE ORIGINAL TOPICS ----------
   Each page below was opened and read on January 1, 2027, except the ProCon library page (the site blocks automated checks). */
const library = overview("Britannica ProCon Debate Library", "Britannica ProCon", "https://www.britannica.com/procon", "Search the debate library for a quick overview of major arguments, background, and vocabulary before following the evidence.");

/* School */
sources["four-day-week"] = [
  overview("Four-Day School Week Overview", "National Conference of State Legislatures", "https://www.ncsl.org/education/four-day-school-week-overview", "Lays out the benefits and drawbacks and explains why small rural districts have led the change."),
  evidence("Can Four Equal Five? Assessing the Four-Day School Week", "RAND", "https://www.rand.org/pubs/research_briefs/RBA373-1.html", "Finds slower growth in test scores and small savings, but strong support from families."),
  evidence("The Four-Day School Week: Are the Pros Worth the Cons?", "RAND", "https://www.rand.org/pubs/commentary/2023/04/the-four-day-school-week-are-the-pros-worth-the-cons.html", "A commentary that weighs teacher morale and hiring against learning losses and decides the costs are greater.")];
sources["financial-literacy"] = [library,
  evidence("More States Require Personal Finance. But Does It Actually Work?", "Education Week", "https://www.edweek.org/teaching-learning/more-states-require-personal-finance-but-does-it-actually-work/2026/06", "Explains why stand-alone courses with trained teachers help more than lessons tucked into other classes."),
  evidence("Financial Literacy Requirements Linked to Better Youth Credit Outcomes", "Education Week", "https://www.edweek.org/teaching-learning/financial-literacy-requirements-linked-to-better-youth-credit-outcomes/2018/03", "Reports on credit scores after Georgia, Texas, and Idaho added requirements, with results that varied by state."),
  evidence("Financial Education and the Debt Behavior of the Young", "Federal Reserve Bank of New York", "https://www.newyorkfed.org/medialibrary/media/research/staff_reports/sr634.pdf", "A research paper with mixed results you can use on either side. Start with the abstract.")];
sources["letter-grades"] = [
  overview("What Is Standards-Based Grading, and How Does It Work?", "Education Week", "https://www.edweek.org/teaching-learning/what-is-standards-based-grading-and-how-does-it-work/2024/09", "Explains the alternative to letter grades, its benefits, and the concerns about research and college admissions."),
  evidence("What Are Grades Really For? What Research Says About 4 Common Answers", "Education Week", "https://www.edweek.org/teaching-learning/what-are-grades-really-for-what-research-says-about-4-common-answers/2025/04", "Reviews what grades can and cannot show, including how well high school GPA predicts finishing college."),
  evidence("Pros and Cons of the Letter Grading System", "The Week", "https://theweek.com/education/1022248/pros-and-cons-of-the-letter-grading-system", "Compares A-F grades with “un-grading.” Most of its examples come from colleges.")];

/* Technology */
sources["school-facial-recognition"] = [
  overview("New York Bans Facial Recognition in Schools", "TIME", "https://time.com/6318033/new-york-bans-facial-recognition-schools", "Gives one district’s security reasons along with the privacy and civil rights concerns behind the 2023 ban."),
  evidence("Does Facial Recognition Technology Make Schools Safer? What Educators Need to Know", "Education Week", "https://www.edweek.org/leadership/does-facial-recognition-technology-make-schools-safer-what-educators-need-to-know/2023/10", "Experts discuss safety, cost, privacy, and school climate. Most of them urge caution."),
  evidence("Facial Recognition Risks ‘May Outweigh the Benefits’ for Schools", "K-12 Dive", "https://www.k12dive.com/news/school-facial-recognition-risks-report/691041/", "Summarizes the New York State report, which found little real-world evidence that the technology prevents violence.")];
sources["student-data"] = [library,
  evidence("Are Most Apps Schools Use Really ‘Unsafe’ for Children? Product Safety Group Says Yes", "Education Week", "https://www.edweek.org/technology/are-most-apps-schools-use-really-unsafe-for-children-product-safety-group-says-yes/2022/12", "Reports on a study that rated 96% of school apps unsafe. App makers do not respond here, so look for their side."),
  evidence("Districts, Take Note: Privacy Is Rare in Apps Used in Schools", "Education Week", "https://www.edweek.org/technology/districts-take-note-privacy-is-rare-in-apps-used-in-schools/2023/07", "Shows how few schools check every app and why vetting is hard for districts."),
  evidence("Spying on Students: School-Issued Devices and Student Privacy", "Electronic Frontier Foundation", "https://www.eff.org/wp/school-issued-devices-and-student-privacy", "A 2017 report from a digital rights advocacy group. It also describes some benefits and the industry’s arguments.")];
sources["algorithmic-feeds"] = [
  overview("How a California Law to Protect Kids Online Turned Into a First Amendment Battle", "CalMatters", "https://calmatters.org/economy/technology/2026/12/new-california-law-to-curb-teen-social-media-addiction/", "Covers the state, child advocates, tech companies, and free speech concerns. The case is active, so check for newer reporting."),
  evidence("No More ‘Addictive Feeds’? How California Plans to Restrict Social Media for Teens in 2027", "KQED", "https://www.kqed.org/news/12112183/no-more-addictive-feeds-how-california-plans-to-restrict-social-media-for-teens-in-2027", "Explains what the law would change for users under 16, with a lawmaker’s reasons and Google’s objections.")];
sources["ai-art-copyright"] = [
  overview("Supreme Court Denies Artificial Intelligence Authorship Claim for Artwork Copyright", "National Constitution Center", "https://constitutioncenter.org/blog/supreme-court-denies-artificial-intelligence-authorship-claim-for-artwork-copyright", "Explains both sides of the 2026 Thaler case and why courts still require a human author."),
  evidence("Copyright Office Releases Part 2 of Artificial Intelligence Report", "U.S. Copyright Office", "https://www.copyright.gov/newsnet/2025/1060.html", "States the government’s position: a person must add enough creative expression, and a prompt alone is not enough."),
  evidence("Scholars’ Brief in Thaler v. Perlmutter", "U.S. Supreme Court", "https://www.supremecourt.gov/DocketPDF/25/25-449/383269/20251031153728121_25-449%20Amicus%20Brief.pdf", "Law professors argue that AI-generated works should be able to receive copyright. This is a persuasive legal brief, not a neutral report.")];
sources["right-to-repair"] = [
  overview("The ‘Right to Repair’ Has Its Moment", "Axios", "https://www.axios.com/2021/07/21/right-to-repair-moment", "A short 2021 introduction to what supporters and manufacturers say. Check for newer state laws."),
  evidence("Nixing the Fix: An FTC Report to Congress on Repair Restrictions", "Federal Trade Commission", "https://www.ftc.gov/system/files/documents/reports/nixing-fix-ftc-report-congress-repair-restrictions/nixing_the_fix_report_final_5521_630pm-508_002.pdf", "Section V gives manufacturers’ reasons, such as safety and security, and the agency’s response to them."),
  evidence("How the Federal Trade Commission Can Use Section 5 to Strengthen the Right to Repair", "Berkeley Technology Law Journal", "https://btlj.org/wp-content/uploads/2023/06/0006-37-3-Carrier.pdf", "A law professor supports repair rights and answers safety and copyright objections. Start with the introduction.")];
sources["varsity-esports"] = [
  overview("Gamers Are the New High School Athletes: The Rise of Esports", "Education Week", "https://www.edweek.org/leadership/gamers-are-the-new-high-school-athletes-the-rise-of-esports/2018/05", "Supporters describe teamwork and belonging, while critics raise violence, screen time, and toxic chat."),
  evidence("High Schools Are Changing the Playing Field with Esports", "Government Technology", "https://www.govtech.com/education/k-12/high-schools-are-changing-the-playing-field-with-esports.html", "Looks at scholarships, grades, and reaching students who do not play other sports, along with health and gender concerns.")];
sources["deepfake-labels"] = [
  overview("Labeling AI-Generated Content: Promises, Perils, and Future Directions", "MIT Media Lab", "https://www.media.mit.edu/publications/labeling-ai-generated-content-promises-perils-and-future-directions", "Explains what labels might do well and what could go wrong."),
  evidence("Labeling AI-Generated Content May Not Change Its Persuasiveness", "Stanford HAI", "https://hai.stanford.edu/policy/labeling-ai-generated-content-may-not-change-its-persuasiveness", "In a study of about 1,500 people, labels did not make AI-written policy messages less persuasive. It tested text, not video."),
  evidence("Why AI-Generated Content Labeling Mandates Fall Short", "Center for Data Innovation", "https://datainnovation.org/2024/12/why-ai-generated-content-labeling-mandates-fall-short/", "A technology policy think tank argues against required labels and suggests voluntary ones instead.")];
sources["internet-utility"] = [
  overview("The Net Neutrality Debate: Access to Broadband Networks", "Congressional Research Service", "https://www.everycrsreport.com/files/20191001_R40616_f51a02786f8a2b5e6ad851192a244d621a031ea7.html", "Explains both sides of treating broadband like a utility. It is from 2019, so pair it with the 2025 sources."),
  evidence("Sixth Circuit Tosses Net Neutrality", "Broadband Breakfast", "https://broadbandbreakfast.com/sixth-circuit-tosses-net-neutrality", "Reports on the January 2025 court ruling, with reactions from regulators, a consumer advocate, and internet providers."),
  evidence("After the Sixth Circuit, What’s Next for Broadband Oversight?", "Public Knowledge", "https://publicknowledge.org/after-the-sixth-circuit-whats-next-for-broadband-oversight/", "A consumer advocacy group argues that Congress should restore oversight of broadband.")];

/* Environment */
sources["carbon-fee"] = [
  overview("What You Need to Know About a Federal Carbon Tax in the United States", "Columbia University Center on Global Energy Policy", "https://www.energypolicy.columbia.edu/publications/what-you-need-to-know-about-a-federal-carbon-tax-in-the-united-states/", "Explains how a carbon tax works and the trade-offs in how it is designed."),
  evidence("Effects of a Carbon Tax on the Economy and the Environment", "Congressional Budget Office", "https://cbo.gov/publication/44223", "Shows how results depend on the way the money is used. It is from 2013, so look for newer numbers too.")];
sources["nuclear-power"] = [
  overview("Nuclear Energy Factsheet", "University of Michigan Center for Sustainable Systems", "https://css.umich.edu/publications/factsheets/energy/nuclear-energy-factsheet", "Gives current numbers on emissions, reliability, cost, construction delays, and waste."),
  evidence("Advantages and Challenges of Nuclear Energy", "U.S. Department of Energy", "https://www.energy.gov/index.php/ne/articles/advantages-and-challenges-nuclear-energy", "Lists benefits and problems. This office’s job is to support nuclear energy, so consider its point of view."),
  evidence("The Energy Debates: Nuclear Power", "Live Science", "https://www.livescience.com/5227-energy-debates-nuclear-power.html", "A plain-language look at waste, accidents, weapons, and cost. It is an older article, so check its facts against newer sources.")];
sources["meatless-school-day"] = [
  overview("Texas Agriculture Commissioner Criticizes ‘Meatless Monday’ School Meals", "Education Week", "https://www.edweek.org/leadership/texas-agriculture-commissioner-criticizes-meatless-monday-school-meals/2014/09", "Shows both sides of a real dispute between a state official and a school district."),
  evidence("New York City Public Schools Join ‘Meatless Mondays’ Campaign", "Fortune", "https://fortune.com/2019/03/13/new-york-city-meatless-mondays/", "Covers the health and climate reasons and a key limit: the benefit depends on what replaces the meat.")];
sources["car-free-centers"] = [
  overview("What Happens to Local Business When Cars Are Banned from the Streets?", "IESE Business School", "https://www.iese.edu/insight/articles/low-emission-zones-business-commerce/", "Weighs cleaner air in central Madrid against lower in-store spending by visitors from outside the zone."),
  evidence("Car-Free Streets Reduce Noise and Air Pollution. More Cities Should Have Them", "Carleton University", "https://carleton.ca/news/story/pedestrianized-streets-health-air-quality/", "Researchers compare air and noise on an Ottawa road with and without cars and argue for more car-free streets."),
  evidence("Air Quality in Car-Free Areas", "New York City Environment & Health Data Portal", "https://a816-dohbesp.nyc.gov/IndicatorPublic/data-stories/car-free-zones/", "Shows which pollutants dropped after Times Square went car-free and which barely changed.")];
sources["renewable-standard"] = [library,
  evidence("100% Clean Electricity by 2035 Study", "National Renewable Energy Laboratory", "https://www.nrel.gov/analysis/100-percent-clean-electricity-by-2035-study", "Finds benefits larger than costs but a huge building effort. Its “clean” goal is broader than renewable power alone."),
  evidence("Renewable Energy Mandates Reduce Carbon Dioxide Emissions—but at a Cost", "University of Chicago News", "https://news.uchicago.edu/story/renewable-energy-mandates-reduce-carbon-dioxide-emissions-cost", "Reports on a 2019 study that linked state renewable standards to higher electricity prices.")];
sources["bottled-water"] = [library,
  evidence("Disposable Plastic Water Bottle Evaluation Report", "National Park Service", "https://www.nps.gov/aboutus/foia/upload/Disposable-Plastic-Water-Bottle-Evaluation-Report_5_11_17.pdf", "Estimates how many bottles 23 parks kept out of use. The agency later said it lacked the data to confirm the findings."),
  evidence("Study: Bottled Water Bans May Increase Consumption of Sugary Drinks", "WBUR", "https://www.wbur.org/news/2015/07/16/bottled-water-ban-sugary-drinks", "Describes what happened at the University of Vermont after its ban, including more sugary drinks and more bottles.")];

/* Health */
sources["sugary-drink-tax"] = [
  overview("Does Taxing Sugary Drinks Result in Better Health Outcomes? What Some Cities Have Found", "PBS NewsHour", "https://www.pbs.org/newshour/show/does-taxing-sugary-drinks-result-in-better-health-outcomes-what-some-cities-have-found", "Presents health results from Philadelphia along with the industry’s objections."),
  evidence("Cities with Soda Taxes Saw Sales of Sugary Drinks Fall as Prices Rose, Study Finds", "NPR", "https://www.npr.org/sections/health-shots/2024/01/06/1223243244/cities-with-soda-taxes-saw-sales-of-sugary-drinks-fall-as-prices-rose-study-find", "Reports on price and sales changes in five U.S. cities, with a response from the beverage industry."),
  evidence("Soda Taxes Are a ‘No-Brainer’ for Public Health, Says the Author of a New Study on Them", "TIME", "https://time.com/5588227/soda-tax-philadelphia/", "Covers a 2019 Philadelphia study and the argument that the tax is unfair to low-income shoppers.")];
sources["school-vaccinations"] = [
  overview("A Look at Recent Changes to State Vaccine Requirements for School Children", "KFF", "https://www.kff.org/state-health-policy-data/a-look-at-recent-changes-to-state-vaccine-requirements-for-school-children/", "Explains which states are loosening or keeping requirements and what parents think. Laws are changing, so check dates."),
  evidence("State Non-Medical Exemptions from School Immunization Requirements", "National Conference of State Legislatures", "https://www.ncsl.org/health/state-non-medical-exemptions-from-school-immunization-requirements", "Shows which states allow religious or personal exemptions and which allow only medical ones."),
  evidence("With Childhood Vaccination Rates Falling, Debate on Religious Exemptions Grows", "Education Week", "https://www.edweek.org/policy-politics/with-childhood-vaccination-rates-falling-debate-on-religious-exemptions-grows/2025/09", "Gives the religious liberty case for exemptions and the warnings from public health experts."),
  evidence("Coverage with Selected Vaccines and Exemption Rates Among Children in Kindergarten, 2023–24", "Centers for Disease Control and Prevention", "https://pmc.ncbi.nlm.nih.gov/articles/PMC11486350", "Gives national and state numbers on vaccination and exemption rates.")];
sources["daily-pe"] = [library,
  evidence("Educating the Student Body: Summary", "National Academies", "https://www.nationalacademies.org/read/18314/chapter/2", "Recommends 60 active minutes a day, says PE alone is not enough, and lists barriers such as cost and testing."),
  evidence("Physical Education", "Centers for Disease Control and Prevention", "https://www.cdc.gov/physical-activity-education/data-policy/", "Explains what PE teaches and reports that more PE time does not hurt academic achievement.")];
sources["energy-drinks"] = [
  overview("U.K. May Ban Sales of Energy Drinks to Kids Under 16", "NBC News", "https://www.nbcnews.com/news/us-news/uk-may-ban-sales-energy-drinks-kids-16-many-want-us-rcna156723", "Includes pediatricians who want limits and the beverage industry’s response. England has since decided to go ahead."),
  evidence("Energy Drinks May Raise Kids’ Blood Pressure. What Would a Sales Ban Change?", "Science News", "https://sciencenews.org/article/energy-drinks-kids-sales-ban-caffeine", "Reviews health studies and explains what a sales ban would not fix."),
  evidence("Banning the Sale of High-Caffeine Energy Drinks to Children: Consultation Outcome", "GOV.UK", "https://www.gov.uk/government/consultations/banning-the-sale-of-high-caffeine-energy-drinks-to-children/outcome/banning-the-sale-of-high-caffeine-energy-drinks-to-children-consultation-outcome", "Explains England’s decision to ban sales to under-16s and answers objections from businesses.")];
sources["daylight-saving"] = [
  overview("Debatable: Permanent Daylight Saving Time", "Semafor", "https://semafor.com/article/07/16/2026/debatable-permanent-daylight-saving-time", "Sets the case for more evening light against concerns about dark mornings and sleep. Congress is still debating, so check for updates."),
  evidence("Time for a Clock Change? Congress Considers Daylight Saving Time … Again", "The Conversation", "https://theconversation.com/time-for-a-clock-change-congress-considers-daylight-saving-time-again-287752", "A July 2026 article that explains both choices. The author favors permanent standard time.")];
sources["junk-food-ads"] = [library,
  evidence("Policies to Protect Children from the Harmful Impact of Food Marketing", "World Health Organization", "https://www.who.int/publications/i/item/9789240075412", "Download the 2023 guideline to see what the organization recommends and the research behind it."),
  evidence("Competition, Advertising, and Health Claims: Legal and Practical Limits on Advertising Regulation", "Federal Trade Commission", "https://www.ftc.gov/sites/default/files/documents/public_statements/remarks/040312childads.pdf", "In this 2004 speech, an agency official argues that restricting food ads to children would be unlawful and ineffective."),
  evidence("Protecting Young People from Junk Food Advertising", "American Journal of Public Health", "https://pmc.ncbi.nlm.nih.gov/articles/PMC3483979", "Argues that the First Amendment should not block well-designed limits on ads aimed at young people.")];
sources["mental-screening"] = [
  overview("A Third of Public Schools Require Mental Health Screenings. Then What Happens?", "Education Week", "https://www.edweek.org/leadership/a-third-of-public-schools-require-mental-health-screenings-then-what-happens/2025/08", "Describes progress in some schools along with staff shortages and pushback from parents."),
  evidence("One-Third of U.S. Public Schools Screen Students for Mental Health", "RAND", "https://www.rand.org/news/press/2025/07/one-third-of-us-public-schools-screen-students-for.html", "Summarizes a national survey of principals about screening and finding care."),
  evidence("RFK Jr., McMahon Say School Mental Health Screenings Turn Students Into Patients", "Education Week", "https://www.edweek.org/leadership/rfk-jr-mcmahon-say-school-mental-health-screenings-turn-students-into-patients/2025/09", "Gives the case against screening from two Cabinet members and the response from school psychologists.")];
sources["vaping-penalties"] = [
  overview("Students Face Felony Charges, Expulsions as Texas Schools Ramp Up Fight Against Vaping", "The Texas Tribune", "https://www.texastribune.org/2019/12/17/texas-schools-vaping-surge-expulsions-felony-charges/", "School officials explain strict discipline, and legal experts argue for treatment. It is from 2019, and Texas law has changed since."),
  evidence("Discipline Is Not the Answer", "Truth Initiative", "https://truthinitiative.org/sites/default/files/media/files/2025/09/Discipline%20Is%20Not%20the%20Answer%20Report%202025.pdf", "An anti-tobacco advocacy group argues for support and quitting programs instead of suspension.")];
sources["organ-donation"] = [
  overview("The Pros and Cons of ‘Opt Out’ Organ Donation", "The Week", "https://theweek.com/uk/35635/automatic-organ-donation-the-pros-and-cons", "A short summary of the arguments on both sides, with examples from the United Kingdom."),
  evidence("Organ Donation: Opportunities for Action, Chapter 7", "National Academies", "https://www.nationalacademies.org/read/11643/chapter/9", "A 2006 expert committee explains why it thought an opt-out system was too early for the United States."),
  evidence("Crowding-Out Effects of Opt-Out Defaults", "PNAS Nexus", "https://academic.oup.com/pnasnexus/article/4/10/pgaf311/8303887", "A 2025 study found no clear rise in deceased donors and a drop in living donors. Start with the abstract.")];

/* Culture */
sources["women-sports-pay"] = [library,
  evidence("The U.S. Men’s and Women’s Soccer Teams Will Be Paid Equally Under a New Deal", "NPR", "https://www.npr.org/2022/05/18/1099697799/us-soccer-equal-pay-agreement-women", "Explains the 2022 agreement, including how World Cup prize money is shared."),
  evidence("U.S. Women’s Soccer Won 4 World Cups. Now Can They Score Equal Pay?", "PBS NewsHour", "https://www.pbs.org/newshour/nation/u-s-womens-soccer-won-4-world-cups-now-can-they-score-equal-pay", "Covers the players’ 2019 lawsuit and part of the federation’s defense.")];
sources["sports-gambling-ads"] = [
  overview("Bill Would Ban Sports Betting Ads During Games and Forbid Bets on College Athletes", "ABC News", "https://abcnews.go.com/Health/wireStory/bill-ban-sports-betting-ads-games-forbid-bets-113667269", "Gives the reasons for a 2024 bill and the gambling industry’s objections."),
  evidence("Americans Increasingly See Legal Sports Betting as a Bad Thing for Society and Sports", "Pew Research Center", "https://www.pewresearch.org/short-reads/2025/10/02/americans-increasingly-see-legal-sports-betting-as-a-bad-thing-for-society-and-sports/", "Use these survey results to show how public opinion changed between 2022 and 2025."),
  evidence("AGA Statement on Introduction of SAFE Bet Act", "American Gaming Association", "https://www.americangaming.org/aga-statment-on-proposed-safe-bet-act/", "The gambling industry’s trade group explains why it opposes federal limits.")];
sources["stadium-funding"] = [
  overview("The Economics of Subsidizing Sports Stadiums", "Federal Reserve Bank of St. Louis", "https://www.stlouisfed.org/publications/page-one-economics/2017/05/01/the-economics-of-subsidizing-sports-stadiums", "A classroom-friendly explanation of what supporters claim and why most economists disagree."),
  evidence("Do New NBA Arenas Pay Off? Oklahoma City Voters Are the Latest to Weigh This Question", "PBS NewsHour", "https://www.pbs.org/newshour/nation/voters-in-oklahoma-city-will-decide-whether-a-new-thunder-arena-is-worth-the-investment", "A 2023 example with arguments for keeping a team and against spending public money."),
  evidence("Why the Federal Government Should Stop Spending Billions on Private Sports Stadiums", "Brookings", "https://www.brookings.edu/articles/why-the-federal-government-should-stop-spending-billions-on-private-sports-stadiums/", "Argues against the tax-free bonds that help pay for stadiums.")];
sources["performance-drugs"] = [library,
  evidence("Lifetime Doping Bans Not Legal, WADA President Says", "NBC Sports", "https://nbcsports.com/olympics/news/lifetime-doping-bans-not-legal-wada-president-says", "Explains why anti-doping leaders chose four-year bans in 2014 even though many people wanted lifetime ones."),
  evidence("Radcliffe Calls for Life Bans After Doping Claims in Russia", "Irish Examiner", "https://www.irishexaminer.com/sport/othersport/arid-30653699.html", "A champion marathon runner supports life bans for athletes who cheat on purpose."),
  evidence("Tougher Rules on Drugs in Sport Won’t Help Detect More Doping", "The Conversation", "https://theconversation.com/tougher-rules-on-drugs-in-sport-wont-help-detect-more-doping-35404", "A sports researcher argues that harsher penalties miss the real problem and favors education.")];
sources["explicit-music-labels"] = [
  overview("Tipper Gore, Twisted Sister and the Fight to Put Warning Labels on Music", "NPR", "https://www.npr.org/2025/09/12/nx-s1-5460888/music-parental-advisory-sticker-tipper-gore", "Tells how parents and musicians fought over labels in 1985 and connects the story to streaming."),
  evidence("You Ask, We Answer: ‘Parental Advisory’ Labels", "NPR", "https://www.npr.org/sections/therecord/2010/10/29/130905176/you-ask-we-answer-parental-advisory---why-when-how", "Explains who decides what gets a label and why the system is voluntary.")];
sources["esports-olympics"] = [
  overview("Why Esports and the Olympics Still Have a Complicated Relationship", "South China Morning Post", "https://www.scmp.com/week-asia/health-environment/article/3137946/why-esports-and-olympics-still-have-complicated", "Includes Olympic leaders who worry about violent games and others who want popular games considered."),
  evidence("Keep E-Sports Out of the Olympic Games", "Maclean’s", "https://macleans.ca/opinion/keep-e-sports-out-of-the-olympic-games/", "A former Olympian argues that esports do not fit the purpose of the Games."),
  evidence("Sounds Like GAME OVER for Olympic Esports", "Sports Destination Management", "https://www.sportsdestinations.com/sports/esports/sounds-game-over-olympic-esports-37754", "Reports that the International Olympic Committee paused its esports plans in 2026. Check for newer decisions.")];
sources["celebrity-politics"] = [
  overview("Do Celebrity Endorsements Matter? A Look at the Role of Pop Stars in Modern Politics", "PBS NewsHour", "https://www.pbs.org/newshour/show/do-celebrity-endorsements-matter-a-look-at-the-role-of-pop-stars-in-modern-politics", "Discusses when endorsements can persuade voters and why their effect is hard to measure."),
  evidence("Celebrities Strengthening Our Culture of Democracy", "Harvard Ash Center", "https://ash.harvard.edu/wp-content/uploads/2024/08/Ash-Center-Study_Celebrities-Strengthening-Our-Culture-of-Democracy_Final.pdf", "Finds that celebrities can raise voter registration. Much of the data is self-reported, so note that limit.")];

/* Community */
sources["compulsory-voting"] = [
  overview("Democracy Reform Primer: Compulsory Voting", "University of Chicago Center for Effective Government", "https://effectivegov.uchicago.edu/primers/compulsory-voting", "Reviews research on turnout, fairness, invalid ballots, and whether voters become more engaged."),
  evidence("Compulsory Voting", "International IDEA", "https://www.idea.int/data-tools/data/voter-turnout-database/compulsory-voting", "Shows which countries require voting, how they enforce it, and the main arguments on both sides."),
  evidence("Telling Americans to Vote, or Else", "Brookings", "https://www.brookings.edu/articles/telling-americans-to-vote-or-else/", "An opinion essay that uses Australia as a model for the United States.")];
sources["rent-control"] = [
  overview("Some Studies Challenge Long-Held Views on Rent Control", "Rutgers University Bloustein School", "https://bloustein.rutgers.edu/some-studies-challenge-long-held-views-on-rent-control", "Covers research that supports rent rules along with critics who say the real problem is too little housing."),
  evidence("What Does Economic Evidence Tell Us About the Effects of Rent Control?", "Brookings", "https://www.brookings.edu/articles/what-does-economic-evidence-tell-us-about-the-effects-of-rent-control/", "Finds that rent control helps current tenants at first but can make a city less affordable over time.")];
sources["police-cameras"] = [
  overview("Body-Worn Cameras: What the Evidence Tells Us", "National Institute of Justice", "https://nij.ojp.gov/topics/articles/body-worn-cameras-what-evidence-tells-us", "Explains the expected benefits and the weaknesses in early studies."),
  evidence("Research on Body-Worn Cameras and Law Enforcement", "National Institute of Justice", "https://nij.ojp.gov/topics/articles/research-body-worn-cameras-and-law-enforcement", "Compares several studies and finds mixed results."),
  evidence("Body Cameras Help Monitor Police but Can Invade People’s Privacy", "The Conversation", "https://theconversation.com/body-cameras-help-monitor-police-but-can-invade-peoples-privacy-160846", "A researcher explains the privacy risks for people who are recorded and how careful policies can help.")];
sources["basic-income"] = [
  overview("Can Universal Basic Income Work?", "Knowledge at Wharton", "https://knowledge.wharton.upenn.edu/article/universal-basic-income", "Uses the program in Stockton, California, to compare help for families with concerns about cost and wages."),
  evidence("Basic Income Gives Money Without Strings. Here’s How People Spend It", "Scientific American", "https://www.scientificamerican.com/article/basic-income-gives-money-without-strings-heres-how-people-spend-it/", "Reports how people used the money and why studies disagree about its effect on work."),
  evidence("Results from the City That Just Gave Away Cash", "NPR", "https://www.npr.org/sections/money/2021/03/09/975009239/results-from-the-city-that-just-gave-away-cash", "Shares first-year results from Stockton. Only 125 people received payments, so note the small size.")];
sources["library-fines"] = [
  overview("Not So Fine with Library Fines? A Look at the Overdue Debate", "EBSCO", "https://about.ebsco.com/blogs/ebscopost/not-so-fine-library-fines-look-overdue-debate", "Compares the case for fines, such as timely returns, with concerns about access for low-income readers."),
  evidence("Why California Libraries Are Ditching Fines on Overdue Materials", "CalMatters", "https://calmatters.org/commentary/library-fines/", "A guest commentary that argues for reminders and automatic renewals instead of fines.")];
sources["ranked-choice"] = [
  overview("Academic Studies on Ranked-Choice Voting", "Ballotpedia", "https://ballotpedia.org/Academic_studies_on_ranked-choice_voting_(RCV)", "Collects studies and arguments on both sides and shows where the system is used."),
  evidence("What We Know About Ranked-Choice Voting", "New America", "https://www.newamerica.org/insights/what-we-know-about-ranked-choice-voting/", "A 2021 research review that finds some benefits, though many are modest."),
  evidence("Ranked Choice Voting Is a Bad Choice", "The Heritage Foundation", "https://www.heritage.org/election-integrity/report/ranked-choice-voting-bad-choice", "A conservative think tank argues against the system and prefers runoff elections.")];
sources["minimum-wage"] = [
  overview("The Federal Minimum Wage: Indexation", "Congressional Research Service", "https://www.everycrsreport.com/reports/R44667.html", "Explains how tying the wage to prices would work and the arguments for and against it."),
  evidence("The Effects on Employment and Family Income of Increasing the Federal Minimum Wage", "Congressional Budget Office", "https://cbo.gov/publication/55410", "Estimates effects on pay, poverty, and jobs for three possible increases. It is from 2019."),
  evidence("How Increasing the Federal Minimum Wage Could Affect Employment and Family Income", "Congressional Budget Office", "https://www.cbo.gov/publication/55681", "An interactive tool that lets you test different wage increases.")];
sources["homeless-camping"] = [
  overview("Many More Cities Ban Sleeping Outside Despite a Lack of Shelter Space", "Stateline", "https://stateline.org/2025/01/27/many-more-cities-ban-sleeping-outside-despite-a-lack-of-shelter-space/", "Gives supporters’ and critics’ reasons as about 150 cities passed or strengthened bans."),
  evidence("Supreme Court Allowed Cities to Ban Camping. Here’s What Happened Next in California", "The Christian Science Monitor", "https://www.csmonitor.com/USA/Society/2025/0627/supreme-court-california-homeless-encampments", "Looks at how California cities used the 2024 ruling, with residents and advocates on both sides."),
  evidence("Cicero Institute Brief in Grants Pass v. Johnson", "U.S. Supreme Court", "https://www.supremecourt.gov/DocketPDF/23/23-175/302212/20240304161555229_23-175%20Amicus%20BOM%20Cicero%20PDFA.pdf", "A policy group argues that cities need the power to ban street camps. This is a persuasive legal brief, not a neutral report.")];
sources["community-service"] = [
  overview("The Future of Service-Learning in Maryland Schools", "Scholars Strategy Network", "https://scholars.org/brief/future-service-learning-maryland-schools", "Reviews modest gains and possible harms from the first statewide service requirement."),
  evidence("Community Service Requirements Seen to Reduce Volunteering", "Education Week", "https://www.edweek.org/teaching-learning/community-service-requirements-seen-to-reduce-volunteering/2013/08", "Reports that Maryland’s rule raised volunteering in 8th grade but lowered it for older students, and includes a critic of the study.")];

window.THESIS_TRAIL_EXTRA = {
  areas: [
    { id: "work", icon: "$", label: "Work & money" },
    { id: "law", icon: "§", label: "Law & justice" },
    { id: "inland", icon: "IE", label: "Inland Empire" }
  ],
  topics, sources,
  general: {
    work: [
      evidence("Subjects and Data", "U.S. Bureau of Labor Statistics", "https://www.bls.gov/bls/topicsaz.htm", "Find statistics about jobs, wages, prices, and how people spend their work time."),
      evidence("Survey of Household Economics and Decisionmaking", "Federal Reserve", "https://www.federalreserve.gov/consumerscommunities/shed.htm", "See how U.S. adults describe their jobs, savings, credit, and ability to handle expenses.")],
    law: [
      evidence("Bureau of Justice Statistics", "U.S. Department of Justice", "https://bjs.ojp.gov/", "Find national data on crime, courts, jails, prisons, and policing."),
      evidence("National Institute of Justice", "U.S. Department of Justice", "https://nij.ojp.gov/", "Look for studies on which justice programs and policies work.")],
    inland: [
      evidence("San Bernardino County Community Indicators", "San Bernardino County", "https://indicators.sbcounty.gov/", "Find local data on the economy, housing, health, safety, transportation, and environment."),
      evidence("State of Workers in the Inland Empire 2025", "UC Riverside Inland Empire Labor and Community Center", "https://ielcc.ucr.edu/research/state-workers-inland-empire-2025", "Research on local wages, jobs, housing costs, and commuting.")]
  }
};
})();
