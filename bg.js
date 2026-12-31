// Background slideshow using our own Transcorp Hilton pictures.
(() => {
const photos = [2, 1, 11, 4, 12, 5, 3, 6, 8, 7].map(n => 'slide' + n + '.jpg');
const layers = photos.map((url, i) => {
const d = document.createElement('div');
d.style.cssText = 'position:fixed;inset:0;z-index:-1;background-size:cover;background-position:center;transition:opacity 2s';
d.style.backgroundImage = 'linear-gradient(rgba(11,13,31,.45),rgba(11,13,31,.6)),url("' + url + '")';
d.style.opacity = i === 0 ? 1 : 0;
document.body.appendChild(d);
return d;
});
let current = 0;
setInterval(() => {
layers[current].style.opacity = 0;
current = (current + 1) % layers.length;
layers[current].style.opacity = 1;
}, 8000);
const main = document.querySelector('main');
main.style.textShadow = '0 1px 6px #000';
const hotel = document.createElement('h2');
hotel.textContent = 'TRANSCORP HILTON ABUJA';
hotel.style.cssText = 'font-size:clamp(1.5rem,7.5vw,3.2rem);font-weight:800;letter-spacing:.08em;line-height:1.25;color:#ffc94d;margin-top:12px;text-shadow:0 2px 12px #000';
main.appendChild(hotel);
})();
