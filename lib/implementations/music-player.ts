import type { CodeTarget } from '../blueprints';
import { htmlExample } from './source';

export const playerCss = `.hero-player,.hero-player * { box-sizing:border-box; }
.hero-player { position:relative; width:280px; height:76px; overflow:hidden; border:1px solid var(--stage-grid,var(--line,#cbd0d7)); border-radius:16px; background:var(--stage-bg,var(--bg,#fafafa)); color:var(--stage-ink,var(--ink,#252b34)); font:14px/1.4 system-ui; transition:height 500ms cubic-bezier(.22,1,.36,1); }
.hero-player[data-expanded="true"] { height:340px; }
.player-art { position:absolute; left:14px; top:14px; width:160px; height:160px; border-radius:12px; background:#185bcc; color:white; transform-origin:top left; transform:scale(.3); transition:transform 500ms cubic-bezier(.22,1,.36,1); display:grid; place-items:center; overflow:hidden; }
.player-art::before { content:''; width:108px; height:108px; border:18px solid #ffffffc9; border-radius:50%; }
.player-art::after { content:''; position:absolute; width:14px; height:14px; border-radius:50%; background:white; }
.hero-player[data-expanded="true"] .player-art { transform:translate(45px,10px) scale(1); }
.player-title { position:absolute; top:17px; left:76px; transition:transform 500ms cubic-bezier(.22,1,.36,1); }
.player-title strong,.player-title small { display:block; }
.player-title small { color:var(--stage-muted,var(--muted,#596170)); font-size:12px; margin-top:3px; }
.hero-player[data-expanded="true"] .player-title { transform:translate(-52px,183px); }
.player-expand { position:absolute; right:8px; top:15px; width:44px; height:44px; border:0; background:transparent; color:inherit; border-radius:8px; cursor:pointer; }
.player-expand svg { width:18px; height:18px; fill:none; stroke:currentColor; stroke-width:1.8; transition:transform 500ms cubic-bezier(.22,1,.36,1); }
.hero-player[data-expanded="true"] .player-expand svg { transform:rotate(180deg); }
.player-details { position:absolute; top:258px; left:24px; right:24px; opacity:0; transform:translateY(12px); transition:opacity 180ms ease-out,transform 300ms cubic-bezier(.22,1,.36,1); }
.hero-player[data-expanded="true"] .player-details { opacity:1; transform:none; transition-delay:150ms; }
.player-progress { height:3px; background:var(--stage-grid,var(--line,#cbd0d7)); border-radius:2px; }
.player-progress i { display:block; width:38%; height:100%; background:var(--stage-link,var(--brand-deep,#185bcc)); }
.player-times { display:flex; justify-content:space-between; font-size:11px; margin-top:7px; color:var(--stage-muted,var(--muted,#596170)); font-variant-numeric:tabular-nums; }
.player-caption { text-align:center; font-size:12px; margin-top:10px; }
.player-expand:hover { background:color-mix(in srgb,currentColor 8%,transparent); }
.player-expand:focus-visible { outline:2px solid var(--stage-link,var(--brand-deep,#185bcc)); outline-offset:-2px; }
@media (prefers-reduced-motion:reduce) { .hero-player,.hero-player * { transition:none !important; } }`;

export const playerMarkup = `<div class="hero-player" data-expanded="false">
  <div class="player-art" role="img" aria-label="Blue record artwork for Slow Orbit"></div>
  <div class="player-title"><strong>Slow Orbit</strong><small>Studio North</small></div>
  <button class="player-expand" type="button" aria-expanded="false" aria-label="Expand player"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 14 6-6 6 6"/></svg></button>
  <div class="player-details" aria-hidden="true"><div class="player-progress"><i></i></div><div class="player-times"><span>1:24</span><span>3:42</span></div><div class="player-caption">Now playing · Slow Orbit</div></div>
</div>`;

