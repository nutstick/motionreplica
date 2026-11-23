import type { CodeTarget } from '../blueprints';
import { htmlExample } from './source';

type Code = Record<CodeTarget, string>;

const tracks = [
  { title: 'Slow Clouds', sub: 'after Debussy' },
  { title: 'Quiet Pond', sub: 'after Satie' },
  { title: 'Evening Dew', sub: 'after Ravel' },
];

const channels = [
  { id: 'music', label: 'Music', value: 55 },
  { id: 'nature', label: 'Nature', value: 35 },
  { id: 'water', label: 'Water', value: 20 },
  { id: 'effects', label: 'Effects', value: 60 },
];

export function glassModalCode(): Code {
  const css = `.glass-stage { position:relative;width:360px;max-width:100%;height:440px;display:grid;place-items:center;padding:18px;overflow:hidden;border-radius:16px;background-color:#162221;background-image:radial-gradient(circle at 22% 18%,rgba(45,96,74,.88) 0%,transparent 44%),radial-gradient(circle at 78% 22%,rgba(36,74,68,.84) 0%,transparent 46%),radial-gradient(circle at 64% 46%,rgba(84,152,165,.55) 0%,transparent 34%),radial-gradient(circle at 82% 76%,rgba(196,118,58,.82) 0%,transparent 40%),radial-gradient(circle at 18% 78%,rgba(164,96,52,.72) 0%,transparent 42%),radial-gradient(circle at 48% 86%,rgba(92,68,48,.74) 0%,transparent 46%),repeating-linear-gradient(0deg,rgba(255,255,255,.025) 0,rgba(255,255,255,.025) 2px,transparent 2px,transparent 6px),repeating-linear-gradient(90deg,rgba(0,0,0,.06) 0,rgba(0,0,0,.06) 2px,transparent 2px,transparent 6px);color:rgba(255,255,255,.92);font:14px/1.4 system-ui,-apple-system,sans-serif;isolation:isolate; }
.glass-trigger { position:absolute;display:inline-flex;align-items:center;gap:8px;min-height:42px;padding:0 18px;border:1px solid rgba(255,255,255,.24);border-radius:999px;background:linear-gradient(180deg,rgba(255,255,255,.14),rgba(18,22,22,.48));backdrop-filter:blur(20px) saturate(160%);-webkit-backdrop-filter:blur(20px) saturate(160%);box-shadow:inset 0 1px 0 rgba(255,255,255,.3),0 14px 32px rgba(0,0,0,.42);color:rgba(255,255,255,.92);font:500 13px/1 system-ui,sans-serif;cursor:pointer; }
.glass-trigger[hidden],.glass-modal[hidden] { display:none; }
.glass-trigger:focus-visible,.glass-modal button:focus-visible,.glass-slider:focus-visible { outline:2px solid rgba(255,255,255,.85);outline-offset:2px; }
.glass-modal { position:relative;width:100%;max-width:308px;padding:20px;border:1px solid rgba(255,255,255,.24);border-radius:22px;background:linear-gradient(180deg,rgba(255,255,255,.13) 0%,rgba(23,23,23,.38) 48%,rgba(10,10,10,.52) 100%);backdrop-filter:blur(24px) saturate(160%);-webkit-backdrop-filter:blur(24px) saturate(160%);box-shadow:inset 0 1px 0 rgba(255,255,255,.32),inset 0 -1px 0 rgba(255,255,255,.06),0 28px 64px rgba(0,0,0,.52);color:rgba(255,255,255,.92);overflow:hidden; }
.glass-sheen { position:absolute;inset:0 0 auto 0;height:88px;border-radius:22px 22px 0 0;background:linear-gradient(180deg,rgba(255,255,255,.09),transparent);pointer-events:none; }
.glass-head { position:relative;display:flex;align-items:center;justify-content:space-between; }
.glass-head h2 { margin:0;font-size:15px;font-weight:500;letter-spacing:-.01em;color:rgba(255,255,255,.96); }
.glass-icon-btn { display:grid;place-items:center;width:28px;height:28px;padding:0;border:0;border-radius:999px;background:transparent;color:rgba(255,255,255,.65);cursor:pointer;transition:background-color 140ms ease,color 140ms ease; }
.glass-icon-btn:hover { background:rgba(255,255,255,.1);color:rgba(255,255,255,.96); }
.glass-icon-btn svg { width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round; }
.glass-cylinder-wrap { position:relative;display:flex;justify-content:center;margin:14px 0 12px; }
.glass-cylinder { width:264px;height:102px;display:block; }
.glass-track-row { position:relative;display:flex;align-items:center;justify-content:space-between;margin-bottom:18px; }
.glass-track-meta { text-align:center; }
.glass-track-title { font-size:14px;font-weight:500;letter-spacing:-.01em;color:rgba(255,255,255,.96); }
.glass-track-sub { margin-top:2px;font-size:11px;color:rgba(255,255,255,.5); }
.glass-sliders { position:relative;display:grid;gap:13px; }
.glass-row { display:grid;grid-template-columns:54px 1fr 32px;align-items:center;gap:10px; }
.glass-row label { font-size:12px;color:rgba(255,255,255,.66); }
.glass-row span { text-align:right;font-size:11px;font-variant-numeric:tabular-nums;color:rgba(255,255,255,.56); }
.glass-slider { -webkit-appearance:none;appearance:none;width:100%;height:18px;background:transparent;cursor:pointer; }
.glass-slider::-webkit-slider-runnable-track { height:2px;border-radius:999px;background:linear-gradient(to right,rgba(255,255,255,.86) 0%,rgba(255,255,255,.86) var(--val,50%),rgba(255,255,255,.22) var(--val,50%),rgba(255,255,255,.22) 100%); }
.glass-slider::-webkit-slider-thumb { -webkit-appearance:none;appearance:none;width:12px;height:12px;margin-top:-5px;border-radius:999px;background:rgba(255,255,255,.96);box-shadow:0 1px 6px rgba(0,0,0,.45),0 0 0 1px rgba(255,255,255,.3);transition:transform 120ms ease; }
.glass-slider::-webkit-slider-thumb:hover { transform:scale(1.14); }
.glass-slider::-moz-range-track { height:2px;border-radius:999px;background:rgba(255,255,255,.22); }
.glass-slider::-moz-range-progress { height:2px;border-radius:999px;background:rgba(255,255,255,.86); }
.glass-slider::-moz-range-thumb { width:12px;height:12px;border:0;border-radius:999px;background:rgba(255,255,255,.96);box-shadow:0 1px 6px rgba(0,0,0,.45); }
@media(prefers-reduced-motion:reduce) { .glass-modal,.glass-trigger,.glass-icon-btn,.glass-slider::-webkit-slider-thumb { animation:none;transition:none; } }`;

  const closeSvg = '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M3 3l8 8M11 3l-8 8"/></svg>';
  const prevSvg = '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M8.5 3.5 5 7l3.5 3.5"/></svg>';
  const nextSvg = '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M5.5 3.5 9 7l-3.5 3.5"/></svg>';

  const markup = `<div class="glass-stage"><button class="glass-trigger" type="button" aria-expanded="true" aria-controls="glass-sound-modal" hidden>Sound settings</button><section class="glass-modal" id="glass-sound-modal" role="dialog" aria-label="Sound settings"><div class="glass-sheen" aria-hidden="true"></div><div class="glass-head"><h2>Sound settings</h2><button class="glass-icon-btn glass-close" type="button" aria-label="Close sound settings">${closeSvg}</button></div><div class="glass-cylinder-wrap"><canvas class="glass-cylinder" width="264" height="102" aria-hidden="true"></canvas></div><div class="glass-track-row"><button class="glass-icon-btn glass-prev" type="button" aria-label="Previous track">${prevSvg}</button><div class="glass-track-meta"><div class="glass-track-title">Slow Clouds</div><div class="glass-track-sub">after Debussy</div></div><button class="glass-icon-btn glass-next" type="button" aria-label="Next track">${nextSvg}</button></div><div class="glass-sliders">${channels.map(c => `<div class="glass-row"><label for="glass-${c.id}">${c.label}</label><input id="glass-${c.id}" class="glass-slider" type="range" min="0" max="100" value="${c.value}" style="--val:${c.value}%"><span>${c.value}%</span></div>`).join('')}</div></section></div>`;

  const script = `const stage=document.querySelector('.glass-stage');
const modal=stage.querySelector('.glass-modal');
const trigger=stage.querySelector('.glass-trigger');
const closeBtn=stage.querySelector('.glass-close');
const titleEl=stage.querySelector('.glass-track-title');
const subEl=stage.querySelector('.glass-track-sub');
const trackMeta=stage.querySelector('.glass-track-meta');
const reduced=matchMedia('(prefers-reduced-motion:reduce)');
const tracks=${JSON.stringify(tracks)};
let open=true,index=0,modalAnim,triggerAnim;
function setOpen(next){
 open=next;modalAnim?.cancel();triggerAnim?.cancel();
 trigger.setAttribute('aria-expanded',String(open));
 if(reduced.matches){modal.hidden=!open;trigger.hidden=open;(open?closeBtn:trigger).focus({preventScroll:true});return;}
 const ease='cubic-bezier(.22,1,.36,1)';
 if(open){
  trigger.hidden=true;modal.hidden=false;closeBtn.focus({preventScroll:true});
  modalAnim=modal.animate([{opacity:0,transform:'translateY(12px) scale(.96)'},{opacity:1,transform:'translateY(0) scale(1)'}],{duration:360,easing:ease,fill:'both'});
  modalAnim.finished.then(()=>{modalAnim?.cancel();modalAnim=null;}).catch(()=>{});
 }else{
  trigger.hidden=false;trigger.focus({preventScroll:true});
  modalAnim=modal.animate([{opacity:1,transform:'translateY(0) scale(1)'},{opacity:0,transform:'translateY(10px) scale(.96)'}],{duration:260,easing:ease,fill:'both'});
  triggerAnim=trigger.animate([{opacity:0,transform:'translateY(8px) scale(.95)'},{opacity:1,transform:'translateY(0) scale(1)'}],{duration:240,delay:80,easing:ease,fill:'both'});
  modalAnim.finished.then(()=>{if(!open)modal.hidden=true;modalAnim?.cancel();modalAnim=null;}).catch(()=>{});
  triggerAnim.finished.then(()=>{triggerAnim?.cancel();triggerAnim=null;}).catch(()=>{});
 }
}
closeBtn.addEventListener('click',()=>setOpen(false));
trigger.addEventListener('click',()=>setOpen(true));
stage.addEventListener('keydown',event=>{if(event.key==='Escape'&&open){event.preventDefault();setOpen(false);}});
function stepTrack(delta){
 index=(index+delta+tracks.length)%tracks.length;
 titleEl.textContent=tracks[index].title;subEl.textContent=tracks[index].sub;
 if(!reduced.matches)trackMeta.animate([{opacity:0,transform:'translateX('+(delta*8)+'px)'},{opacity:1,transform:'translateX(0)'}],{duration:220,easing:'cubic-bezier(.22,1,.36,1)'});
}
stage.querySelector('.glass-prev').addEventListener('click',()=>stepTrack(-1));
stage.querySelector('.glass-next').addEventListener('click',()=>stepTrack(1));
stage.querySelectorAll('.glass-slider').forEach(input=>{
 const readout=input.nextElementSibling;
 input.addEventListener('input',()=>{input.style.setProperty('--val',input.value+'%');readout.textContent=input.value+'%';});
});
const canvas=stage.querySelector('.glass-cylinder');
const ctx=canvas.getContext('2d');
const dpr=window.devicePixelRatio||1;
canvas.width=264*dpr;canvas.height=102*dpr;ctx.scale(dpr,dpr);
const pins=Array.from({length:38},(_,i)=>({x:36+((i*49)%192),angle:(i*0.72)%(Math.PI*2)}));
let phase=0.4;
function drawCylinder(){
 ctx.clearRect(0,0,264,102);
 const cx=132,cy=51,halfW=106,rx=11,ry=40;
 const grad=ctx.createLinearGradient(0,cy-ry,0,cy+ry);
 grad.addColorStop(0,'rgba(255,255,255,.22)');grad.addColorStop(.18,'rgba(255,255,255,.07)');
 grad.addColorStop(.5,'rgba(255,255,255,.03)');grad.addColorStop(.84,'rgba(255,255,255,.08)');grad.addColorStop(1,'rgba(255,255,255,.24)');
 ctx.beginPath();ctx.ellipse(cx-halfW,cy,rx,ry,0,Math.PI*.5,Math.PI*1.5);ctx.lineTo(cx+halfW,cy-ry);ctx.ellipse(cx+halfW,cy,rx,ry,0,-Math.PI*.5,Math.PI*.5);ctx.closePath();ctx.fillStyle=grad;ctx.fill();
 ctx.strokeStyle='rgba(255,255,255,.07)';ctx.lineWidth=.75;
 for(let x=cx-halfW+14;x<cx+halfW;x+=13){ctx.beginPath();ctx.moveTo(x,cy-ry);ctx.lineTo(x,cy+ry);ctx.stroke();}
 for(const p of pins){const a=p.angle+phase,y=cy+Math.sin(a)*(ry-4),d=Math.cos(a),alpha=d>0?.35+d*.65:.12+(d+1)*.1;ctx.fillStyle='rgba(255,255,255,'+alpha.toFixed(2)+')';ctx.fillRect(p.x,y-1.5,2.5,3);}
 ctx.strokeStyle='rgba(255,255,255,.22)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(cx-halfW-12,cy);ctx.lineTo(cx+halfW+12,cy);ctx.stroke();
 ctx.strokeStyle='rgba(255,255,255,.46)';ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(cx-halfW,cy-ry);ctx.lineTo(cx+halfW,cy-ry);ctx.moveTo(cx-halfW,cy+ry);ctx.lineTo(cx+halfW,cy+ry);ctx.stroke();
 ctx.strokeStyle='rgba(255,255,255,.32)';ctx.beginPath();ctx.ellipse(cx-halfW,cy,rx,ry,0,0,Math.PI*2);ctx.stroke();ctx.beginPath();ctx.ellipse(cx+halfW,cy,rx,ry,0,0,Math.PI*2);ctx.stroke();
 if(!reduced.matches){phase+=0.008;requestAnimationFrame(drawCylinder);}
}
drawCylinder();`;

  const react = (shadcn: boolean) => {
    const btnTag = shadcn ? 'Button' : 'button';
    return `'use client';

import { useState, type CSSProperties } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
${shadcn ? "import { Button } from '@/components/ui/button';" : ''}

const tracks = ${JSON.stringify(tracks)};
const initialChannels = ${JSON.stringify(channels)};

export function FrostedGlassSoundModal() {
  const [open, setOpen] = useState(true);
  const [trackIndex, setTrackIndex] = useState(0);
  const [values, setValues] = useState<Record<string, number>>(() =>
    Object.fromEntries(initialChannels.map((c) => [c.id, c.value])),
  );
  const reduced = useReducedMotion();
  const track = tracks[trackIndex];

  return (
    <div
      className="relative grid h-[440px] w-full max-w-[360px] place-items-center overflow-hidden rounded-2xl bg-[#162221] p-4"
      style={{
        backgroundImage:
          'radial-gradient(circle at 22% 18%, rgba(45,96,74,0.88) 0%, transparent 44%), radial-gradient(circle at 78% 22%, rgba(36,74,68,0.84) 0%, transparent 46%), radial-gradient(circle at 82% 76%, rgba(196,118,58,0.82) 0%, transparent 40%), radial-gradient(circle at 18% 78%, rgba(164,96,52,0.72) 0%, transparent 42%)',
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && open) setOpen(false);
      }}
    >
      <AnimatePresence mode="wait">
        {open ? (
          <motion.section
            key="modal"
            role="dialog"
            aria-label="Sound settings"
            initial={reduced ? false : { opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: reduced ? 0 : 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-[308px] overflow-hidden rounded-[22px] border border-white/[0.24] bg-gradient-to-b from-white/[0.13] via-neutral-900/[0.38] to-neutral-950/[0.52] p-5 text-white/90 backdrop-blur-[24px] backdrop-saturate-[160%] shadow-[inset_0_1px_0_rgba(255,255,255,0.32),inset_0_-1px_0_rgba(255,255,255,0.06),0_28px_64px_rgba(0,0,0,0.52)]"
          >
            <div className="pointer-events-none absolute inset-x-0 top-0 h-22 rounded-t-[22px] bg-gradient-to-b from-white/[0.09] to-transparent" />
            <div className="relative flex items-center justify-between">
              <h2 className="text-[15px] font-medium tracking-[-0.01em] text-white/95">
                Sound settings
              </h2>
              <${btnTag}
                ${shadcn ? 'variant="ghost" size="icon"' : ''}
                type="button"
                aria-label="Close sound settings"
                onClick={() => setOpen(false)}
                className="flex h-7 w-7 items-center justify-center rounded-full text-white/65 transition hover:bg-white/10 hover:text-white"
              >
                ×
              </${btnTag}>
            </div>

            <div className="relative my-5 flex items-center justify-between px-1">
              <${btnTag}
                ${shadcn ? 'variant="ghost" size="icon"' : ''}
                type="button"
                aria-label="Previous track"
                onClick={() => setTrackIndex((i) => (i - 1 + tracks.length) % tracks.length)}
                className="flex h-7 w-7 items-center justify-center rounded-full text-white/55 transition hover:bg-white/10 hover:text-white"
              >
                ‹
              </${btnTag}>
              <div className="text-center">
                <div className="text-[14px] font-medium text-white/95">{track.title}</div>
                <div className="mt-0.5 text-[11px] text-white/50">{track.sub}</div>
              </div>
              <${btnTag}
                ${shadcn ? 'variant="ghost" size="icon"' : ''}
                type="button"
                aria-label="Next track"
                onClick={() => setTrackIndex((i) => (i + 1) % tracks.length)}
                className="flex h-7 w-7 items-center justify-center rounded-full text-white/55 transition hover:bg-white/10 hover:text-white"
              >
                ›
              </${btnTag}>
            </div>

            <div className="relative space-y-3.5">
              {initialChannels.map((channel) => {
                const value = values[channel.id];
                return (
                  <div key={channel.id} className="grid grid-cols-[54px_1fr_32px] items-center gap-2.5">
                    <label htmlFor={channel.id} className="text-[12px] text-white/65">
                      {channel.label}
                    </label>
                    <input
                      id={channel.id}
                      type="range"
                      min={0}
                      max={100}
                      value={value}
                      style={{ '--val': \`\${value}%\` } as CSSProperties}
                      onChange={(event) =>
                        setValues((prev) => ({ ...prev, [channel.id]: Number(event.target.value) }))
                      }
                      className="h-1 w-full cursor-pointer accent-white"
                    />
                    <span className="text-right text-[11px] tabular-nums text-white/55">
                      {value}%
                    </span>
                  </div>
                );
              })}
            </div>
          </motion.section>
        ) : (
          <motion.div
            key="trigger"
            initial={reduced ? false : { opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.95 }}
            transition={{ duration: reduced ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <${btnTag}
              ${shadcn ? 'variant="ghost"' : ''}
              type="button"
              onClick={() => setOpen(true)}
              className="rounded-full border border-white/[0.24] bg-neutral-900/45 px-4 py-2 text-[13px] font-medium text-white/90 backdrop-blur-xl backdrop-saturate-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_14px_32px_rgba(0,0,0,0.42)]"
            >
              Sound settings
            </${btnTag}>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}`;
  };

  const native = `import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useReducedMotion, useSharedValue, withTiming } from 'react-native-reanimated';

const tracks = ${JSON.stringify(tracks)};

export function FrostedGlassSoundModal() {
  const [open, setOpen] = useState(true);
  const [trackIndex, setTrackIndex] = useState(0);
  const progress = useSharedValue(1);
  const reduced = useReducedMotion();
  const track = tracks[trackIndex];

  const modalStyle = useAnimatedStyle(() => ({
    opacity: progress.value,
    transform: [{ translateY: (1 - progress.value) * 12 }, { scale: 0.96 + progress.value * 0.04 }],
  }));

  function toggle(next: boolean) {
    setOpen(next);
    progress.value = withTiming(next ? 1 : 0, {
      duration: reduced ? 0 : next ? 360 : 260,
      easing: Easing.bezier(0.22, 1, 0.36, 1),
    });
  }

  return (
    <View style={{ width: '100%', maxWidth: 360, height: 440, borderRadius: 16, backgroundColor: '#162221', alignItems: 'center', justifyContent: 'center', padding: 18 }}>
      {!open && (
        <Pressable accessibilityRole="button" onPress={() => toggle(true)} style={{ paddingHorizontal: 18, paddingVertical: 10, borderRadius: 999, borderWidth: 1, borderColor: 'rgba(255,255,255,0.24)', backgroundColor: 'rgba(20,24,24,0.65)' }}>
          <Text style={{ color: 'rgba(255,255,255,0.92)', fontSize: 13, fontWeight: '500' }}>Sound settings</Text>
        </Pressable>
      )}
      <Animated.View pointerEvents={open ? 'auto' : 'none'} style={[{ position: 'absolute', width: 308, borderRadius: 22, padding: 20, borderWidth: 1, borderColor: 'rgba(255,255,255,0.24)', backgroundColor: 'rgba(24,28,28,0.72)' }, modalStyle]}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <Text style={{ color: 'rgba(255,255,255,0.96)', fontSize: 15, fontWeight: '500' }}>Sound settings</Text>
          <Pressable accessibilityRole="button" accessibilityLabel="Close sound settings" onPress={() => toggle(false)} style={{ width: 28, height: 28, alignItems: 'center', justifyContent: 'center' }}>
            <Text style={{ color: 'rgba(255,255,255,0.7)', fontSize: 18 }}>×</Text>
          </Pressable>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginVertical: 20 }}>
          <Pressable accessibilityRole="button" accessibilityLabel="Previous track" onPress={() => setTrackIndex((i) => (i - 1 + tracks.length) % tracks.length)}>
            <Text style={{ color: 'rgba(255,255,255,0.65)', fontSize: 18 }}>‹</Text>
          </Pressable>
          <View style={{ alignItems: 'center' }}>
            <Text style={{ color: 'rgba(255,255,255,0.95)', fontSize: 14, fontWeight: '500' }}>{track.title}</Text>
            <Text style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11, marginTop: 2 }}>{track.sub}</Text>
          </View>
          <Pressable accessibilityRole="button" accessibilityLabel="Next track" onPress={() => setTrackIndex((i) => (i + 1) % tracks.length)}>
            <Text style={{ color: 'rgba(255,255,255,0.65)', fontSize: 18 }}>›</Text>
          </Pressable>
        </View>
      </Animated.View>
    </View>
  );
}`;

  return {
    'html-css': htmlExample(markup, css, script),
    scss: css,
    shadcn: react(true),
    'react-motion': react(false),
    'react-native': native,
  };
}
