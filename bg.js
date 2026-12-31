// Background slideshow. Photos: Wikimedia Commons (CC BY-SA 4.0) and Flickr (CC BY 2.0).
(() => {
  const base = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/';
  const photos = [
    'https://live.staticflickr.com/3151/2995154696_71371eccd2_b.jpg',
    base + '1/13/Transcorp_Hilton_Abuja.jpg/1280px-Transcorp_Hilton_Abuja.jpg',
    base + '5/5f/Transcorp_Hilton_Abuja_15.jpg/1280px-Transcorp_Hilton_Abuja_15.jpg',
    base + '6/68/Transcorp_Hilton_Abuja_10.jpg/1280px-Transcorp_Hilton_Abuja_10.jpg',
    'https://upload.wikimedia.org/wikipedia/commons/c/ca/Transcorp_Hilton%2C_Abuja.jpg'
  ];

  const layers = photos.map((url, i) => {
    const d = document.createElement('div');
    // the pool photo is a night shot, so it gets a much lighter tint
    const tint = i === 0 ? 'rgba(11,13,31,.25),rgba(11,13,31,.35)' : 'rgba(11,13,31,.62),rgba(11,13,31,.72)';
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

  const credit = document.createElement('p');
  credit.style.cssText = 'font-size:.7rem;padding:0 16px 16px;color:#d5d7ee;position:relative;z-index:3';
  const link = (href, text) => '<a style="color:inherit" href="' + href + '">' + text + '</a>';
  credit.innerHTML = 'Pool photo: ' +
    link('https://www.flickr.com/photos/markhillary/2995154696/', '"At the Hilton hotel Abuja" by Mark Hillary') + ', ' +
    link('https://creativecommons.org/licenses/by/2.0/', 'CC BY 2.0') + '. Other photos by Jummy001 and Kaizenify, ' +
    link('https://commons.wikimedia.org/w/index.php?search=Transcorp+Hilton+Abuja', 'Wikimedia Commons') + ', ' +
    link('https://creativecommons.org/licenses/by-sa/4.0/', 'CC BY-SA 4.0') + '. All darkened and cropped to fit.';
  document.body.appendChild(credit);
})();
