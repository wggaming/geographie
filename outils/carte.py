# Génère js/france-data.js. Données : france-geojson (departements-version-simplifiee, regions-version-simplifiee, departements-avec-outre-mer), npm @etalab/decoupage-administratif (data/*.json), Natural Earth ne_10m_rivers_lake_centerlines.geojson. Chemins D et N à adapter.
import json, math
D='/tmp/claude-0/data/'; N='/tmp/claude-0/npm/x/package/data/'
W,H=730,640
LAT0=46.6; K=math.cos(math.radians(LAT0))
LON_MIN,LON_MAX,LAT_MIN,LAT_MAX=-5.3,9.7,41.25,51.2
# échelle : France métropolitaine à droite, insets à gauche (mer)
sx=(W-140)/((LON_MAX-LON_MIN)*K); sy=(H-20)/(LAT_MAX-LAT_MIN); S=min(sx,sy)
ox=W-10-(LON_MAX-LON_MIN)*K*S; oy=10
def P(lon,lat): return (ox+(lon-LON_MIN)*K*S, oy+(LAT_MAX-lat)*S)
def dp(pts,tol):
    if len(pts)<3: return pts
    keep=[0,len(pts)-1]; st=[(0,len(pts)-1)]
    while st:
        a,b=st.pop(); (x1,y1),(x2,y2)=pts[a],pts[b]; dx,dy=x2-x1,y2-y1; L=math.hypot(dx,dy) or 1e-9
        m,mi=0,-1
        for i in range(a+1,b):
            x,y=pts[i]; d=abs(dy*x-dx*y+x2*y1-y2*x1)/L
            if d>m: m,mi=d,i
        if m>tol: keep.append(mi); st+= [(a,mi),(mi,b)]
    return [pts[i] for i in sorted(set(keep))]
def rings(g):
    if g['type']=='Polygon': return [g['coordinates'][0]]
    return [p[0] for p in g['coordinates']]
def path(rs,proj,tol=0.35,minarea=0.6):
    out=[]
    for r in rs:
        raw=[proj(*c[:2]) for c in r]
        k=max(range(len(raw)),key=lambda i:(raw[i][0]-raw[0][0])**2+(raw[i][1]-raw[0][1])**2)
        pts=dp(raw[:k+1],tol)[:-1]+dp(raw[k:],tol)[:-1]
        if len(pts)<3: continue
        a=abs(sum(pts[i][0]*pts[i-1][1]-pts[i-1][0]*pts[i][1] for i in range(len(pts))))/2
        if a<minarea: continue
        out.append('M'+'L'.join('%.1f %.1f'%p for p in pts)+'Z')
    return ''.join(out)
def centroid(rs,proj):
    best=None
    for r in rs:
        pts=[proj(*c[:2]) for c in r]; A=cx=cy=0
        for i in range(len(pts)):
            x0,y0=pts[i-1]; x1,y1=pts[i]; f=x0*y1-x1*y0; A+=f; cx+=(x0+x1)*f; cy+=(y0+y1)*f
        if A==0: continue
        if not best or abs(A)>abs(best[0]): best=(A,cx/(3*A),cy/(3*A))
    return round(best[1],1),round(best[2],1)
deps_meta={d['code']:d for d in json.load(open(N+'departements.json'))}
regs_meta={r['code']:r for r in json.load(open(N+'regions.json'))}
com={c['code']:c['nom'] for c in json.load(open(N+'communes.json')) if c.get('type')=='commune-actuelle'}
out={'W':W,'H':H,'deps':[],'regs':[],'rivers':[],'massifs':[],'caps':[],'insets':[]}
for f in json.load(open(D+'departements-version-simplifiee.geojson'))['features']:
    c=f['properties']['code']; m=deps_meta[c]; rs=rings(f['geometry'])
    lx,ly=centroid(rs,P)
    out['deps'].append({'c':c,'n':m['nom'],'pref':com[m['chefLieu']],'r':m['region'],'d':path(rs,P),'lx':lx,'ly':ly})
for f in json.load(open(D+'regions-version-simplifiee.geojson'))['features']:
    c=f['properties']['code']; rs=rings(f['geometry']); lx,ly=centroid(rs,P)
    out['regs'].append({'c':c,'n':regs_meta[c]['nom'],'cap':com[regs_meta[c]['chefLieu']],'d':path(rs,P),'lx':lx,'ly':ly})
