import sys,json,re
from PIL import Image
f=sys.argv[1]; im=Image.open(f).convert('RGB'); d=json.load(open(f+'.json')); seen={}
def lum(c):
    c=[x/255 for x in c]; c=[x/12.92 if x<=.03928 else ((x+.055)/1.055)**2.4 for x in c]; return .2126*c[0]+.7152*c[1]+.0722*c[2]
for x,y,w,h,col,size,wt,s,cl in d['t']:
    m=re.findall(r'[\d.]+',col); a=float(m[3]) if len(m)>3 else 1; fg=tuple(float(v) for v in m[:3]); 
    if y+2>=im.height or x+2>=im.width: continue
    box=im.crop((x,y,min(im.width,x+w),min(im.height,y+h)))
    if a<.05 or box.width<2 or box.height<2: continue
    q=box.resize((max(1,min(24,box.width//3)),max(1,min(6,box.height//3))),Image.BOX); bad=[]
    for g in q.getdata():
        c=tuple(fg[i]*a+g[i]*(1-a) for i in range(3)); L,M=sorted((lum(c),lum(g)),reverse=True); bad.append((L+.05)/(M+.05))
    bad.sort(); r=bad[len(bad)//10]; need=3 if size>=24 or (size>=18.66 and wt>=700) else 4.5     # the worst tenth of the ground behind the letters
    if r<need-.05: seen.setdefault((cl,),[]).append((round(r,2),need,s))
for k,v in sorted(seen.items(),key=lambda z:min(z[1])): print('  ',k[0],'|',len(v),'| lowest',min(v))
