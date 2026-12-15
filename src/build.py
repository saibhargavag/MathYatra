#!/usr/bin/env python3
"""Assemble index.html from the source parts and list the recorded narration clips."""
import os,glob
here=os.path.dirname(os.path.abspath(__file__))
rd=lambda f:open(os.path.join(here,f),encoding='utf-8').read()
import json
audl={}
for mf in sorted(glob.glob(os.path.join(here,'audio','*','manifest.json'))):
    m=json.load(open(mf));audl[os.path.basename(os.path.dirname(mf))]=m
js=','.join("%s:{f:[%s],c:{%s}}"%(l,','.join("'"+f+"'" for f in m['files']),','.join("'%s':[%d,%s,%s]"%(h,v[0],v[1],v[2]) for h,v in m['clips'].items())) for l,m in audl.items())
e=rd('extra.js');i=e.rindex("if(typeof document!='undefined'&&app){addEventListener('hashchange',route)")
core=rd('core.js').replace('/*AUDL*/',js)
open(os.path.join(here,'index.html'),'w',encoding='utf-8').write(rd('shell.html')+'<script>\n'+core+rd('data.js')+rd('app.js')+e[:i]+rd('lessons2.js')+rd('redesign.js')+rd('learn.js')+rd('lessons3.js')+rd('lessons4.js')+rd('lessons5.js')+rd('lessons6.js')+rd('lessons7.js')+rd('lessons8.js')+rd('prep.js')+rd('strands.js')+rd('wizard.js')+rd('finale.js')+rd('mixed.js')+rd('tests.js')+rd('tricks2.js')+e[i:]+'</script>\n</body>\n</html>\n')
print('built index.html;',', '.join('%s: %d clips in %d files'%(l,len(m['clips']),len(m['files'])) for l,m in audl.items()))
