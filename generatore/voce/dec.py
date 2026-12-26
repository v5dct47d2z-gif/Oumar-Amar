import re,json,base64,sys
r,o=sys.argv[1:]
s=open(r+'/a/package/voice.js').read(); d=json.loads(s[s.index('export default')+14:].strip().rstrip(';'))
m={'':'a','-2':'b','-3':'c'}
for f,i in d['files'].items():
    b=b''
    for p in i['parts']:
        x=re.match(r'@3sln/donki-lle-voice-multi(-\d)?@0\.1\.1/(c/\d+\.js)$',p)
        t=open(f"{r}/{m[x[1] or '']}/package/{x[2]}").read(); b+=base64.b64decode(t[t.index('"')+1:t.rindex('"')])
    assert len(b)==i['size'],f; open(f'{o}/{f}','wb').write(b); print(f,len(b))
