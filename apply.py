import sys,struct,zlib,hashlib,os
d=open(sys.argv[1],'rb').read();src,dst=sys.argv[2:4];p=0
while p<len(d):
    l,z=struct.unpack_from('<HQ',d,p);p+=10
    nm=d[p:p+l].decode();p+=l;h0=d[p:p+16];h1=d[p+16:p+32];p+=32
    b=zlib.decompress(d[p:p+z]);p+=z
    o=open(os.path.join(src,nm),'rb').read()
    if hashlib.md5(o).digest()!=h0:sys.exit('OLD FILE DIFFERS '+nm)
    r=[];q=0
    while q<len(b):
        k,a,n=struct.unpack_from('<BQQ',b,q);q+=17
        if k:r.append(b[q:q+n]);q+=n
        else:r.append(o[a:a+n])
    r=b''.join(r)
    if hashlib.md5(r).digest()!=h1:sys.exit('BAD RESULT '+nm)
    open(os.path.join(dst,nm),'wb').write(r);print('ok',nm)
