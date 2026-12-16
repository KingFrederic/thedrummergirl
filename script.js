const photos = [
  {src:'public/testimony-sticks.png', title:'The drummer girl', type:'live', tag:'LIVE SET'},
  {src:'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=800&q=85', title:'After dark', type:'club', tag:'CLUB NIGHT'},
  {src:'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=800&q=85', title:'Main stage energy', type:'live', tag:'LIVE SET'},
  {src:'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=800&q=85', title:'One more song', type:'celebration', tag:'CELEBRATION'},
  {src:'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=85', title:'The room is moving', type:'club', tag:'CLUB NIGHT'},
  {src:'https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=800&q=85', title:'Crowd goes wild', type:'live', tag:'LIVE SET'},
  {src:'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=800&q=85', title:'Dance floor stories', type:'celebration', tag:'CELEBRATION'},
  {src:'https://images.unsplash.com/photo-1501612780327-45045538702b?auto=format&fit=crop&w=800&q=85', title:'Night shift', type:'club', tag:'CLUB NIGHT'},
  {src:'https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?auto=format&fit=crop&w=800&q=85', title:'Feel every beat', type:'live', tag:'LIVE SET'},
  {src:'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?auto=format&fit=crop&w=800&q=85', title:'Lights up, sticks up', type:'club', tag:'CLUB NIGHT'},
  {src:'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=800&q=85', title:'Made for the moment', type:'live', tag:'LIVE SET'},
  {src:'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=800&q=85', title:'A little louder', type:'club', tag:'CLUB NIGHT'},
  {src:'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=800&q=85', title:'All the way live', type:'live', tag:'LIVE SET'},
  {src:'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=800&q=85', title:'Every eye on stage', type:'celebration', tag:'CELEBRATION'},
  {src:'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&w=800&q=85', title:'This is the feeling', type:'club', tag:'CLUB NIGHT'},
  {src:'https://images.unsplash.com/photo-1468359601543-843bfaef291a?auto=format&fit=crop&w=800&q=85', title:'Golden hour groove', type:'celebration', tag:'CELEBRATION'},
  {src:'https://images.unsplash.com/photo-1505236858219-8359eb29e329?auto=format&fit=crop&w=800&q=85', title:'Turn it all the way up', type:'live', tag:'LIVE SET'},
  {src:'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=800&q=85', title:'The good kind of loud', type:'celebration', tag:'CELEBRATION'},
  {src:'https://images.unsplash.com/photo-1492681290082-e932832941e6?auto=format&fit=crop&w=800&q=85', title:'A night to remember', type:'club', tag:'CLUB NIGHT'},
  {src:'https://images.unsplash.com/photo-1507504031003-b417219a0fde?auto=format&fit=crop&w=800&q=85', title:'Let the rhythm lead', type:'celebration', tag:'CELEBRATION'}
];
const grid = document.querySelector('#gallery-grid');
const buttons = document.querySelectorAll('.filter');
function renderGallery(filter='all') {
  const visible = photos.filter(photo => filter === 'all' || photo.type === filter);
  grid.innerHTML = visible.map((photo, index) => `<article class="gallery-card"><img src="${photo.src}" alt="${photo.title} — Testimony Sticks at a Lagos event" loading="lazy" /><span class="tile-index">TS — ${String(photos.indexOf(photo)+1).padStart(2,'0')}</span><span class="tile-category">${photo.tag}</span><h3 class="tile-title">${photo.title}</h3><span class="tile-location">LAGOS, NIGERIA</span></article>`).join('');
  document.querySelector('.count-number').textContent = String(visible.length).padStart(2,'0');
}
renderGallery();
buttons.forEach(button => button.addEventListener('click', () => {
  buttons.forEach(item => item.classList.remove('active'));
  button.classList.add('active');
  renderGallery(button.dataset.filter);
}));
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!open));
  nav.classList.toggle('open', !open);
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));
