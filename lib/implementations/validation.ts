import type { CodeTarget } from '../blueprints';
import { htmlExample } from './source';

export const validationCss = `.validation-form { display:grid;gap:8px;max-width:320px;font:14px system-ui;color:var(--stage-ink,var(--ink,#252b34)); }
.validation-form input { min-height:44px;padding:10px 12px;box-sizing:border-box; }
.validation-form button { display:inline-flex;align-items:center;justify-content:space-between;gap:28px;justify-self:start;min-height:44px;padding:0 16px 0 18px;border:0;border-radius:999px;background:var(--stage-ink,var(--ink,#252b34));color:var(--stage-bg,var(--bg,#f8f9fb));font:500 13px/1 system-ui;cursor:pointer; }
.validation-form button svg { width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;transition:transform 180ms cubic-bezier(.22,1,.36,1); }
.validation-form button:hover svg { transform:translateX(3px); }
.validation-form button:active svg { transform:translateX(1px); }
.validation-form button:focus-visible { outline:2px solid var(--stage-link,var(--brand-deep,#175bc5));outline-offset:3px; }
.validation-form input { border:1px solid #68778c;border-radius:4px; }
.validation-form input[aria-invalid='true'] { border-color:#b42318; }
.validation-message { min-height:20px;margin:0;color:#b42318; }
@media(prefers-reduced-motion:reduce) { .validation-form input { animation:none; } .validation-form button svg { transition:none; } }`;

export function validationCode(): Record<CodeTarget, string> {
  const css = validationCss;
  const react = (shadcn: boolean) => `'use client';
import {useId,useState} from 'react';
import {motion,useAnimationControls,useReducedMotion} from 'motion/react';
${shadcn ? "import {Button} from '@/components/ui/button';" : ''}
export function ValidationShake(){
 const id=useId();const [error,setError]=useState(false);const [status,setStatus]=useState('');const controls=useAnimationControls();const reduced=useReducedMotion();
 return <form className="validation-form" noValidate onSubmit={event=>{event.preventDefault();const input=event.currentTarget.elements.namedItem('email') as HTMLInputElement;const valid=input.validity.valid;setError(!valid);setStatus(valid?'Email format accepted.':'');controls.stop();if(!valid){input.focus();void controls.start({x:reduced?0:[0,-6,5,-3,2,0],transition:{duration:reduced?0:.32}});}}} style={{display:'grid',gap:8,maxWidth:320}}>
  <style>{${JSON.stringify(validationCss)}}</style>
  <label htmlFor={id}>Email</label><motion.input id={id} name="email" type="email" required autoComplete="email" aria-invalid={error} aria-describedby={id+'-error'} animate={controls} onChange={()=>{setError(false);setStatus('');}} style={{minHeight:44,padding:'8px 12px',border:'1px solid '+(error?'#b42318':'#68778c'),borderRadius:4}}/>
  <p id={id+'-error'} role="alert" style={{minHeight:20,margin:0,color:'#b42318'}}>{error?'Enter a valid email address.':''}</p>
  <${shadcn ? 'Button' : 'button'} type="submit">Check email<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-5-5 5 5-5 5"/></svg></${shadcn ? 'Button' : 'button'}><p role="status">{status}</p>
 </form>;
}`;
  return {
    'html-css': htmlExample(
      '<form class="validation-form" novalidate><label for="email">Email</label><input id="email" name="email" type="email" autocomplete="email" required aria-describedby="email-error"><p id="email-error" class="validation-message" role="alert"></p><button type="submit">Check email<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-5-5 5 5-5 5"/></svg></button><p class="validation-status" role="status"></p></form>',
      css,
      `const form=document.querySelector('.validation-form');const input=form.querySelector('input');const error=form.querySelector('.validation-message');const status=form.querySelector('.validation-status');let animation;
input.addEventListener('input',()=>{input.removeAttribute('aria-invalid');error.textContent='';status.textContent='';});
form.addEventListener('submit',event=>{event.preventDefault();animation?.cancel();const valid=input.validity.valid;input.setAttribute('aria-invalid',String(!valid));error.textContent=valid?'':'Enter a valid email address.';status.textContent=valid?'Email format accepted.':'';if(!valid){input.focus();if(!matchMedia('(prefers-reduced-motion:reduce)').matches)animation=input.animate([0,-6,5,-3,2,0].map(x=>({transform:'translateX('+x+'px)'})),{duration:320});}});`,
    ),
    scss: css,
    shadcn: react(true),
    'react-motion': react(false),
    'react-native': `import {useRef,useState} from 'react';
import {Pressable,Text,TextInput,View} from 'react-native';
import Animated,{cancelAnimation,useAnimatedStyle,useReducedMotion,useSharedValue,withSequence,withTiming} from 'react-native-reanimated';
export function ValidationShake(){
 const [email,setEmail]=useState('');const [error,setError]=useState(false);const [status,setStatus]=useState('');const input=useRef<TextInput>(null);const x=useSharedValue(0);const reduced=useReducedMotion();const style=useAnimatedStyle(()=>({transform:[{translateX:x.value}]}));
 function validate(){const valid=/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email);setError(!valid);setStatus(valid?'Email format accepted.':'');cancelAnimation(x);x.value=0;if(!valid){input.current?.focus();if(!reduced)x.value=withSequence(...[-6,5,-3,2,0].map(value=>withTiming(value,{duration:64})));}}
 return <View style={{gap:8,maxWidth:320}}><Text>Email</Text><Animated.View style={style}><TextInput ref={input} accessibilityLabel="Email" accessibilityHint={error?'Enter a valid email address.':undefined} value={email} onChangeText={value=>{setEmail(value);setError(false);setStatus('');}} keyboardType="email-address" autoCapitalize="none" autoComplete="email" onSubmitEditing={validate} style={{minHeight:44,borderWidth:1,borderColor:error?'#b42318':'#68778c',padding:12,borderRadius:4}}/></Animated.View><Text accessibilityLiveRegion="polite" style={{color:'#b42318',minHeight:20}}>{error?'Enter a valid email address.':''}</Text><Pressable accessibilityRole="button" accessibilityLabel="Check email" onPress={validate} style={{alignSelf:'flex-start',flexDirection:'row',alignItems:'center',gap:28,minHeight:44,paddingHorizontal:18,borderRadius:22,backgroundColor:'#252b34'}}><Text style={{color:'#f8f9fb',fontSize:13,fontWeight:'500'}}>Check email</Text><Text accessible={false} style={{color:'#f8f9fb',fontSize:20}}>→</Text></Pressable><Text accessibilityLiveRegion="polite">{status}</Text></View>;
}`,
  };
}
