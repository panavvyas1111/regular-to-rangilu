# Builds the Excel tracker and the zips. (c) 2026 CA Panav Vyas
import zipfile,os,sys
from openpyxl import Workbook
from openpyxl.styles import Font,PatternFill,Alignment,Border,Side
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.formatting.rule import FormulaRule
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..');F=lambda *a:os.path.join(R,*a)
P=PatternFill('solid',fgColor='2A1B86');C=PatternFill('solid',fgColor='FBF4E2');W=Font(name='Calibri',bold=True,color='FFFFFF',size=11);thin=Side(style='thin',color='D8CBE6');B=Border(thin,thin,thin,thin)
BY='Created by CA Panav Vyas, ca.panavvyas@bhvyas.com'
wb=Workbook();wb.properties.creator='CA Panav Vyas';wb.properties.lastModifiedBy='CA Panav Vyas';wb.properties.title='AI Pilot Tracker';wb.properties.description='AI Automation Roadmap. © 2026 CA Panav Vyas'
def sheet(ws,title,sub,heads,widths,n=60):
    ws.sheet_view.showGridLines=False
    ws['A1']=title;ws['A1'].font=Font(name='Georgia',bold=True,size=18,color='2A1B86');ws['A2']=sub;ws['A2'].font=Font(italic=True,color='5B4B78');ws['A3']=BY;ws['A3'].font=Font(bold=True,color='8A6412')
    for i,(h,w) in enumerate(zip(heads,widths),1):
        c=ws.cell(5,i,h);c.fill=P;c.font=W;c.alignment=Alignment(wrap_text=True,vertical='center');c.border=B
        ws.column_dimensions[c.column_letter].width=w
        for r in range(6,6+n):
            d=ws.cell(r,i);d.border=B;d.alignment=Alignment(wrap_text=True,vertical='top')
            if r%2:d.fill=C
    ws.row_dimensions[5].height=48;ws.freeze_panes='A6';ws.page_setup.orientation='landscape';ws.page_setup.paperSize=9;ws.page_setup.fitToWidth=1;ws.page_setup.fitToHeight=0;ws.sheet_properties.pageSetUpPr.fitToPage=True;ws.print_title_rows='5:5'
    ws.oddFooter.left.text='AI Automation Roadmap';ws.oddFooter.center.text='© 2026 CA Panav Vyas';ws.oddFooter.right.text='Page &P of &N'
def dv(ws,rng,items):
    d=DataValidation(type='list',formula1='"'+','.join(items)+'"',allow_blank=True);d.error='Choose from the list';ws.add_data_validation(d);d.add(rng)
w=wb.active;w.title='Pilot log'
sheet(w,'Pilot log','One row for every item tried. Use client codes such as C-01, never names. The first three rows are examples: clear them before you begin.',['Date','Job','Item or client code','Data used','Run by','Minutes by hand','Minutes with AI, including checking','Minutes saved','Mistakes in AI output','Found by reviewer','What went wrong','Reviewed by','Result'],[13,26,16,15,12,11,14,11,12,12,38,14,15])
dv(w,'D6:D65',['Made up','Masked']);dv(w,'M6:M65',['Used','Used after change','Rejected'])
for r in range(6,66):
    w.cell(r,1).number_format='dd-mmm-yyyy';w.cell(r,8,f'=IF(OR(F{r}="",G{r}=""),"",F{r}-G{r})')
w.conditional_formatting.add('L6:L65',FormulaRule(formula=['AND($B6<>"",OR($L6="",$L6=$E6))'],fill=PatternFill('solid',bgColor='F6C5CF')))
import datetime as dt
for r,row in enumerate([[dt.date(2027,1,4),'GSTR-2B exceptions','Exercise 1','Made up','Asha',40,22,None,2,2,'C-303 and C/303 shown as two invoices','Ravi','Used after change'],[dt.date(2027,1,5),'GSTR-2B exceptions','Exercise 2','Made up','Asha',40,15,None,0,0,'','Ravi','Used'],[dt.date(2027,1,11),'GSTR-2B exceptions','C-01','Masked','Asha',55,30,None,1,1,'October invoice treated as November','Ravi','Used after change']],6):
    for i,v in enumerate(row,1):
        if v is not None:w.cell(r,i,v)