# DROM : un encadré chacun, colonne de gauche (mer)
drom=['971','972','973','974','976']; regdrom={'971':'01','972':'02','973':'03','974':'04','976':'06'}
bw,bh,bx=104,92,8; by0=H-8-5*(bh+8)+8
capll={'Paris':(2.352,48.857),'Lyon':(4.835,45.764),'Dijon':(5.041,47.322),'Rennes':(-1.678,48.117),'Orléans':(1.909,47.903),'Strasbourg':(7.752,48.573),'Lille':(3.057,50.629),'Rouen':(1.099,49.443),'Bordeaux':(-0.579,44.838),'Toulouse':(1.444,43.605),'Marseille':(5.370,43.296),'Nantes':(-1.554,47.218),'Ajaccio':(8.738,41.919),'Basse-Terre':(-61.726,15.998),'Fort-de-France':(-61.073,14.616),'Cayenne':(-52.330,4.937),'Saint-Denis':(55.448,-20.882),'Mamoudzou':(45.227,-12.780)}
for f in json.load(open(D+'departements-avec-outre-mer.geojson'))['features']:
    c=f['properties']['code']
    if c not in drom: continue
    i=drom.index(c); rs=rings(f['geometry'])
    xs=[p[0] for r in rs for p in r]; ys=[p[1] for r in rs for p in r]
    k=math.cos(math.radians(sum(ys)/len(ys)))
    w=(max(xs)-min(xs))*k; h=max(ys)-min(ys); s=min((bw-16)/w,(bh-22)/h)
    x0=bx+(bw-w*s)/2; y0=by0+i*(bh+8)+16+(bh-22-h*s)/2
    pr=(lambda x0,y0,s,k,mx,My:(lambda lon,lat:(x0+(lon-mx)*k*s,y0+(My-lat)*s)))(x0,y0,s,k,min(xs),max(ys))
    m=deps_meta[c]; lx,ly=centroid(rs,pr); d=path(rs,pr,0.3,0.3)
    out['insets'].append({'c':c,'n':m['nom'],'x':bx,'y':by0+i*(bh+8),'w':bw,'h':bh})
    out['deps'].append({'c':c,'n':m['nom'],'pref':com[m['chefLieu']],'r':m['region'],'d':d,'lx':lx,'ly':ly,'drom':1})
    rc=regdrom[c]; cap=regs_meta[rc]['chefLieu']
    out['regs'].append({'c':rc,'n':regs_meta[rc]['nom'],'cap':com[cap],'d':d,'lx':lx,'ly':ly,'drom':1})
    cx,cy=pr(*capll[com[cap]]); out['caps'].append({'n':com[cap],'r':rc,'x':round(cx,1),'y':round(cy,1)})
for r in out['regs']:
    if r.get('drom'): continue
    x,y=P(*capll[r['cap']]); out['caps'].append({'n':r['cap'],'r':r['c'],'x':round(x,1),'y':round(y,1)})
# Île-de-France agrandie (en haut à gauche, sur la Manche)
src=json.load(open(D+'departements-version-simplifiee.geojson'))['features']
lon0,lon1,lat0,lat1=2.10,2.64,48.70,49.02
iw,ih=150,118; ix,iy=8,8; s2=min((iw-10)/((lon1-lon0)*K),(ih-18)/(lat1-lat0))
PI=lambda lon,lat:(ix+5+(lon-lon0)*K*s2, iy+14+(lat1-lat)*s2)
out['idf']={'x':ix,'y':iy,'w':iw,'h':ih,'deps':[]}
for f in src:
    c=f['properties']['code']
    if c in ('75','92','93','94'):
        rs=rings(f['geometry']); lx,ly=centroid(rs,PI); out['idf']['deps'].append({'c':c,'d':path(rs,PI,0.3,0.2),'lx':lx,'ly':ly})
# fleuves (Natural Earth, domaine public)
def clip(lines,ok):
    res=[];cur=[]
    for ln in lines:
        for lon,lat in ln:
            if ok(lon,lat): cur.append(P(lon,lat))
            elif cur: res.append(cur); cur=[]
        if cur: res.append(cur); cur=[]
    return res
fr=lambda lon,lat: LON_MIN<lon<LON_MAX and 42.3<lat<51.2
rules={'Seine':fr,'Loire':fr,'Garonne':lambda lon,lat: fr(lon,lat) and lat>42.85,'Rhône':lambda lon,lat: fr(lon,lat) and lon<6.13,'Rhin':lambda lon,lat: 47.55<lat<48.98 and lon>7.45 and lon<8.3 and (lon<7.62 or lat>47.65)}
src=json.load(open(D+'rivers10.geojson'))['features']
for nom,ok in rules.items():
    lines=[]
    for f in src:
        n=f['properties'].get('name') or ''
        if n==nom or (nom=='Rhin' and n=='Rhine'):
            g=f['geometry']; lines+= g['coordinates'] if g['type']=='MultiLineString' else [g['coordinates']]
    segs=[dp(s,0.3) for s in clip(lines,ok) if len(s)>1]
    d=''.join('M'+'L'.join('%.1f %.1f'%p for p in s) for s in segs)
    allp=[p for s in segs for p in s]; mid=allp[len(allp)//2]
    out['rivers'].append({'n':nom,'d':d,'lx':round(mid[0],1),'ly':round(mid[1],1)})
for n,lon,lat in [('les Alpes',6.6,45.1),('les Pyrénées',0.4,42.95),('le Massif central',2.9,45.3),('le Jura',5.85,46.65),('les Vosges',6.95,48.1),('les montagnes de Corse',9.05,42.2)]:
    x,y=P(lon,lat); out['massifs'].append({'n':n,'x':round(x,1),'y':round(y,1)})
s='/* Données de la carte de France complète (générées) : contours IGN Admin Express via france-geojson (licence ouverte Etalab), noms et chefs-lieux : découpage administratif Etalab (licence ouverte), fleuves : Natural Earth (domaine public). */\nconst FR='+json.dumps(out,ensure_ascii=False,separators=(',',':'))+';\n'
open('js/france-data.js','w').write(s)
print(len(s), len(out['deps']), len(out['regs']), len(out['caps']), [ (r['n'],len(r['d'])) for r in out['rivers']])
