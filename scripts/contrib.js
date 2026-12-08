/* Genera assets/contributions.svg: linea de tiempo animada de contribuciones publicas (datos reales de GitHub).
   Se ejecuta a diario con GitHub Actions (.github/workflows/contributions.yml). */
var MES=['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function build(D){
  var W=900,X0=84,PX=13,CW=11,CH=18,Y0=122,RP=28,yrs=D.years,n=yrs.length,ty=+D.today.slice(0,4);
  function wk(date){var d=new Date(date+'T00:00:00Z'),j=new Date(Date.UTC(d.getUTCFullYear(),0,1));return Math.min(52,Math.floor((d-j)/864e5/7))}
  var curW=wk(D.today),sums=[],flat=[],total=0;
  yrs.forEach(function(y){
    var s=[],i;for(i=0;i<53;i++)s.push(0);
    var t=0;y.days.forEach(function(d){if(d.date<=D.today){s[wk(d.date)]+=d.count;t+=d.count}});
    y.sums=s;y.total=t;total+=t;flat=flat.concat(y.days.filter(function(d){return d.date<=D.today}));
    s.forEach(function(v){if(v>0)sums.push(v)});
  });
  sums.sort(function(a,b){return a-b});
  function q(p){return sums.length?sums[Math.min(sums.length-1,Math.floor(p*sums.length))]:0}
  var q1=q(.25),q2=q(.5),q3=q(.75);
  function lv(v){return v<=0?0:v<=q1?1:v<=q2?2:v<=q3?3:4}
  flat.sort(function(a,b){return a.date<b.date?-1:1});
  var act=0,run=0,best=0;flat.forEach(function(d){if(d.count>0){act++;run++;if(run>best)best=run}else run=0});
  var by=yrs[0],maxT=1;yrs.forEach(function(y){if(y.total>by.total)by=y;if(y.total>maxT)maxT=y.total});
  var H=Y0+n*RP+16+72+46;
  var alt='Contribuciones publicas en GitHub: '+total+' desde '+yrs[0].year+'. Mejor anio '+by.year+' con '+by.total+'.';
  var s='<svg xmlns="http://www.w3.org/2000/svg" width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+esc(alt)+'">';
  s+='<defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0B1020"/><stop offset=".6" stop-color="#151A45"/><stop offset="1" stop-color="#2A1760"/></linearGradient>';
  s+='<linearGradient id="tg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#22D3EE"/><stop offset=".55" stop-color="#A78BFA"/><stop offset="1" stop-color="#F472B6"/></linearGradient>';
  s+='<linearGradient id="sw" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".14"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>';
  s+='<radialGradient id="b1"><stop offset="0" stop-color="#22D3EE" stop-opacity=".28"/><stop offset="1" stop-color="#22D3EE" stop-opacity="0"/></radialGradient>';
  s+='<radialGradient id="b2"><stop offset="0" stop-color="#F472B6" stop-opacity=".24"/><stop offset="1" stop-color="#F472B6" stop-opacity="0"/></radialGradient>';
  s+='<clipPath id="cp"><rect x="'+(X0-4)+'" y="'+(Y0-6)+'" width="'+(53*PX+6)+'" height="'+(n*RP+2)+'" rx="8"/></clipPath><clipPath id="rc"><rect width="'+W+'" height="'+H+'" rx="24"/></clipPath></defs>';
  s+='<style>text{font-family:Poppins,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif}.m{font-family:"DejaVu Sans Mono","JetBrains Mono",Consolas,monospace}';
  s+='.c{opacity:0;transform-box:fill-box;transform-origin:center;animation:in .55s cubic-bezier(.2,.9,.3,1.25) forwards}.g{animation:in .55s cubic-bezier(.2,.9,.3,1.25) forwards,gl 3.6s ease-in-out infinite}';
  s+='@keyframes in{from{opacity:0;transform:scale(.2)}to{opacity:1;transform:scale(1)}}@keyframes gl{0%,100%{opacity:1}50%{opacity:.6}}';
  s+='.l0{fill:#1B2150}.l1{fill:#1E6F8F}.l2{fill:#22D3EE}.l3{fill:#A78BFA}.l4{fill:#F472B6}';
  s+='.t{opacity:0;animation:up .7s ease-out forwards}@keyframes up{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}</style>';
  s+='<g clip-path="url(#rc)"><rect width="'+W+'" height="'+H+'" fill="url(#bg)"/>';
  s+='<circle cx="140" cy="30" r="180" fill="url(#b1)"><animate attributeName="cx" values="140;280;140" dur="14s" repeatCount="indefinite"/></circle>';
  s+='<circle cx="800" cy="'+(H-20)+'" r="200" fill="url(#b2)"><animate attributeName="cx" values="800;660;800" dur="16s" repeatCount="indefinite"/></circle></g>';
  s+='<rect x=".5" y=".5" width="'+(W-1)+'" height="'+(H-1)+'" rx="24" fill="none" stroke="#fff" stroke-opacity=".1"/>';
  s+='<circle cx="34" cy="38" r="4" fill="#34D399"><animate attributeName="opacity" values="1;.2;1" dur="2s" repeatCount="indefinite"/></circle>';
  s+='<text class="m" x="46" y="42" font-size="11" letter-spacing="2" fill="#22D3EE">CONTRIBUCIONES · DESDE '+yrs[0].year+'</text>';
  s+='<text x="28" y="82" font-size="27" font-weight="700" fill="#FFFFFF"><tspan fill="#22D3EE">'+total+'</tspan> contribuciones públicas</text>';
  s+='<text x="28" y="103" font-size="12" fill="#AEB8D6">Cada celda es una semana · más brillo = más actividad</text>';
  s+='<text x="662" y="42" font-size="10" fill="#AEB8D6">Menos</text>';
  for(var k=0;k<5;k++)s+='<rect class="l'+k+'" x="'+(700+k*15)+'" y="32" width="11" height="11" rx="3"/>';
  s+='<text x="779" y="42" font-size="10" fill="#AEB8D6">Más</text>';
  yrs.forEach(function(y,ri){
    var ry=Y0+ri*RP;
    s+='<text class="m" x="28" y="'+(ry+13)+'" font-size="12" fill="#AEB8D6">'+y.year+'</text>';
    for(var w=0;w<53;w++){
      var x=X0+w*PX;
      if(y.year===ty&&w>curW){s+='<rect class="l0" x="'+x+'" y="'+ry+'" width="'+CW+'" height="'+CH+'" rx="3" opacity=".22"/>';continue}
      var l=lv(y.sums[w]),d1=(.2+w*.025+ri*.09).toFixed(2),d2=(1.8+w*.05+ri*.2).toFixed(2);
      s+='<rect class="c l'+l+(l?' g':'')+'" x="'+x+'" y="'+ry+'" width="'+CW+'" height="'+CH+'" rx="3" style="animation-delay:'+d1+'s'+(l?','+d2+'s':'')+'"/>';
    }
    if(y.year===ty){s+='<rect x="'+(X0+curW*PX-1.5)+'" y="'+(ry-1.5)+'" width="'+(CW+3)+'" height="'+(CH+3)+'" rx="4.5" fill="none" stroke="#FFFFFF" stroke-width="1.5" opacity="0"><animate attributeName="opacity" values="1;.15;1" dur="1.6s" begin="2s" repeatCount="indefinite"/></rect>'}
    var bw=Math.round(42*y.total/maxT);
    s+='<g class="t" style="animation-delay:'+(1+ri*.12).toFixed(2)+'s"><text x="792" y="'+(ry+13)+'" font-size="13" font-weight="700" fill="#FFFFFF">'+y.total+'</text><rect x="830" y="'+(ry+6)+'" width="42" height="6" rx="3" fill="#FFFFFF" fill-opacity=".08"/>';
    s+='<rect x="830" y="'+(ry+6)+'" width="0" height="6" rx="3" fill="url(#tg)"><animate attributeName="width" from="0" to="'+bw+'" dur=".9s" begin="'+(1.1+ri*.12).toFixed(2)+'s" fill="freeze"/></rect></g>';
  });
  s+='<g clip-path="url(#cp)"><rect x="'+(X0-90)+'" y="'+(Y0-6)+'" width="90" height="'+(n*RP+2)+'" fill="url(#sw)"><animate attributeName="x" values="'+(X0-90)+';'+(X0+53*PX)+'" dur="5.5s" begin="2.2s" repeatCount="indefinite"/></rect></g>';
  var tiles=[['REPOSITORIOS PÚBLICOS',D.repos,''],['MEJOR AÑO',by.year,by.total+' contrib.'],['RACHA MÁS LARGA',best,best===1?'día':'días'],['DÍAS ACTIVOS',act,act===1?'día':'días']];
  var tw=199,tg=16,tx0=28,tyy=Y0+n*RP+16;
  tiles.forEach(function(t,i){
    var x=tx0+i*(tw+tg);
    s+='<g class="t" style="animation-delay:'+(1.5+i*.15).toFixed(2)+'s"><rect x="'+x+'" y="'+tyy+'" width="'+tw+'" height="72" rx="16" fill="#FFFFFF" fill-opacity=".045" stroke="#FFFFFF" stroke-opacity=".1"/>';
    s+='<text class="m" x="'+(x+18)+'" y="'+(tyy+27)+'" font-size="10" letter-spacing="1.4" fill="#AEB8D6">'+t[0]+'</text>';
    s+='<text x="'+(x+18)+'" y="'+(tyy+58)+'" font-size="28" font-weight="700" fill="url(#tg)">'+t[1]+(t[2]?'<tspan font-size="12" font-weight="500" fill="#AEB8D6" dx="7">'+esc(t[2])+'</tspan>':'')+'</text></g>';
  });
  var dd=D.today.split('-');
  s+='<text class="m" x="28" y="'+(H-16)+'" font-size="10" fill="#AEB8D6" fill-opacity=".75">github.com/gabo-gs</text>';
  s+='<text class="m" x="872" y="'+(H-16)+'" text-anchor="end" font-size="10" fill="#AEB8D6" fill-opacity=".75">Actualizado el '+(+dd[2])+' '+MES[+dd[1]-1]+' '+dd[0]+'</text></svg>';
  return s;
}
async function main(){
  var fs=require('fs'),user=process.env.GH_USER||'gabo-gs',tok=process.env.GH_TOKEN;
  async function gql(qq,v){var r=await fetch('https://api.github.com/graphql',{method:'POST',headers:{Authorization:'bearer '+tok,'Content-Type':'application/json','User-Agent':'contrib-svg'},body:JSON.stringify({query:qq,variables:v})});var j=await r.json();if(j.errors)throw new Error(JSON.stringify(j.errors));return j.data}
  var info=await gql('query($l:String!){user(login:$l){createdAt repositories(privacy:PUBLIC,ownerAffiliations:OWNER){totalCount}}}',{l:user});
  var now=new Date(),y0=new Date(info.user.createdAt).getUTCFullYear(),y1=now.getUTCFullYear(),years=[];
  for(var y=y0;y<=y1;y++){
    var d=await gql('query($l:String!,$f:DateTime!,$t:DateTime!){user(login:$l){contributionsCollection(from:$f,to:$t){contributionCalendar{weeks{contributionDays{date contributionCount}}}}}}',{l:user,f:y+'-01-01T00:00:00Z',t:y+'-12-31T23:59:59Z'});
    var days=[];d.user.contributionsCollection.contributionCalendar.weeks.forEach(function(w){w.contributionDays.forEach(function(x){if(x.date.slice(0,4)===String(y))days.push({date:x.date,count:x.contributionCount})})});
    years.push({year:y,days:days});
  }
  fs.mkdirSync('assets',{recursive:true});
  fs.writeFileSync('assets/contributions.svg',build({years:years,repos:info.user.repositories.totalCount,today:now.toISOString().slice(0,10)}));
}
if(typeof module!=='undefined')module.exports={build:build};
if(typeof require!=='undefined'&&typeof module!=='undefined'&&require.main===module){main().catch(function(e){console.error(e);process.exit(1)})}