export function playerCode(): Record<CodeTarget, string> {
  const script = `const player = document.querySelector('.hero-player');
const button = player.querySelector('.player-expand');
const details = player.querySelector('.player-details');
function setExpanded(expanded) {
  player.dataset.expanded = String(expanded);
  button.setAttribute('aria-expanded', String(expanded));
  button.setAttribute('aria-label', expanded ? 'Collapse player' : 'Expand player');
  details.setAttribute('aria-hidden', String(!expanded));
}
button.addEventListener('click', () => setExpanded(player.dataset.expanded !== 'true'));
player.addEventListener('keydown', event => { if (event.key === 'Escape') setExpanded(false); });`;
  const react = (shadcn: boolean) => `'use client';
import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
${shadcn ? "import { Button } from '@/components/ui/button';" : ''}

export function MusicPlayerHero() {
  const [expanded, setExpanded] = useState(false);
  const reduced = useReducedMotion();
  const transition = { duration: reduced ? 0 : .5, ease: [.22,1,.36,1] as const };
  return <motion.div className="hero-player" initial={false} animate={{ height: expanded ? 340 : 76 }} transition={transition} style={{ transition: 'none' }} onKeyDown={event => { if (event.key === 'Escape') setExpanded(false); }}>
    <style>{${JSON.stringify(playerCss)}}</style>
    <motion.div className="player-art" role="img" aria-label="Blue record artwork for Slow Orbit" initial={false} animate={{ x: expanded ? 45 : 0, y: expanded ? 10 : 0, scale: expanded ? 1 : .3 }} transition={transition} style={{ transition: 'none' }} />
    <motion.div className="player-title" initial={false} animate={{ x: expanded ? -52 : 0, y: expanded ? 183 : 0 }} transition={transition} style={{ transition:'none' }}><strong>Slow Orbit</strong><small>Studio North</small></motion.div>
    <${shadcn ? 'Button' : 'button'} type="button" className="player-expand" aria-expanded={expanded} aria-label={expanded ? 'Collapse player' : 'Expand player'} onClick={() => setExpanded(value => !value)}><motion.svg viewBox="0 0 24 24" aria-hidden="true" animate={{ rotate: expanded ? 180 : 0 }} transition={transition} style={{ transition:'none' }}><path d="m6 14 6-6 6 6"/></motion.svg></${shadcn ? 'Button' : 'button'}>
    <motion.div className="player-details" aria-hidden={!expanded} initial={false} animate={{ opacity: expanded ? 1 : 0, y: expanded ? 0 : 12 }} transition={{ duration: reduced ? 0 : .18, delay: reduced || !expanded ? 0 : .15 }} style={{ transition:'none' }}><div className="player-progress"><i/></div><div className="player-times"><span>1:24</span><span>3:42</span></div><div className="player-caption">Now playing · Slow Orbit</div></motion.div>
  </motion.div>;
}`;
  return {
    'html-css': htmlExample(playerMarkup, playerCss, script),
    scss: playerCss,
    'react-motion': react(false), shadcn: react(true),
    'react-native': `import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useReducedMotion, useSharedValue, withTiming } from 'react-native-reanimated';

export function MusicPlayerHero() {
  const [expanded, setExpanded] = useState(false);
  const reduced = useReducedMotion();
  const progress = useSharedValue(0);
  const shell = useAnimatedStyle(() => ({ height: 76 + 264 * progress.value }));
  const artwork = useAnimatedStyle(() => ({ width:48 + 112 * progress.value, height:48 + 112 * progress.value, left:14 + 45 * progress.value, top:14 + 10 * progress.value }));
  const title = useAnimatedStyle(() => ({ transform:[{translateX:-52 * progress.value},{translateY:183 * progress.value}] }));
  const details = useAnimatedStyle(() => ({ opacity:progress.value, transform:[{translateY:12 * (1-progress.value)}] }));
  function toggle() {
    setExpanded(!expanded);
    progress.value = withTiming(expanded ? 0 : 1, {duration:reduced ? 0 : 500, easing:Easing.bezier(.22,1,.36,1)});
  }
  return <Animated.View style={[{width:280, borderRadius:16, borderWidth:1, borderColor:'#cbd0d7', backgroundColor:'#fafafa', overflow:'hidden'},shell]}>
    <Animated.View accessible accessibilityRole="image" accessibilityLabel="Blue record artwork for Slow Orbit" style={[{position:'absolute',borderRadius:12,backgroundColor:'#185bcc',alignItems:'center',justifyContent:'center'},artwork]}><View style={{width:'68%',height:'68%',borderRadius:80,borderWidth:6,borderColor:'white'}}/></Animated.View>
    <Animated.View style={[{position:'absolute',top:17,left:76},title]}><Text style={{color:'#252b34',fontWeight:'600'}}>Slow Orbit</Text><Text style={{color:'#596170',fontSize:12}}>Studio North</Text></Animated.View>
    <Pressable onPress={toggle} accessibilityRole="button" accessibilityState={{expanded}} accessibilityLabel={expanded ? 'Collapse player' : 'Expand player'} style={{position:'absolute',right:8,top:15,width:44,height:44,alignItems:'center',justifyContent:'center'}}><Text style={{fontSize:24,color:'#252b34'}}>{expanded ? '⌄' : '⌃'}</Text></Pressable>
    <Animated.View accessibilityElementsHidden={!expanded} importantForAccessibility={expanded ? 'auto' : 'no-hide-descendants'} style={[{position:'absolute',top:258,left:24,right:24},details]}><View style={{height:3,backgroundColor:'#cbd0d7'}}><View style={{width:'38%',height:3,backgroundColor:'#185bcc'}}/></View><View style={{flexDirection:'row',justifyContent:'space-between',marginTop:7}}><Text style={{color:'#596170'}}>1:24</Text><Text style={{color:'#596170'}}>3:42</Text></View><Text style={{textAlign:'center',marginTop:10,color:'#252b34'}}>Now playing · Slow Orbit</Text></Animated.View>
  </Animated.View>;
}`,
  };
}
