import {readFileSync} from 'node:fs';
import {test} from 'node:test';
import assert from 'node:assert/strict';
const source=readFileSync(new URL('../orbit-menu-card.js',import.meta.url),'utf8');
const {radialLayout}=await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'));
const box={width:111,height:61};
const layout=(options)=>radialLayout({width:455,height:653,count:4,mainButtonStyle:'theme',itemButtonStyle:'theme',buttonBounds:{width:101,height:61},itemBounds:Array(options.count||4).fill(box),...options});
const gaps=({points,kind})=>points.slice(0,kind==='circle'?points.length:-1).map((p,i)=>{const q=points[(i+1)%points.length];return Math.hypot(Math.max(0,Math.abs(p.x-q.x)-box.width),Math.max(0,Math.abs(p.y-q.y)-box.height));});
const assertEqualGaps=(geometry)=>{const values=gaps(geometry);assert.ok(Math.min(...values)>=6-1e-3&&Math.max(...values)-Math.min(...values)<.5,`${geometry.kind}: ${values.map(v=>v.toFixed(1))}`);};

test('theme menu fits on a narrow screen with equal gaps at the edge and off-center',()=>{for(const x of [60,169,280,395])assertEqualGaps(layout({x,y:567}));});
test('theme menu spreads over the whole free space up to the screen edge',()=>{for(const [x,y] of [[168,619],[57,223],[170,222]]){const g=layout({x,y}),left=Math.min(...g.points.map(p=>p.x-box.width/2));assert.equal(g.radius,160);assert.ok(left>=12&&left<15,`${x},${y}: ${left}`);assertEqualGaps(g);}});
test('centered theme circle keeps the symmetric four-way arrangement',()=>{const g=layout({x:500,y:400,width:1000,height:800,radius:160});assert.equal(g.kind,'circle');g.points.forEach((p,i)=>assert.ok(Math.abs(p.angle-(-90+i*90))<.01));assertEqualGaps(g);});
test('theme gaps stay equal for other item counts and layouts',()=>{for(const count of [2,3,5,6,8])for(const kind of ['circle','fan','arc'])assertEqualGaps(layout({x:960,y:540,width:1920,height:1080,count,layout:kind}));});
test('impossible theme layout still fails explicitly',()=>assert.throws(()=>layout({x:100,y:100,width:240,height:240,count:12}),/Not enough space/));
