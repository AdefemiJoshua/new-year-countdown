// Background slideshow and hotel write-up. Licences are credited at the bottom of the page.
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
document.querySelector('main').style.textShadow = '0 1px 6px #000';

const link = (href, text) => '<a style="color:inherit" href="' + href + '">' + text + '</a>';
const figure = (id, src, caption) => '<figure style="margin:18px 0"><a href="https://www.flickr.com/photos/mifl68/' + id + '/"><img loading="lazy" style="width:100%;height:auto;border-radius:10px" src="' + src + '" alt="' + caption + '"></a><figcaption style="font-size:.75rem;color:#a6a9c8">' + caption + ' Photo: Simon Jones, 2008, ' + link('https://creativecommons.org/licenses/by-nc-nd/2.0/', 'CC BY-NC-ND 2.0') + '</figcaption></figure>';
const about = document.createElement('section');
about.style.cssText = 'position:relative;max-width:640px;margin:0 auto 24px;padding:24px 20px;background:rgba(11,13,31,.88);border-radius:14px;text-align:left;line-height:1.65';
about.innerHTML = '<h2 style="color:#ffc94d;margin-bottom:12px">Transcorp Hilton</h2>' +
'<p style="margin-bottom:12px">Transcorp Hilton Abuja is one of the best-known addresses in Nigeria\'s capital. It welcomed its first guest on 21 April 1987 as the Nicon Hilton, and sits on Aguiyi Ironsi Street in Maitama.</p>' +
'<p style="margin-bottom:12px">With more than 600 rooms, swimming pools, tennis courts, a fitness centre, restaurants, bars and large event halls, it serves business travellers and families alike.</p>' +
'<p>Over the years it has hosted major gatherings, including ECOWAS, Commonwealth and World Economic Forum meetings. For many people, it is a landmark of Abuja itself.</p>' +
figure('2406241258', 'https://live.staticflickr.com/2330/2406241258_b101f1d8a6_b.jpg', 'View from the Hilton towards the hills.') +
figure('2405408145', 'https://live.staticflickr.com/2283/2405408145_3d72ccc313_b.jpg', 'View from the Hilton across the city.');
document.body.appendChild(about);

const credit = document.createElement('p');
credit.style.cssText = 'font-size:.7rem;padding:0 16px 16px;color:#d5d7ee;position:relative;z-index:3';
credit.innerHTML = 'Background photos: ' + link('https://www.flickr.com/photos/markhillary/2995154696/', 'pool') + ' and ' + link('https://www.flickr.com/photos/markhillary/2995154324/', 'piano lounge bar') + ' by Mark Hillary, ' + link('https://creativecommons.org/licenses/by/2.0/', 'CC BY 2.0') + '. Others by Jummy001 and Kaizenify, ' + link('https://commons.wikimedia.org/w/index.php?search=Transcorp+Hilton+Abuja', 'Wikimedia Commons') + ', ' + link('https://creativecommons.org/licenses/by-sa/4.0/', 'CC BY-SA 4.0') + '. Backgrounds are darkened and cropped to fit.';
document.body.appendChild(credit);
})();
