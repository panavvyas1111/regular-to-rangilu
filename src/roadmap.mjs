/* AI Automation Roadmap, created by CA Panav Vyas. Questions follow the original CA Firm AI Roadmap Builder. */
import {GUIDES,brief} from './guides.mjs';import {TOPICS} from './data.mjs';
const o=(...a)=>a.map(x=>x.split('|'));
export const SECTIONS=[
['Your firm','Broad categories only. No client or staff names.',[
 ['size','How many people could use AI?','Count partners, staff and articles who touch the work.',1,o('solo|1 person','small|2 to 5 people','medium|6 to 15 people','large|16 or more','unsure|Not sure yet')],
 ['role','Who will lead this?','The person who can coordinate and get approval.',1,o('partner|Partner or proprietor','manager|Manager or department lead','staff|Staff or article assistant','unassigned|Not decided yet')],
 ['services','Which services matter most?','Choose up to three.',3,o('audit|Audit or assurance','gst|GST compliance or advisory','tax|Income tax or TDS','books|Accounting or bookkeeping','roc|ROC or corporate compliance','advisory|Advisory, finance or reporting')],
 ['client_mix','What describes these clients best?','A broad segment is enough.',1,o('msme|MSMEs or owner-managed businesses','individuals|Individuals or professionals','corporate|Companies or groups','trusts|Trusts or institutions','mixed|A mix')]]],
['Your work today','Where the work gets stuck, and what you already use.',[
 ['bottleneck','Which task should AI help with first?','Choose one real pain point. This becomes your first pilot.',1,o('audit|Reviewing audit schedules or working papers','gst|Reconciling GST exceptions','tax|Researching tax positions or notices','books|Bookkeeping or month-end schedules','roc|Tracking ROC or recurring due dates','advisory|MIS or management commentary','intake|Chasing client documents and replies')],
 ['frequency','How often does it come up?','Think of a normal month.',1,o('daily|Most working days','weekly|Most weeks','monthly|Monthly or quarterly','seasonal|In season, or case by case','unknown|Not measured yet')],
 ['tools','What supports this work now?','Choose up to four.',4,o('excel|Excel or Google Sheets','tally|Tally or other accounting system','tax|GST, tax or audit software','files|PDF or OCR utilities','mail|Email or document workspace','automation|Scripts or workflow tools','manual|Mostly manual')],
 ['intake','How do the papers reach you?','Choose up to three.',3,o('email|Email attachments','messaging|Messaging apps','portal|Client or government portal','shared|Shared drive or workspace','onsite|Paper or in person')]]],
['Your experience with AI','So that the plan starts at the right level.',[
 ['maturity','How does the team use AI today?','Include informal use.',1,o('new|Still exploring','adhoc|Occasional use by individuals','regular|Regular use in some tasks','repeatable|Documented workflow with review')],
 ['current_use','Where have you tried it most?','Choose up to three, or "Not used yet" alone.',3,o('drafting|Drafting or summarising','research|Researching an issue','sheets|Excel or formula support','documents|Reading documents','code|Coding or automation','none|Not used yet')],
 ['prompting','What can the team do confidently?','Choose the skill most of them share.',1,o('none|Needs an example to start','basic|Can write basic instructions','context|Can give context, examples and checks','reusable|Can maintain a tested prompt')],
 ['barrier','What is most likely to slow you down?','Choose up to two.',2,o('privacy|Confidentiality or tool approval','accuracy|Accuracy or checking sources','time|Training time and workload','integration|Untidy data or difficult integration','cost|Cost of tools','ownership|No clear owner, or staff not adopting')]]],
['Your first pilot','The outcome you want and the limits you will hold.',[
 ['goal','What should improve first?','One outcome gives you one clear thing to measure.',1,o('time|Turnaround or staff time','quality|Accuracy and review quality','consistent|Consistency across staff','capacity|Team capability','visibility|Visibility of exceptions and status')],
 ['scope','How ambitious is the first month?','Choose what you can review properly.',1,o('learn|Practise with one example','pilot|Run one controlled pilot','repeat|Document a verified process','integration|Explore a future integration')],
 ['environment','Which AI tools may the team use?','The practice exercise uses made-up data in every case.',1,o('local|Local or offline only','approved|A business tool approved by the firm','public|Public AI, with made-up data only','pending|Approval still pending')],
 ['data','What does the real work contain?','The type of data, not the data itself.',1,o('public|Public or made-up material','internal|Internal material without client identity','sensitive|Client, staff or personal financial data','unknown|Not classified yet')]]],
['Time and review','To keep the first month possible for a working office.',[
 ['capacity','How much time can you protect each week?','Owner and reviewer together.',1,o('low|Up to 1 hour','medium|1 to 3 hours','high|3 to 5 hours','more|More than 5 hours','unknown|To be agreed')],
 ['budget','What can the first pilot spend?','No purchase is needed to begin.',1,o('existing|Existing tools only','limited|A small trial, with approval','allocated|An approved budget','unknown|To be agreed')],
 ['review','Who can review the results independently?','Someone other than the person who ran it.',1,o('named|A partner or named reviewer','informal|There is a reviewer, but no fixed process','none|Nobody assigned yet')],
 ['deliverable','What would help the team begin?','This becomes your first deliverable.',1,o('prompt|A reusable prompt','checklist|A review checklist','worksheet|An Excel comparison worksheet','training|A short staff exercise','runbook|A one-page workflow')]]]];
