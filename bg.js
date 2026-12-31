// Background slideshow. Photo licences are credited in the small line at the bottom.
(() => {
const base = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/';
const photos = [
'https://live.staticflickr.com/3151/2995154696_71371eccd2_b.jpg',
'https://live.staticflickr.com/3005/2995154324_e6a5299eef_b.jpg',
base + '1/13/Transcorp_Hilton_Abuja.jpg/1280px-Transcorp_Hilton_Abuja.jpg',
base + '5/5f/Transcorp_Hilton_Abuja_15.jpg/1280px-Transcorp_Hilton_Abuja_15.jpg',
base + '6/68/Transcorp_Hilton_Abuja_10.jpg/1280px-Transcorp_Hilton_Abuja_10.jpg',
'https://upload.wikimedia.org/wikipedia/commons/c/ca/Transcorp_Hilton%2C_Abuja.jpg'
];
const layers = photos.map((url, i) => {
const d = document.createElement('div');
// the pool and lounge photos are dim already, so they get a lighter tint
const tint = i < 2 ? 'rgba(11,13,31,.25),rgba(11,13,31,.4)' : 'rgba(11,13,31,.62),rgba(11,13,31,.72)';
d.style.cssText = 'position:fixed;inset:0;z-index:-1;background-size:cover;background-position:center;transition:opacity 2s';
if (i === 0) d.style.backgroundPosition = '30% center';
d.style.backgroundImage = 'linear-gradient(' + tint + '),url("' + url + '")';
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
// leave room for the credit line so the page does not scroll
main.style.minHeight = 'calc(100vh - 44px)';
const hotel = document.createElement('h2');
hotel.textContent = 'TRANSCORP HILTON ABUJA';
hotel.style.cssText = 'font-size:clamp(1.5rem,7.5vw,3.2rem);font-weight:800;letter-spacing:.08em;line-height:1.25;color:#ffc94d;margin-top:12px;text-shadow:0 2px 12px #000';
main.appendChild(hotel);

const link = (href, text) => '<a style="color:inherit" href="' + href + '">' + text + '</a>';
const credit = document.createElement('p');
credit.style.cssText = 'font-size:.6rem;line-height:14px;padding:0 8px 8px;color:#a6a9c8;position:relative;z-index:3';
credit.innerHTML = 'Photos: ' + link('https://www.flickr.com/photos/markhillary/2995154696/', 'pool') + ', ' + link('https://www.flickr.com/photos/markhillary/2995154324/', 'lounge') + ' by Mark Hillary (' + link('https://creativecommons.org/licenses/by/2.0/', 'CC BY 2.0') + '); others by Jummy001, Kaizenify, ' + link('https://commons.wikimedia.org/w/index.php?search=Transcorp+Hilton+Abuja', 'Wikimedia') + ' (' + link('https://creativecommons.org/licenses/by-sa/4.0/', 'CC BY-SA 4.0') + '). Darkened and cropped.';
document.body.appendChild(credit);
})();
