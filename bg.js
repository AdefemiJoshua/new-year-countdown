// Background slideshow. Photos from Wikimedia Commons, CC BY-SA 4.0.
(() => {
  const base = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/';
  const photos = [
    base + '1/13/Transcorp_Hilton_Abuja.jpg/1280px-Transcorp_Hilton_Abuja.jpg',
    base + '5/5f/Transcorp_Hilton_Abuja_15.jpg/1280px-Transcorp_Hilton_Abuja_15.jpg',
    base + '6/68/Transcorp_Hilton_Abuja_10.jpg/1280px-Transcorp_Hilton_Abuja_10.jpg',
    'https://upload.wikimedia.org/wikipedia/commons/c/ca/Transcorp_Hilton%2C_Abuja.jpg'
  ];

  const layers = photos.map((url, i) => {
    const d = document.createElement('div');
    d.style.cssText = 'position:fixed;inset:0;z-index:-1;background-size:cover;background-position:center;transition:opacity 2s';
    d.style.backgroundImage = 'linear-gradient(rgba(11,13,31,.62),rgba(11,13,31,.72)),url("' + url + '")';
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
  credit.innerHTML = 'Transcorp Hilton Abuja photos by Jummy001 and Kaizenify, ' +
    '<a style="color:inherit" href="https://commons.wikimedia.org/w/index.php?search=Transcorp+Hilton+Abuja">Wikimedia Commons</a>, ' +
    '<a style="color:inherit" href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> (darkened).';
  document.body.appendChild(credit);
})();
