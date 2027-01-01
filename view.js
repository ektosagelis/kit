// Βέλη για τη λωρίδα και μεγάλη προβολή σελίδας. Χωρίς JavaScript, οι σελίδες ανοίγουν σαν εικόνες.
{
  const strip = document.querySelector('.strip');
  const links = [...strip.querySelectorAll('a')];
  const [back, fwd] = document.querySelectorAll('.arrows button');
  const move = d => strip.scrollBy({ left: d * strip.clientWidth * .7, behavior: 'smooth' });
  back.onclick = () => move(-1);
  fwd.onclick = () => move(1);

  if (window.HTMLDialogElement) {
    const box = document.createElement('dialog');
    box.innerHTML = '<div><button type="button" aria-label="Προηγούμενη σελίδα">←</button><button type="button" aria-label="Επόμενη σελίδα">→</button><button type="button" aria-label="Κλείσιμο">✕</button></div><img alt="">';
    document.body.append(box);
    const img = box.querySelector('img');
    const [prev, next, close] = box.querySelectorAll('button');
    let at = 0;
    const show = i => {
      at = (i + links.length) % links.length;
      img.src = links[at].href;
      img.alt = links[at].querySelector('img').alt;
      box.scrollTop = 0;
    };
    links.forEach((a, i) => a.onclick = e => { e.preventDefault(); show(i); box.showModal(); });
    prev.onclick = () => show(at - 1);
    next.onclick = () => show(at + 1);
    close.onclick = () => box.close();
    box.onclick = e => { if (e.target === box) box.close(); };
    box.onkeydown = e => { if (e.key === 'ArrowLeft') show(at - 1); if (e.key === 'ArrowRight') show(at + 1); };
  }
}
