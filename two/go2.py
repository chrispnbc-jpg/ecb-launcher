# python3 go2.py make | live DIR : new website version with changed files, made from the live one. Iris, 2026-12-31
import os,sys,gzip,shutil,subprocess,time,hashlib
R='/srv/ecb-site'; here=os.path.dirname(os.path.abspath(__file__)); K=here+'/pkg'
sha=lambda p:hashlib.sha256(open(p,'rb').read()).hexdigest()
cur=os.path.realpath(R+'/current'); man=[l.split('  ',1) for l in open(here+'/sums.txt').read().splitlines()]
if sys.argv[1]=='make':
    c=[p for p in ('pages/games-privacy.html','pages/games-privacy/index.html','pages/games-privacy') if os.path.isfile(cur+'/'+p)]; assert len(c)==1,c
    name=lambda p:c[0] if p=='PRIV' else p
    base={name(l.split('  ',1)[1]):l.split('  ',1)[0] for l in open(here+'/base-sums.txt').read().splitlines()}
    for h,p in man: assert sha(K+'/'+p)==h,p
    for p,h in base.items(): assert sha(cur+'/'+p)==h,p+' changed on the live site: run upd.py again'
    N=R+'/releases/'+time.strftime('%Y%m%d-%H%M%S',time.gmtime()); subprocess.check_call(['cp','-al',cur,N])
    try:
        st=os.stat(cur+'/play/index.html'); ds=os.stat(cur+'/play/pinball')
        def mk(d):
            if not os.path.isdir(d): mk(os.path.dirname(d)); os.mkdir(d); os.chown(d,ds.st_uid,ds.st_gid); os.chmod(d,ds.st_mode&0o777)
        def put(p,data):   # a new file, never a write into the one the live version shares
            t=p+'.new'; open(t,'wb').write(data); os.chown(t,st.st_uid,st.st_gid); os.chmod(t,0o644); os.replace(t,p)
        for h,q in man:
            p=name(q); f=N+'/'+p; mk(os.path.dirname(f)); assert p in base or not os.path.exists(f),p; b=open(K+'/'+q,'rb').read(); put(f,b)
            for e in('.gz','.br'):
                if p in base and os.path.exists(f+e): os.remove(f+e)
            if p.endswith(('.html','.js','.pck')): put(f+'.gz',gzip.compress(b,6 if len(b)>9e6 else 9))
            if os.path.exists(here+'/br/'+h): put(f+'.br',open(here+'/br/'+h,'rb').read())
    except BaseException:
        shutil.rmtree(N); raise
    open(here+'/base.txt','w').write(cur); print('MADE',N,'from',cur,len(man),'files')
else:
    N=sys.argv[2]; assert os.path.isfile(N+'/play/pool/index.html') and N>cur,'a newer version went live since: run make again'
    assert open(here+'/base.txt').read()==cur,'the live version changed since: run make again'
    open(R+'/previous-site.txt','w').write(cur+'\n'); os.symlink(N,R+'/current.new'); os.replace(R+'/current.new',R+'/current'); print('LIVE',N,'before',cur)
