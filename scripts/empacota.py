# junta forma (glb), luzinhas e mapas num pacote pequeno para a pagina
import json,struct,gzip,numpy as np,sys
O='blender-out/'; D='src/corredor/'
b=open(O+'dc.glb','rb').read()
jl=struct.unpack('<I',b[12:16])[0]; J=json.loads(b[20:20+jl]); B=b[28+jl:]
names=['floor','wall','frame','unit','unit2','ceil','tray','cabA','cabB','pipe']
ct={5120:np.int8,5121:np.uint8,5123:np.uint16,5125:np.uint32,5126:np.float32}; nc={'SCALAR':1,'VEC2':2,'VEC3':3}
def acc(i):
    a=J['accessors'][i]; v=J['bufferViews'][a['bufferView']]; n=nc[a['type']]
    o=v.get('byteOffset',0)+a.get('byteOffset',0)
    return np.frombuffer(B,ct[a['componentType']],a['count']*n,o).reshape(-1,n)
P,N,U,M,I=[],[],[],[],[]; off=0
for p in J['meshes'][0]['primitives']:
    at=p['attributes']; v=acc(at['POSITION']); P.append(v); N.append(acc(at['NORMAL'])); U.append(acc(at['TEXCOORD_0']))
    M.append(np.full(len(v),names.index(J['materials'][p['material']]['name'].split('.')[0]))); I.append(acc(p['indices']).ravel().astype(np.uint32)+off); off+=len(v)
P=np.concatenate(P);N=np.concatenate(N);U=np.concatenate(U);M=np.concatenate(M);I=np.concatenate(I)
print('verts',len(P),'idx',len(I),P.min(0),P.max(0),U.min(),U.max())
pq=np.round(P*8000).astype(np.int16); nq=np.round(N*127).astype(np.int8); uq=np.round(np.clip(U,0,1)*65535).astype(np.uint16)
key=np.concatenate([pq.astype(np.int64),nq.astype(np.int64),uq.astype(np.int64),M[:,None].astype(np.int64)],1)
_,ix,inv=np.unique(key,axis=0,return_index=True,return_inverse=True)
order=np.argsort(ix); rank=np.empty_like(order); rank[order]=np.arange(len(order)); ix=ix[order]; I=rank[inv.ravel()][I].astype(np.uint32)
print('unicos',len(ix))
L=json.load(open(O+'leds.json'))
# blender (x,y,z) -> three (x,z,-y)
lp=np.array([[round(x*8000),round(z*8000),round(-y*8000)] for x,y,z,t,h in L],np.int16); lt=np.array([[t,int(h*255)] for *_,t,h in L],np.uint8)
def pad(a):
    r=a.tobytes(); return r+b'\0'*(-len(r)%4)
nm=np.concatenate([nq[ix],M[ix][:,None].astype(np.int8)],1)
raw=struct.pack('<4I',len(ix),len(I),len(L),0)+pad(pq[ix])+pad(uq[ix])+pad(nm)+pad(I)+pad(lp)+pad(lt)
open(D+'corredor.bin','wb').write(gzip.compress(raw,9)); print('bin',len(raw)//1024,'->',len(gzip.compress(raw,9))//1024,'KB')
import os; os.environ['OPENCV_IO_ENABLE_OPENEXR']='1'
import cv2
on=np.load(O+'on.npy'); em=np.load(O+'em.npy')
l=on.mean(2); e=em[...,0]
print('on',np.percentile(l,[50,90,99,99.9]),'em',np.percentile(e,[50,90,99,99.9]))
SO,SE=float(sys.argv[1]),float(sys.argv[2])
f=lambda a,s: (np.sqrt(np.clip(a/s,0,1))*255).astype(np.uint8)
a,c=f(l,SO),f(e,SE)
a=cv2.fastNlMeansDenoising(a,None,4,3,9); c=cv2.fastNlMeansDenoising(c,None,4,3,9)
out=np.dstack([np.zeros_like(a),c,a])
cv2.imwrite(D+'luz.webp',out,[cv2.IMWRITE_WEBP_QUALITY,86]); print('luz',os.path.getsize(D+'luz.webp')//1024,'KB',out.shape)
