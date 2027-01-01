# python3 go.py make | live DIR  : new website version with the Mini Putt graphics upgrade, made from the live one
import os,sys,re,gzip,shutil,subprocess,time,hashlib
R='/srv/ecb-site'; H='ade8b98e26'; OLD='06403d9200'; here=os.path.dirname(os.path.abspath(__file__))
cur=os.path.realpath(R+'/current')
if sys.argv[1]=='make':
    b=open(here+'/dist/miniputt-'+H+'/main.pck','rb').read(); assert hashlib.sha256(b).hexdigest()[:10]==H
    N=R+'/releases/'+time.strftime('%Y%m%d-%H%M%S',time.gmtime()); subprocess.check_call(['cp','-al',cur,N])
    try:
        st=os.stat(cur+'/play/index.html')
        d=N+'/play/assets/miniputt-'+H; o=N+'/play/assets/miniputt-'+OLD; os.makedirs(d); ost=os.stat(o)
        os.chown(d,ost.st_uid,ost.st_gid); os.chmod(d,ost.st_mode&0o777); print('old folder holds',os.listdir(o))
        for f in ('main.pck','main.pck.br','main.pck.gz'):
            shutil.copyfile(here+'/dist/miniputt-'+H+'/'+f,d+'/'+f); os.chown(d+'/'+f,st.st_uid,st.st_gid); os.chmod(d+'/'+f,0o644)
        os.makedirs(d+'/x'); os.chown(d+'/x',ost.st_uid,ost.st_gid); os.chmod(d+'/x',ost.st_mode&0o777)
        for f in os.listdir(o+'/x'): os.link(o+'/x/'+f,d+'/x/'+f)   # the side packs are the same files
        def put(p,data):   # a new file, never a write into the one the live version shares
            t=p+'.new'; open(t,'wb').write(data); os.chown(t,st.st_uid,st.st_gid); os.chmod(t,0o644); os.replace(t,p)
        for p in ('play/index.html','play/miniputt/index.html'):
            f=N+'/'+p; s=open(f,encoding='utf-8').read(); assert 'miniputt-'+OLD in s and s.count('"bytes":6898732')==1,p
            s=s.replace('miniputt-'+OLD,'miniputt-'+H).replace('"bytes":6898732','"bytes":%d'%len(b)); assert OLD not in s
            put(f,s.encode()); print(p,'gz',os.path.exists(f+'.gz'),'br',os.path.exists(f+'.br'))
            if os.path.exists(f+'.gz'): put(f+'.gz',gzip.compress(s.encode(),9))
            if os.path.exists(f+'.br'): os.remove(f+'.br')
        r=subprocess.run(['grep','-rlF','--include=*.html','--include=*.js','--include=*.json',OLD,N],capture_output=True,text=True).stdout; print('still naming the old one:',r or 'none')
    except BaseException:
        shutil.rmtree(N); raise
    open(here+'/base.txt','w').write(cur); print('MADE',N,'from',cur)
else:
    N=sys.argv[2]; assert os.path.isfile(N+'/play/assets/miniputt-'+H+'/main.pck')
    assert N>cur,'a newer version went live since: run make again'
    assert open(here+'/base.txt').read()==cur,'the live version changed since: run make again'
    open(R+'/previous-site.txt','w').write(cur+'\n'); os.symlink(N,R+'/current.new'); os.replace(R+'/current.new',R+'/current'); print('LIVE',N,'before',cur)
