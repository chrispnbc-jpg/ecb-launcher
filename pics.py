# new Mini Putt cover on the website: pics.py RELEASE_DIR PICS_DIR (release made from the live one with cp -al, so never write into old files)
import sys,os,re,gzip,hashlib,json
R,H=sys.argv[1:3];A=R+'/play/assets/'
def put(p,b,gz=False):
    for q,d in((p,b),)+(((p+'.gz',gzip.compress(b,9)),) if gz else ()):
        open(q+'.t','wb').write(d);os.chmod(q+'.t',0o644);os.replace(q+'.t',q)
    if os.path.exists(p+'.br'):os.remove(p+'.br')
hs=lambda b:hashlib.sha256(b).hexdigest()[:10]
K={'square':'webp','wide':'webp','scene':'webp','share':'jpg','192':'png','512':'png','touch':'png','mask':'png'}
live=open(R+'/play/miniputt/index.html',encoding='utf-8').read()+open(R+'/play/index.html',encoding='utf-8').read()
M={}
for k,x in K.items():
    old=set(re.findall(rf'miniputt-{k}\.[0-9a-f]{{10}}\.{x}',live))
    for m in re.findall(r'miniputt(?:-apple)?\.[0-9a-f]{10}\.json',live):old|=set(re.findall(rf'miniputt-{k}\.[0-9a-f]{{10}}\.{x}',open(A+m).read()))
    assert len(old)==1,(k,old);b=open(f'{H}/miniputt-{k}.{x}','rb').read();n=f'miniputt-{k}.{hs(b)}.{x}';put(A+n,b);M[old.pop()]=n
for k in('miniputt','miniputt-apple'):
    f=set(re.findall(rf'/{k}\.([0-9a-f]{{10}})\.json',live));assert len(f)==1,(k,f)
    old=f'{k}.{f.pop()}.json';t=open(A+old,encoding='utf-8').read()
    for a,b in M.items():t=t.replace(a,b)
    json.loads(t);b=t.encode();n=f'{k}.{hs(b)}.json';put(A+n,b,os.path.exists(A+old+'.gz'));M[old]=n
ch=[];left=[]
for d,_,fs in os.walk(R):
    for f in fs:
        if not f.endswith(('.html','.js','.json','.css','.xml','.txt','.webmanifest')) or re.match(r'miniputt(-apple)?\.',f):continue
        p=os.path.join(d,f);s=open(p,encoding='utf-8',errors='surrogateescape',newline='').read();x=s
        if not any(a in s for a in M):continue
        if not f.endswith('.html'):left.append(p);continue
        for a,b in M.items():x=x.replace(a,b)
        put(p,x.encode('utf-8','surrogateescape'),os.path.exists(p+'.gz'));ch.append(os.path.relpath(p,R))
print('changed:',ch);print('old names left in:',left)