s=wb.create_sheet('Summary')
sheet(s,'Summary by job','Type a job name exactly as in the Pilot log. The rest fills itself.',['Job','Items tried','Average minutes by hand','Average minutes with AI','Average saving','Items a month','Hours saved a month','Mistakes per 10 items','Rejected','Ready to continue?'],[30,11,14,14,12,12,14,14,11,24],20)
for r in range(6,26):
    s[f'B{r}']=f'=IF(A{r}="","",COUNTIF(\'Pilot log\'!$B$6:$B$65,A{r}))'
    ok=f'OR(A{r}="",COUNTIFS(\'Pilot log\'!$B$6:$B$65,A{r},\'Pilot log\'!$H$6:$H$65,"<>",\'Pilot log\'!$F$6:$F$65,">0")=0)'
    for c,col in (('C','F'),('D','G')):s[f'{c}{r}']=f'=IF({ok},"",AVERAGEIFS(\'Pilot log\'!${col}$6:${col}$65,\'Pilot log\'!$B$6:$B$65,A{r}))';s[f'{c}{r}'].number_format='0.0'
    s[f'E{r}']=f'=IF(C{r}="","",C{r}-D{r})';s[f'E{r}'].number_format='0.0'
    s[f'G{r}']=f'=IF(OR(E{r}="",F{r}=""),"",E{r}*F{r}/60)';s[f'G{r}'].number_format='0.0'
    s[f'H{r}']=f'=IF(OR(A{r}="",B{r}=0),"",SUMIFS(\'Pilot log\'!$I$6:$I$65,\'Pilot log\'!$B$6:$B$65,A{r})/B{r}*10)';s[f'H{r}'].number_format='0.0'
    s[f'I{r}']=f'=IF(A{r}="","",COUNTIFS(\'Pilot log\'!$B$6:$B$65,A{r},\'Pilot log\'!$M$6:$M$65,"Rejected"))'
    s[f'J{r}']=f'=IF(OR(A{r}="",B{r}=0),"",IF(B{r}<5,"Try at least 5 items",IF(I{r}>0,"No, look at the rejected items",IF(E{r}="","Enter the minutes",IF(E{r}<=0,"No time saved","Yes, ask the reviewer")))))'
s['A6']='GSTR-2B exceptions';s['F6']=20
d=wb.create_sheet('Decisions')
sheet(d,'Decision record','One row for every decision to continue, change or stop.',['Date','Job','Decision','Reason','Tool approved','Owner','Reviewer','Approved by','Next review'],[13,28,16,44,20,14,14,16,13],30)
dv(d,'C6:C35',['Continue','Change and repeat','Stop'])
for r in range(6,36):d.cell(r,1).number_format=d.cell(r,9).number_format='dd-mmm-yyyy'
if not os.path.exists(F('files/ai-pilot-tracker.xlsx')) or 'xlsx' in sys.argv:wb.save(F('files/ai-pilot-tracker.xlsx'))
readme='''AUTOMATION USING CLAUDE: REGULAR TO RANGILU
Made by CA Panav Vyas
ca.panavvyas@bhvyas.com   +91 80003 82166
https://panavvyas1111.github.io/regular-to-rangilu/

START WITH     ai-automation-roadmap.html   Open in Chrome. Twenty questions, then a plan for your firm.
EXTENSIONS     Unzip old-to-new-act-extension.zip and answer-guard-extension.zip, then add them to Chrome.
PROJECT KITS   industry-expert.zip and project-generator.zip. Each has its own START-HERE.
PRACTICE       draft-reply.html, year-end-tax-article.html and practice-notice-points.txt. All made up.
PROMPTS        In the folder All prompts.

The step-by-step user manuals are on the website.

(c) 2026 CA Panav Vyas. Intellectual property of CA Panav Vyas. Free to use in your own office.
Do not sell, republish or remove the name.
'''
with zipfile.ZipFile(F('files/session-files.zip'),'w',zipfile.ZIP_DEFLATED) as z:
    z.writestr('Regular to Rangilu by CA Panav Vyas/READ ME FIRST.txt','\ufeff'+readme.replace('\n','\r\n'))
    for f in sorted(os.listdir(F('files'))):
        if f!='session-files.zip':z.write(F('files',f),'Regular to Rangilu by CA Panav Vyas/'+f)
    for f in sorted(os.listdir(F('prompts'))):z.write(F('prompts',f),'Regular to Rangilu by CA Panav Vyas/All prompts/'+f)
