import type { CodeTarget } from '../blueprints';
import { htmlExample } from './source';

const groups = [
  { name: 'In review', tone: 'review', rows: [
    ['Cache recently viewed pages', '#1184', '2 pts', 'Oct 12', 'MC', 'Performance', 'JL'],
    ['Refine the location prompt', '#1179', '1 pt', 'Oct 14', 'JL', 'Design', 'AR'],
    ['Improve keyboard navigation', '#1172', '3 pts', 'Oct 16', 'AR', 'Design', 'MC'],
  ] },
  { name: 'In progress', tone: 'progress', rows: [
    ['Sync changes across devices', '#1168', '3 pts', 'Oct 18', 'JL', 'Bug', 'MC'],
    ['Invite teammates with a link', '#1161', '2 pts', 'Oct 20', 'MC', 'Feature', 'AR'],
    ['Download pages over Wi-Fi', '#1157', '2 pts', 'Oct 22', 'AR', 'Feature', 'JL'],
  ] },
  { name: 'Todo', tone: 'todo', rows: [
    ['Check contrast in dark mode', '#1150', '1 pt', 'Oct 24', 'AR', 'Design', 'JL'],
    ['Restore a saved workspace', '#1146', '2 pts', 'Oct 28', 'MC', 'Sync', 'AR'],
    ['Clean up archived projects', '#1141', '1 pt', 'Oct 30', 'JL', 'Maintenance', 'MC'],
  ] },
];

