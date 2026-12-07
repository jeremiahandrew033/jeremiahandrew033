// Generate a high-contrast static calendar from the original snake contribution cells.
// No inferred commit counts or fabricated contribution data.
import { readFileSync, writeFileSync } from 'node:fs';
function buildCalendar(s){
const levels=new Map([...s.matchAll(/\.c\.(c[\da-z]+)\{fill:var\(--c([1-4])\)/g)].map(m=>[m[1],Number(m[2])]));
const cells=[...s.matchAll(/<rect class="c(?: (c[\da-z]+))?" x="(\d+)" y="(\d+)"/g)].map(m=>({col:(Number(m[2])-2)/16,row:(Number(m[3])-2)/16,level:m[1]?levels.get(m[1]):0}));
if(cells.length<300||cells.length>380||cells.some(c=>!Number.isInteger(c.col)||!Number.isInteger(c.row)||c.level===undefined||c.row<0||c.row>6||c.col<0||c.col>53))throw Error("Unexpected snake SVG format; refusing to publish an inaccurate calendar");
const colors=["#263344","#145b47","#16836b","#22c59a","#65fbd0"];
const active=cells.filter(c=>c.level>0).length;
const weeks=new Set(cells.map(c=>c.col)).size;
const bars=cells.map(c=>`<rect x="${32+c.col*15}" y="${72+c.row*15}" width="12" height="12" rx="2" fill="${colors[c.level]}"/>`).join("");
const legend=colors.map((c,i)=>`<rect x="${662+i*17}" y="193" width="13" height="13" rx="2" fill="${c}"/>`).join("");
return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 880 224" width="880" height="224" role="img" aria-labelledby="title desc"><title id="title">GitHub contribution calendar</title><desc id="desc">${active} active days across the ${weeks}-week calendar grid. Derived from the contribution snake data; no exact contribution totals inferred.</desc><rect x="1" y="1" width="878" height="222" rx="15" fill="#0b1421" stroke="#30455c" stroke-width="2"/><g font-family="Arial, Helvetica, sans-serif"><text x="32" y="31" font-size="21" font-weight="700" fill="#e2e8f0">CONTRIBUTION ACTIVITY</text><text x="32" y="53" font-size="13" fill="#a5b9ce">Daily contribution intensity · past year</text><text x="848" y="31" text-anchor="end" font-size="17" font-weight="700" fill="#65fbd0">${active} active days</text>${bars}<text x="32" y="202" font-size="12" fill="#a5b9ce">Older activity</text><text x="472" y="202" font-size="12" fill="#a5b9ce" text-anchor="middle">Recent activity →</text><text x="650" y="203" text-anchor="end" font-size="12" fill="#a5b9ce">Less</text>${legend}<text x="756" y="203" font-size="12" fill="#a5b9ce">More</text></g></svg>\n`;
}
const input = process.argv[2] ?? 'dist/github-contribution-grid-snake-dark.svg';
const output = process.argv[3] ?? 'dist/contribution-activity.svg';
writeFileSync(output, buildCalendar(readFileSync(input, 'utf8')), 'utf8');
