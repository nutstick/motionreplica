(async()=>{
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const assert=(v,m)=>{if(!v)throw Error(m)};
document.querySelector('button[aria-label="Reset demo"]')?.click();
await wait(250);
const doc=()=>document.querySelector('iframe').contentDocument;
assert(doc().querySelector('.count__current').textContent==='12','initial 12');
const play=[...document.querySelectorAll('button')].find(b=>/^(Play|Replay)$/.test(b.getAttribute('aria-label')||''));
assert(play,'play control');play.click();await wait(450);
assert(doc().querySelector('.count__current').textContent==='13','first replay must show 13');
assert(doc().querySelector('.count__old').textContent==='12','old digit 12');
doc().querySelector('.count-control').click();await wait(350);
assert(doc().querySelector('.count__current').textContent==='13','replay must not increment live counter');
doc().querySelector('.count-control').click();await wait(350);
assert(doc().querySelector('.count__current').textContent==='14','second real click 14');
play.click();await wait(400);
assert(doc().querySelector('.count__current').textContent==='13','representative replay remains 12 to 13');
doc().querySelector('.count-control').click();await wait(350);
assert(doc().querySelector('.count__current').textContent==='15','live state restored after replay');
return 'Passed: fresh replay 12→13, live increments, replay restores live state';
})()