export const tableCss = `.column-demo { width:760px;max-width:100%;color:var(--stage-ink,#252b34);font:12px/1.4 system-ui,sans-serif; }
.column-demo:not([data-ready]) * { transition:none!important; }
.column-controls { display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:18px; }
.column-toggle { min-height:44px;padding:0 14px;border:1px solid var(--stage-grid,#dce0e6);border-radius:8px;background:var(--stage-bg,#fafafa);color:inherit;font:inherit;cursor:pointer; }
.column-hint { color:var(--stage-muted,#596170);font-size:11px; }
.column-stage { min-height:540px;position:relative; }
.column-table { position:relative;box-sizing:border-box;width:min(var(--table-width,740px),100%);border:1px solid var(--stage-grid,#dce0e6);border-radius:12px;background:var(--stage-bg,#fafafa);padding:8px;transition:width 400ms cubic-bezier(.22,1,.36,1); }
.column-table[data-dragging="true"] { transition:none; }
.column-toolbar { height:46px;display:flex;align-items:center;gap:10px;padding:0 10px;font-weight:600; }
.column-toolbar span { color:var(--stage-muted,#596170);font-weight:400; }
.column-group-toggle { position:relative;display:flex;align-items:center;gap:9px;width:100%;height:38px;border:0;border-radius:6px;padding:0 10px;background:color-mix(in srgb,var(--stage-ink,#252b34) 5%,transparent);color:inherit;text-align:left;font:inherit;cursor:pointer; }
.column-status { width:8px;height:8px;border:1.5px solid var(--stage-muted,#596170);border-radius:50%; }
[data-tone="review"] .column-status { border-color:#987a28;background:#987a2820; }
[data-tone="progress"] .column-status { border-color:var(--stage-link,#175bc5);background:var(--stage-link,#175bc5); }
.column-heading-fields { position:absolute;inset:0;pointer-events:none;transition:opacity 180ms ease-out; }
.column-heading-fields span { position:absolute;top:10px;color:var(--stage-muted,#596170);font-size:12px; }
.column-heading-fields span:nth-child(1) { left:calc(100% - 410px); }
.column-heading-fields span:nth-child(2) { left:calc(100% - 326px); }
.column-heading-fields span:nth-child(3) { left:calc(100% - 226px); }
.column-heading-fields span:nth-child(4) { left:calc(100% - 150px); }
.column-table:not([data-layout="wide"]) .column-heading-fields { opacity:0; }
.column-count { color:var(--stage-muted,#596170);font-size:11px; }
.column-chevron { margin-left:auto;transition:transform 260ms ease-out; }
.column-group-toggle[aria-expanded="false"] .column-chevron { transform:rotate(-90deg); }
.column-group-body { display:grid;grid-template-rows:1fr;transition:grid-template-rows 300ms cubic-bezier(.22,1,.36,1); }
.column-group-body[aria-hidden="true"] { grid-template-rows:0fr; }
.column-rows { min-height:0;overflow:hidden;margin:0;padding:0;list-style:none; }
.column-row { position:relative;height:40px; }
.column-row:last-child { border-bottom:0; }
.column-cell { position:absolute;top:12px;white-space:nowrap;transition:left 400ms cubic-bezier(.22,1,.36,1),max-width 400ms cubic-bezier(.22,1,.36,1),width 400ms cubic-bezier(.22,1,.36,1),opacity 180ms ease-out,transform 400ms cubic-bezier(.22,1,.36,1); }
.column-title { left:10px;max-width:calc(100% - 432px);overflow:hidden;text-overflow:ellipsis;font-weight:500; }
.column-pr { left:calc(100% - 410px);font:11px/18px ui-monospace,monospace;color:var(--stage-link,#175bc5);top:11px; }
.column-label { left:calc(100% - 326px);font-size:10px;color:var(--stage-muted,#596170); }
.column-label::before { content:'•';color:var(--stage-link,#175bc5);margin-right:5px; }
.column-points { left:calc(100% - 226px);color:var(--stage-muted,#596170);font-size:11px; }
.column-date { left:calc(100% - 150px);color:var(--stage-muted,#596170);font-size:11px; }
.column-owner { left:calc(100% - 62px);top:8px;width:44px;height:24px; }
.column-avatar { position:absolute;right:0;top:0;width:24px;height:24px;display:grid;place-items:center;border-radius:50%;border:2px solid var(--stage-bg,#fafafa);background:color-mix(in srgb,var(--stage-link,#175bc5) 12%,var(--stage-bg,#fafafa));color:var(--stage-link,#175bc5);font-size:8px;font-weight:600; }
.column-peer { right:18px;transition:opacity 180ms ease-out,transform 400ms cubic-bezier(.22,1,.36,1); }
.column-table:not([data-layout="wide"]) .column-label { opacity:0;transform:translateX(-12px); }
.column-table:not([data-layout="wide"]) .column-peer { opacity:0;transform:translateX(18px); }
.column-table[data-layout="medium"] .column-title { max-width:calc(100% - 270px); }
.column-table[data-layout="medium"] .column-pr { left:calc(100% - 248px); }
.column-table[data-layout="medium"] .column-points { left:calc(100% - 172px); }
.column-table[data-layout="medium"] .column-date { left:calc(100% - 106px); }
.column-table:not([data-layout="wide"]) .column-owner { left:calc(100% - 32px);width:24px; }
.column-table[data-layout="compact"] .column-title { max-width:calc(100% - 210px); }
.column-table[data-layout="compact"] .column-pr { left:calc(min(var(--title-width,180px),100% - 210px) + 20px); }
.column-table[data-layout="compact"] .column-points { left:calc(min(var(--title-width,180px),100% - 210px) + 80px); }
.column-table[data-layout="compact"] .column-date { left:calc(100% - 86px); }
.column-resize { position:absolute;top:50%;right:-12px;transform:translateY(-50%);width:24px;height:64px;display:grid;place-items:center;cursor:ew-resize;touch-action:none;border:0;background:transparent;color:var(--stage-muted,#596170); }
.column-resize::after { content:'';width:4px;height:30px;border-radius:4px;background:currentColor; }
.column-toggle:hover,.column-group-toggle:hover { background:color-mix(in srgb,var(--stage-ink,#252b34) 9%,var(--stage-bg,#fafafa)); }
.column-demo :focus-visible { outline:2px solid var(--stage-link,#175bc5);outline-offset:3px; }
@media(max-width:420px) { .column-hint { max-width:140px;text-align:right; } }
@media(prefers-reduced-motion:reduce) { .column-table,.column-cell,.column-row,.column-group-body,.column-chevron,.column-peer,.column-heading-fields { transition:none; } }`;

