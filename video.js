// At midnight, play the Happy New Year video (Fireworks.mp4) full screen.
// If the file is missing, the drawn fireworks carry on as before.
(() => {
const v = document.createElement('video');
v.loop = true;
v.playsInline = true;
v.preload = 'auto';
v.src = 'Fireworks.mp4';
v.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;object-fit:contain;background:#000;z-index:5;display:none';
const hint = document.createElement('p');
hint.textContent = 'Tap for sound';
hint.style.cssText = 'position:fixed;left:0;right:0;bottom:40px;z-index:6;color:#fff;font-weight:700;text-shadow:0 1px 6px #000;display:none';
document.body.append(v, hint);
let on = false, tapped = false;
// load the whole file early so it starts on time
fetch('Fireworks.mp4').then(r => r.ok ? r.blob() : Promise.reject()).then(b => {
if (!on) v.src = URL.createObjectURL(b);
}).catch(() => {});
const start = () => {
v.muted = false; // try with sound first; muted only if the browser refuses
v.play().catch(() => { v.muted = true; v.play().catch(() => {}); });
};
v.addEventListener('playing', () => {
if (!on) return;
v.style.display = 'block';
document.getElementById('fx').style.display = 'none';
if (audio) audio.suspend();
hint.style.display = v.muted ? 'block' : 'none';
});
addEventListener('pointerdown', () => {
tapped = true;
if (on) { v.muted = false; v.play().catch(() => {}); hint.style.display = 'none'; }
else { v.muted = false; v.play().catch(() => {}); v.pause(); } // lets sound start by itself at 12
});
setInterval(() => {
if (on || !party) return; // after midnight, keep looping until the page is closed
on = party;
if (on) { v.currentTime = 0; start(); return; }
v.pause();
v.style.display = hint.style.display = 'none';
document.getElementById('fx').style.display = '';
}, 200);
})();