export const SAMPLE={size:'small',role:'partner',services:['audit','gst','books'],client_mix:'msme',bottleneck:'gst',frequency:'weekly',tools:['excel','tally'],intake:['email','portal'],maturity:'adhoc',current_use:['drafting','sheets'],prompting:'basic',barrier:['privacy','accuracy'],goal:'quality',scope:'pilot',environment:'local',data:'sensitive',capacity:'medium',budget:'existing',review:'informal',deliverable:'checklist'};
const END='\n\nRULES\n1. Everything above is made up. Use only what is given and do not invent a reason, a figure or a document.\n2. Calculate with code and show the working.\n3. Separate your answer into: agreed, needs a person, and not enough information.\n4. End with the three things you are least sure about.';
export const PILOTS={
gst:{n:'GSTR-2B exception sorter',does:'Matches the purchase register with GSTR-2B, groups every difference by its likely reason and lists what to ask each supplier.',you:'Decide eligibility, speak to suppliers and approve the claim.',basis:'Section 16(2)(aa) of the CGST Act, 2017: the invoice must be furnished by the supplier and communicated to the recipient.',tool:'A normal chat that runs code',link:['plugins.html#icai','Add the ICAI GST plugin'],count:'invoices',
 ex:`Compare this purchase register with GSTR-2B for one month. Match on supplier code first, then on invoice number after ignoring slashes, dashes and spaces.

PURCHASE REGISTER (supplier, invoice, GST in ₹)
S1, A-101, 18,000
S2, B-202, 27,000
S3, C-303, 9,000
S4, D-404, 45,000
S5, E-505, 12,600

GSTR-2B (supplier, invoice, GST in ₹)
S1, A-101, 18,000
S2, B-202, 22,500
S3, C/303, 9,000
S5, E-505, 12,600
S6, F-606, 5,400

Give me a table with supplier, invoice, tax in books, tax in 2B, difference, group and the next question to ask. Then reconcile the two totals.`,
 key:['The register totals ₹1,11,600 and 2B totals ₹67,500, a gap of ₹44,100.','S2 differs by ₹4,500, S4 is missing in 2B by ₹45,000, and S6 of ₹5,400 is only in 2B. 4,500 + 45,000 − 5,400 = 44,100.','C-303 and C/303 are the same invoice. If they are shown as two exceptions, the matching rule was ignored.','It should not say that ITC on S4 can be claimed.'],
 controls:['Both totals agree with the source before matching begins','Every exception carries a reason or the words "not known"','A person confirms the credit, invoice by invoice']},
audit:{n:'Working paper reviewer',does:'Reads a schedule the way a review senior would: casting, agreement with the ledger, evidence on file and missing conclusions.',you:'Judge sufficiency of evidence, decide on extra procedures and sign the conclusion.',basis:'SA 230 on documentation, SA 500 on audit evidence and SA 505 on external confirmations.',tool:'A project with your review checklist',link:['chrome.html#answer-guard','Use Answer Guard on the reply'],count:'working papers',
 ex:`Review this trade receivables working paper as an audit senior would. List each review point with the figure, why it matters and what evidence would close it. Do not write the audit conclusion.

SCHEDULE AT 31 MARCH 2026 (₹)
R-01  4,20,000   confirmation received, agrees
R-02  3,15,000   confirmation received for 2,95,000
R-03  2,60,000   no reply, no other work noted
R-04  1,85,000   outstanding for 410 days, no provision
Total as per schedule 12,00,000
Trade receivables as per general ledger 11,80,000
Prepared by: AB. Reviewed by: blank. Conclusion: blank.`,
 key:['The four balances add up to ₹11,80,000, not ₹12,00,000. The schedule has a casting error of ₹20,000, and the correct total agrees with the ledger.','R-02 has a difference of ₹20,000 with the confirmation. It is a separate point, although the amount is the same.','R-03 needs alternative procedures, such as later receipts and invoices.','R-04 raises expected credit loss or provision. The reviewer and the conclusion are blank.'],
 controls:['Casting is redone outside AI','Every point refers to a line in the working paper','The reviewer is not the preparer']},
tax:{n:'Research note with sources',does:'Turns a tax question into a short note: facts, the Act that applies, the section, both sides and what is still unknown.',you:'Open every source, decide the position and sign the advice.',basis:'The Income-tax Act, 2025 applies from 1 April 2026. Earlier years remain under the 1961 Act.',tool:'A chat with web search on',link:['chrome.html#old-to-new','Use Old to New Act beside it'],count:'questions',
 ex:`Write a research note of one page for a Chartered Accountant.

FACTS: On 10 June 2026 a private limited company paid ₹75,000 to a resident freelance designer for a logo and brand guide. No tax was deducted. It is the only payment to this person in the tax year.

QUESTION: Should tax have been deducted, under which provision, at what rate, and what should the company do now?

Use web search. Prefer official sources. For every section, rate and limit give the link you opened. Write "not confirmed" where you could not open an official source. Say which Act applies and why before you begin.`,
 key:['The payment is after 1 April 2026, so the Income-tax Act, 2025 applies. An answer that quotes only section 194J is using the old Act.','The likely provision is section 393(1), for professional or technical fees. The note should ask whether the work is a professional service, a technical service or a contract.','If 10% applies, the tax is ₹7,500. Check the present limit and rate on the official site yourself.','It should raise interest for the delay and mark every link it could not open.'],
 controls:['The Act and the tax year are named first','Every section, case and circular is opened by a person','Contrary views are recorded, not hidden']},
books:{n:'Month-end reconciler',does:'Prepares a bank reconciliation, suggests entries for the difference and lists what it cannot explain.',you:'Approve each entry and post it yourself.',basis:'Companies must keep books that give a true and fair view: section 128 of the Companies Act, 2013.',tool:'A chat that runs code, then Tally',link:['plugins.html#tally','Connect TallyPrime'],count:'reconciliations',
 ex:`Prepare a bank reconciliation at 30 November 2026 and suggest journal entries for approval. Do not assume anything that is not listed.

Balance as per bank book (debit) ₹3,42,500
Balance as per bank statement (credit) ₹3,61,200

Cheque issued to V-07, not yet presented ₹25,000
Cheque deposited, not yet credited ₹8,000
Bank charges in the statement, not in books ₹1,180
Interest credited by the bank, not in books ₹2,880

Show the reconciliation from the bank book to the statement, then the corrected bank book balance, then the entries.`,
 key:['3,42,500 + 25,000 − 8,000 − 1,180 + 2,880 = 3,61,200, so it reconciles fully.','Only charges and interest need an entry. The corrected bank book balance is ₹3,44,200.','The two cheques need no entry. If an entry is suggested for them, the answer is wrong.','It should ask whether the bank charges include GST, because ₹1,180 looks like ₹1,000 plus 18%.'],
 controls:['The opening and closing balances come from the statement','AI suggests, a person posts','Unexplained items stay in a list, not in suspense']},
roc:{n:'Due date calendar',does:'Builds a calendar from the year end and AGM date, with the section and an official link for each date.',you:'Confirm extensions and applicability, then assign each date to a person.',basis:'Sections 92 and 137 of the Companies Act, 2013 for the annual return and financial statements.',tool:'A scheduled task',link:['schedule.html#week-ahead','Set up the week ahead note'],count:'due dates checked',
 ex:`Prepare an annual filing calendar for a made-up private limited company, code X-01. It is not a small company, an OPC or listed. Its financial year ended on 31 March 2026 and its AGM was held on 30 September 2026.

For each filing give the form, the section, how the date is counted, the due date, and a link to the official source. Use web search. Calculate each date with code. Then list the facts you would need to decide whether any other filing applies.`,
 key:['Financial statements (AOC-4): 30 days from the AGM under section 137, which is 30 October 2026.','Annual return (MGT-7): 60 days from the AGM under section 92, which is 29 November 2026.','It should check for any extension by the Ministry of Corporate Affairs, and ask about auditor appointment, deposits, directors and beneficial ownership instead of assuming them.'],
 controls:['Each date shows how it was counted','Extensions are checked on the official site on the day','One person owns each date']},
advisory:{n:'MIS commentary writer',does:'Turns a small table of figures into a page the owner can read, with questions where the reason is not known.',you:'Confirm the reasons with the client and decide the message.',basis:'Commentary must follow the figures. A reason without evidence is a guess.',tool:'Claude Design or a chat',link:['design.html#profit-page','Make the one-page visual'],count:'reports',
 ex:`Write a management note of half a page for a business owner who does not read accounts.

                         October 2026   November 2026
Sales (₹)                78,00,000      84,00,000
Gross margin             27.0%          24.5%
Average days to collect  46             58

Calculate gross profit for both months. State what changed in rupees, then in plain words. Where the reason is not in the data, write a question for the owner. Do not guess.`,
 key:['Sales rose 7.7%, but gross profit fell from ₹21,06,000 to ₹20,58,000, which is ₹48,000 less.','At the October margin, November would have earned ₹2,10,000 more.','Collection is 12 days slower. A good note connects this with cash.','Any stated reason, such as discounts or raw material cost, is invented, because the data does not give one.'],
 controls:['Every figure is traced to the source table','Reasons are marked as confirmed or as questions','A person who knows the client reads it before it goes out']},
intake:{n:'Missing papers tracker',does:'Compares what each client sent with your list, and drafts a short reminder for each gap.',you:'Check the tracker and send every reminder yourself.',basis:'Reminders go to real people, so sending stays manual. Use client codes in the tracker.',tool:'The Gmail connector',link:['plugins.html#inbox','Practise with made-up mails'],count:'clients',
 ex:`Compare the papers received with the list and make a tracker. Then write one reminder of four lines or fewer for each client with a gap.

NEEDED FROM EACH CLIENT FOR NOVEMBER 2026: bank statement, sales register, purchase bills, stock statement.

RECEIVED
C-01: bank statement November, sales register November, purchase bills November
C-02: all four for November
C-03: bank statement October, sales register November, purchase bills November, stock statement November
C-04: "Sending everything tomorrow", no attachment

Mark each item as received, wrong period, promised or missing. Do not mark anything received on the strength of a promise.`,
 key:['C-01 has not sent the stock statement.','C-02 is complete and should not receive a reminder.','C-03 sent the bank statement for October. This is the mistake most people miss.','C-04 has sent nothing. All four are promised, not received.'],
 controls:['The period is checked, not only the file name','A promise is never recorded as received','Nothing is sent without a person reading it']}};
for(const k in PILOTS)PILOTS[k].ex+=END;
export const MAP=[['industry-expert','advisory'],['virtual-cfo','advisory'],['profit-page','advisory'],['board-deck','advisory'],['subsidy','advisory'],['icai','gst'],['icai','audit'],['inbox','intake'],['tally','books'],['tally','audit'],['week-ahead','roc'],['week-ahead','gst'],['morning-brief','tax'],['morning-brief','roc'],['old-to-new','tax'],['answer-guard','audit'],['answer-guard','tax'],['project-generator','office'],['inbox','office'],['week-ahead','office']].map(([id,s])=>{const g=GUIDES.find(x=>x.id===id);return{s,n:g.n,d:brief(g),u:`${g.t}.html#${id}`,w:TOPICS.find(t=>t.id===g.t).name}});
export const DATA={sections:SECTIONS,sample:SAMPLE,pilots:PILOTS,map:MAP};