export function tableCode(): Record<CodeTarget, string> {
  const markup = `<div class="column-demo">
 <div class="column-controls"><button type="button" class="column-toggle">Narrow table</button><span class="column-hint">Drag the right edge to resize</span></div>
 <div class="column-stage"><section class="column-table" data-layout="wide" aria-label="Project issues">
 <div class="column-toolbar">Issues <span>9</span></div>
 ${groups.map((g, i) => `<section class="column-group" data-tone="${g.tone}"><button type="button" class="column-group-toggle" aria-expanded="true" aria-controls="column-group-${i}"><span class="column-status" aria-hidden="true"></span>${g.name}<span class="column-count">${g.rows.length}</span><span class="column-heading-fields" aria-hidden="true"><span>↗</span><span>◇</span><span>△</span><span>▣</span></span><span class="column-chevron" aria-hidden="true">⌄</span></button><div class="column-group-body" id="column-group-${i}" aria-hidden="false"><ul class="column-rows">${g.rows.map(r => `<li class="column-row"><span class="column-cell column-title">${r[0]}</span><span class="column-cell column-pr" aria-label="Pull request ${r[1]}">${r[1]}</span><span class="column-cell column-label">${r[5]}</span><span class="column-cell column-points">${r[2]}</span><span class="column-cell column-date" aria-label="Due ${r[3]}">${r[3]}</span><span class="column-cell column-owner" aria-label="Assigned to ${r[4]} and ${r[6]}"><span class="column-avatar column-peer" aria-hidden="true">${r[6]}</span><span class="column-avatar" aria-hidden="true">${r[4]}</span></span></li>`).join('')}</ul></div></section>`).join('\n')}
 <div class="column-resize" role="separator" tabindex="0" aria-label="Resize table" aria-orientation="vertical" aria-valuemin="320" aria-valuemax="740" aria-valuenow="740"></div>
 </section></div></div>`;
  const script = `const root=document.querySelector('.column-demo'),table=root.querySelector('.column-table'),toggle=root.querySelector('.column-toggle'),handle=root.querySelector('.column-resize');
let width=740,drag=null;
const layout=w=>w<540?'compact':w<680?'medium':'wide';
function measureTitles(){root.querySelectorAll('.column-row').forEach(row=>{row.style.setProperty('--title-width',row.querySelector('.column-title').scrollWidth+'px');});}
function sync(){const actual=Math.min(width,root.clientWidth);table.dataset.layout=layout(actual);root.querySelectorAll('.column-label').forEach(cell=>cell.setAttribute('aria-hidden',String(layout(actual)!=='wide')));handle.setAttribute('aria-valuenow',String(Math.round(actual)));handle.setAttribute('aria-valuemax',String(Math.min(740,root.clientWidth)));handle.setAttribute('aria-valuemin',String(Math.min(320,root.clientWidth)));toggle.disabled=root.clientWidth<=320;toggle.textContent=width<Math.min(540,root.clientWidth)?'Widen table':'Narrow table';}
function resize(next){width=Math.max(Math.min(320,root.clientWidth),Math.min(740,root.clientWidth,next));table.style.setProperty('--table-width',width+'px');sync();}
toggle.addEventListener('click',()=>resize(width<Math.min(540,root.clientWidth)?740:Math.min(440,Math.max(320,root.clientWidth-120))));
root.querySelectorAll('.column-group-toggle').forEach(button=>button.addEventListener('click',()=>{const expanded=button.getAttribute('aria-expanded')!=='true';button.setAttribute('aria-expanded',String(expanded));document.getElementById(button.getAttribute('aria-controls')).setAttribute('aria-hidden',String(!expanded));}));
handle.addEventListener('pointerdown',event=>{if(event.button!==0)return;const scale=table.getBoundingClientRect().width/table.offsetWidth;drag={x:event.clientX,width:table.offsetWidth,scale};table.dataset.dragging='true';handle.setPointerCapture(event.pointerId);event.preventDefault();});
handle.addEventListener('pointermove',event=>{if(drag)resize(drag.width+(event.clientX-drag.x)/drag.scale);});
function endDrag(){drag=null;table.dataset.dragging='false';}
handle.addEventListener('pointerup',endDrag);handle.addEventListener('pointercancel',endDrag);handle.addEventListener('lostpointercapture',endDrag);
handle.addEventListener('keydown',event=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(event.key)){event.preventDefault();resize(event.key==='Home'?320:event.key==='End'?740:width+(event.key==='ArrowLeft'?-20:20));}});
const observer=new ResizeObserver(()=>{measureTitles();sync();if(!root.hasAttribute('data-ready')){void table.offsetWidth;root.dataset.ready='true';}});observer.observe(root);
// Disconnect the observer if removing this demo from a long-lived application.`;
  const react = (shadcn: boolean) => `'use client';
import {useLayoutEffect,useId,useRef,useState} from 'react';
${shadcn ? "import {Button} from '@/components/ui/button';" : ''}
const groups=${JSON.stringify(groups)};
export function TableColumnCollapse(){
 const root=useRef<HTMLDivElement>(null),drag=useRef<{x:number;width:number;scale:number}|null>(null);
 const [width,setWidth]=useState(740),[available,setAvailable]=useState(760),[dragging,setDragging]=useState(false),[closed,setClosed]=useState<number[]>([]);const id=useId();
 useLayoutEffect(()=>{const node=root.current;if(!node)return;node.querySelectorAll<HTMLElement>('.column-row').forEach(row=>row.style.setProperty('--title-width',row.querySelector<HTMLElement>('.column-title')!.scrollWidth+'px'));const observer=new ResizeObserver(()=>setAvailable(node.clientWidth));setAvailable(node.clientWidth);observer.observe(node);return()=>observer.disconnect();},[]);
 const actual=Math.min(width,available),layout=actual<540?'compact':actual<680?'medium':'wide';
 const resize=(next:number)=>setWidth(Math.max(Math.min(320,available),Math.min(740,available,next)));
 const endDrag=()=>{drag.current=null;setDragging(false);};
 return <div className="column-demo" ref={root} data-ready="true">
 <div className="column-controls"><${shadcn ? 'Button' : 'button'} type="button" className="column-toggle" disabled={available<=320} onClick={()=>resize(width<Math.min(540,available)?740:Math.min(440,Math.max(320,available-120)))}>{width<Math.min(540,available)?'Widen table':'Narrow table'}</${shadcn ? 'Button' : 'button'}><span className="column-hint">Drag the right edge to resize</span></div>
 <div className="column-stage"><section className="column-table" aria-label="Project issues" data-layout={layout} data-dragging={dragging} style={{width:Math.min(width,available)}}>
 <div className="column-toolbar">Issues <span>9</span></div>
 {groups.map((group,index)=><section className="column-group" data-tone={group.tone} key={group.name}>
 <button type="button" className="column-group-toggle" aria-expanded={!closed.includes(index)} aria-controls={id+'-'+index} onClick={()=>setClosed(current=>current.includes(index)?current.filter(i=>i!==index):[...current,index])}><span className="column-status" aria-hidden="true"/>{group.name}<span className="column-count">{group.rows.length}</span><span className="column-heading-fields" aria-hidden="true"><span>↗</span><span>◇</span><span>△</span><span>▣</span></span><span className="column-chevron" aria-hidden="true">⌄</span></button>
 <div className="column-group-body" id={id+'-'+index} aria-hidden={closed.includes(index)}><ul className="column-rows">{group.rows.map(row=><li className="column-row" key={row[1]}><span className="column-cell column-title">{row[0]}</span><span className="column-cell column-pr" aria-label={'Pull request '+row[1]}>{row[1]}</span><span className="column-cell column-label" aria-hidden={layout!=='wide'}>{row[5]}</span><span className="column-cell column-points">{row[2]}</span><span className="column-cell column-date" aria-label={'Due '+row[3]}>{row[3]}</span><span className="column-cell column-owner" aria-label={'Assigned to '+row[4]+' and '+row[6]}><span className="column-avatar column-peer" aria-hidden="true">{row[6]}</span><span className="column-avatar" aria-hidden="true">{row[4]}</span></span></li>)}</ul></div>
 </section>)}
 <div className="column-resize" role="separator" tabIndex={0} aria-label="Resize table" aria-orientation="vertical" aria-valuemin={Math.min(320,available)} aria-valuemax={Math.min(740,available)} aria-valuenow={Math.round(actual)} onPointerDown={event=>{if(event.button!==0)return;const table=event.currentTarget.parentElement!;drag.current={x:event.clientX,width:table.offsetWidth,scale:table.getBoundingClientRect().width/table.offsetWidth};setDragging(true);event.currentTarget.setPointerCapture(event.pointerId);event.preventDefault();}} onPointerMove={event=>{if(drag.current)resize(drag.current.width+(event.clientX-drag.current.x)/drag.current.scale);}} onPointerUp={endDrag} onPointerCancel={endDrag} onLostPointerCapture={endDrag} onKeyDown={event=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(event.key)){event.preventDefault();resize(event.key==='Home'?320:event.key==='End'?740:width+(event.key==='ArrowLeft'?-20:20));}}}/>
 </section></div><style>{${JSON.stringify(tableCss)}}</style></div>;
}`;
  const native = `import {useState} from 'react';
import {Pressable,Text,View,ScrollView} from 'react-native';
import Animated,{LinearTransition,ReduceMotion} from 'react-native-reanimated';
const groups=${JSON.stringify(groups)};
const transition=LinearTransition.duration(400).reduceMotion(ReduceMotion.System);
function IssueRow({row,width}:{row:string[];width:number}){
 const [titleWidth,setTitleWidth]=useState(180);const inner=width-18,compact=width<540,wide=width>=680;
 const titleMax=Math.max(0,inner-(compact?210:wide?432:270));const end=Math.min(titleWidth,titleMax);
 return <View style={{height:40}}>
 <Text accessible={false} onTextLayout={e=>setTitleWidth(e.nativeEvent.lines[0]?.width??180)} style={{position:'absolute',opacity:0,fontSize:12,fontWeight:'500',width:1000}}>{row[0]}</Text>
 <Animated.Text layout={transition} numberOfLines={1} style={{position:'absolute',left:10,top:12,maxWidth:titleMax,fontSize:12,fontWeight:'500',color:'#252b34'}}>{row[0]}</Animated.Text>
 <Animated.Text layout={transition} style={{position:'absolute',left:compact?end+20:inner-(wide?410:248),top:12,fontSize:11,color:'#175bc5'}}>{row[1]}</Animated.Text>
 {wide&&<Text style={{position:'absolute',left:inner-326,top:12,fontSize:10,color:'#596170'}}>{row[5]}</Text>}
 <Animated.Text layout={transition} style={{position:'absolute',left:compact?end+80:inner-(wide?226:172),top:12,fontSize:11,color:'#596170'}}>{row[2]}</Animated.Text>
 <Animated.Text layout={transition} style={{position:'absolute',left:inner-(compact?86:wide?150:106),top:12,fontSize:11,color:'#596170'}}>{row[3]}</Animated.Text>
 <Animated.View layout={transition} accessibilityLabel={'Assigned to '+row[4]+' and '+row[6]} style={{position:'absolute',left:inner-(wide?62:32),top:8,width:wide?44:24,height:24}}>
 {(wide?[row[6],row[4]]:[row[4]]).map((name,i)=><Text key={name} style={{position:'absolute',right:wide&&i===0?18:0,width:24,height:24,borderRadius:12,backgroundColor:'#e0e8f5',color:'#175bc5',fontSize:8,textAlign:'center',lineHeight:24}}>{name}</Text>)}
 </Animated.View></View>;
}
export function TableColumnCollapse(){
 const [width,setWidth]=useState(740),[available,setAvailable]=useState(740),[closed,setClosed]=useState<number[]>([]);const actual=Math.min(width,available);
 return <View onLayout={e=>setAvailable(e.nativeEvent.layout.width)} style={{width:'100%'}}>
 <Pressable accessibilityRole="button" accessibilityLabel={width<540?'Widen table':'Narrow table'} onPress={()=>setWidth(width<540?740:440)} style={{minHeight:44,justifyContent:'center'}}><Text>{width<540?'Widen table':'Narrow table'}</Text></Pressable>
 <ScrollView><Animated.View layout={transition} style={{width:actual,padding:8,borderWidth:1,borderColor:'#dce0e6',borderRadius:12,backgroundColor:'#fafafa'}}>
 <Text style={{padding:12,fontWeight:'600'}}>Issues · 9</Text>
 {groups.map((group,i)=><Animated.View layout={transition} key={group.name}>
 <Pressable accessibilityRole="button" accessibilityState={{expanded:!closed.includes(i)}} onPress={()=>setClosed(state=>state.includes(i)?state.filter(n=>n!==i):[...state,i])} style={{minHeight:44,padding:10,backgroundColor:'#eef0f3',borderRadius:6}}><Text>{closed.includes(i)?'›':'⌄'} {group.name} · {group.rows.length}</Text></Pressable>
 {!closed.includes(i)&&group.rows.map(row=><IssueRow key={row[1]} row={row} width={actual}/>)}
 </Animated.View>)}
 </Animated.View></ScrollView></View>;
}`;
  return {'html-css':htmlExample(markup,tableCss,script),scss:tableCss,shadcn:react(true),'react-motion':react(false),'react-native':native};
}
