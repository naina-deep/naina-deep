import {writeFileSync} from 'node:fs'
const demo=process.argv.includes('--demo')
const navy='#101b38', cream='#fff2cc', mint='#9fe4aa', gold='#ffc965', orange='#ff9169', blue='#9ac9fb'
const rect=(x,y,w,h,c,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`
const label=(x,y,s,t,c=cream)=>`<text x="${x}" y="${y}" font-family="monospace" font-weight="bold" font-size="${s}" fill="${c}">${t}</text>`
const star=(x,y,s,c)=>`<path transform="translate(${x} ${y}) scale(${s})" fill="${c}" d="M0 -10L2 -2 9 0 2 2 0 10 -2 2 -9 0 -2 -2Z"/>`
const svg=(h,body)=>`<svg xmlns="http://www.w3.org/2000/svg" width="960" height="${h}" viewBox="0 0 960 ${h}">
<style>
@keyframes float{50%{transform:translateY(-8px)}} .float{animation:float 3s ease-in-out infinite}
@keyframes blink{50%{opacity:.25}}.blink{animation:blink 2s infinite}
@keyframes run{50%{transform:translateY(-2px)}}.run{animation:run .32s steps(2) infinite}
@keyframes fly{0%{transform:translate(0,0)}100%{transform:translate(-650px,260px)}}.fly{animation:fly 6s infinite linear}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}
</style>${rect(0,0,960,h,navy,16)}${body}</svg>`
const sprite=[
'           kkkkkkkk',
'          kggggggggk',
'         kggggggggggkkk',
'         kgggkkggggggggk',
'         kgggkwggggggkgk',
'         kgggggggggggggk',
'         kggggoogkkkkkkk',
'         kggggggwwwwwwk',
'       kkkggggggkkkkkk',
'      kooookkkkkk',
'      kyyookgggwk',
'k     koookggggwwkkk',
'kgk   koookggggwgggk',
'ksgkkkkoo kggggwwwkk'.replace(' ','k'),
'kssggggggggggggwwwk',
' kssgggggggggggwwk',
'  kksssggggggwwwk',
'    kkssggggggkk',
'      kkgggkkggk',
'       kggk kggk',
'       kgggkkgggk',
'       kkkkkkkkkk']
const colors={k:'#0a132d',g:mint,s:'#51a586',w:cream,o:orange,y:gold}
const pixels=sprite.map((line,y)=>[...line].map((v,x)=>v===' '?'':rect(x,y,1,1,colors[v])).join('')).join('')
function byte(x,y,s,cls='float'){
return `<g transform="translate(${x} ${y}) scale(${s})"><g class="${cls}">
<circle cx="16" cy="4" r="10" fill="#6296d8" fill-opacity=".32" stroke="#d1efff" stroke-width=".65"/>
<g shape-rendering="crispEdges">${pixels}</g>
<path d="M9 -1Q10 -3 13 -3.6M23 -1l1 1.8" stroke="white" stroke-width=".8" stroke-linecap="round" fill="none"/>
</g></g>`
}
let stars=''
for(let i=1;i<108;i++) stars+=rect((i*347)%950+4,46+(i*i*53+i*31)%260,i%3+1,i%3+1,['#5478ac',blue,cream][i%3])
const letters={N:'10001 11001 11001 10101 10011 10011 10001',A:'01110 10001 10001 11111 10001 10001 10001',I:'11111 00100 00100 00100 00100 00100 11111',E:'11111 10000 10000 11110 10000 10000 11111',X:'10001 10001 01010 00100 01010 10001 10001','.':'0 0 0 0 0 1 1'}
function title(offset,color){
let x=59,out=''
for(const ch of 'NAINA.EXE'){
const rows=letters[ch].split(' ')
rows.forEach((row,i)=>[...row].forEach((v,j)=>{if(v==='1')out+=rect(x+11*j,125+i*11+offset,11.2,11.2,color|| (x<380?cream:mint))}))
x+=(rows[0].length+1)*11
}return out}
const head=svg(372,`
${rect(0,0,960,42,'#304975',14)}${rect(0,26,960,16,'#304975')}
${[orange,gold,mint].map((c,i)=>`<circle cx="${25+i*22}" cy="21" r="6" fill="${c}"/>`).join('')}
${label(100,27,16,'N A I N A   /   home.desktop',blue)}${label(857,27,17,'_  □  ×')}
${stars}<g class="fly"><path d="M950 46l110 -44" stroke="${orange}" stroke-width="3"/>${star(950,46,1,gold)}</g>
${rect(40,70,573,207,navy,12)}
${label(59,99,19,'★  PLAYER 01    /    NAINA DEEP KAUR',gold)}
${title(7,'#486399')}${title(0)}
${label(60,251,23,'business analytics  +  side quests',blue)}
<g transform="translate(815 177) rotate(10)">
${rect(-129,-109,258,245,'#070f26')}${rect(-135,-115,258,245,cream)}${rect(-123,-103,234,191,'#41629a')}
${star(-96,-71,1.1,gold)}${star(91,45,.9,cream)}
${byte(-96,-54,6)}
<text x="-84" y="116" fill="${navy}" font-size="22" font-family="cursive" font-style="italic">Byte in orbit ♡</text>
${rect(-50,-128,104,30,'#e6bd78')} </g>
<g transform="translate(655 238) rotate(-24)"><circle r="37" fill="${orange}"/><ellipse rx="61" ry="11" fill="none" stroke="${gold}" stroke-width="7"/><path d="M-34 0a34 34 0 0 1 68 0" fill="${orange}"/></g>
<g class="blink">${star(635,103,1.5,gold)}${star(563,85,1,cream)}${star(53,293,1,blue)}</g>
${rect(0,322,960,2,'#456092')}${label(32,354,17,'●  SYSTEM ONLINE',mint)}${label(303,354,17,'LUCKNOW, IN',blue)}${label(638,354,17,'OPEN TO INTERNSHIPS  ↗',gold)}`)
writeFileSync('desktop.svg',head)
let weeks
if(demo) weeks=Array.from({length:53},(_,x)=>({contributionDays:Array.from({length:7},(_,y)=>({contributionCount:(x*13+y*7+x*y)%11<3?1+(x+y)%4:0}))}))
else{
const res=await fetch('https://api.github.com/graphql',{method:'POST',headers:{Authorization:'Bearer '+process.env.GITHUB_TOKEN,'Content-Type':'application/json'},body:JSON.stringify({query:'query { user(login:"naina-deep"){ contributionsCollection { contributionCalendar { weeks { contributionDays { contributionCount } } } } } }'})})
const data=await res.json()
if(!res.ok||data.errors) throw Error(JSON.stringify(data.errors||res.status))
weeks=data.data.user.contributionsCollection.contributionCalendar.weeks
if(!weeks?.length) throw Error('No calendar returned')
}
let grid='',motion='',sum=0
const path=[]
weeks.forEach(({contributionDays:days},i)=>{
const x=30+17*i,top=Math.max(...days.map(d=>d.contributionCount)),row=top?days.findIndex(d=>d.contributionCount===top):4
const pct=(5+i*1.64).toFixed(2)
path.push(`${pct}%{transform:translate(${x-31}px,${74+17*row}px)}`)
days.forEach(({contributionCount:n},j)=>{
const block=rect(x,72+j*17,14,14,['#26395d','#427878','#59ac8a',mint,gold][Math.min(4,n)],3)
grid+=n&&j===row?`<g style="animation:eat 16s steps(1) infinite;animation-delay:-${16*(1-pct/100)}s">${block}</g>`:block
})
if(top)sum++
})
// Each bite hides a tile until the next lap.
grid=grid.replace(/animation:eat 16s steps\(1\) infinite;animation-delay:-([\d.]+)s/g,(_,t)=>{
const id='bite'+Math.round(t*1000)
motion+=`@keyframes ${id}{0%{opacity:1}${(100-t*6.25).toFixed(2)}%{opacity:0}98%{opacity:1}}`
return 'animation:'+id+' 16s steps(1) infinite'
})
writeFileSync('jurassic.svg',svg(238,`<style>${motion}@keyframes chase{0%{transform:translate(-65px,140px)}${path.join('')}96%,100%{transform:translate(970px,140px)}}.chase{animation:chase 16s linear infinite;transform:translate(20px,130px)}</style>
${label(30,39,22,'BYTE’S SNACK RUN',mint)}${label(610,39,18,demo?'DEMO  /  SAMPLE CALENDAR':'GITHUB  /  @naina-deep',gold)}
${grid}${label(30,220,16,'01   /   one snack per active week',blue)}${label(732,220,16,'SNACKS  ×  '+sum,cream)}
<g class="chase">${byte(0,0,1.65,'run')}</g>`))
