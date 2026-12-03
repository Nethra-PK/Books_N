const cartCount=document.getElementById('cartCount');
const toast=document.getElementById('toast');
let cart=0,toastTimer;
function notify(message){toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2200);}

// Add-to-bag demo counter.
document.querySelectorAll('.add-btn').forEach(btn=>btn.addEventListener('click',()=>{
  cart++;cartCount.textContent=cart;notify(`${btn.dataset.name} added to your bag`);
}));

// Wishlist buttons.
document.querySelectorAll('.wish').forEach(btn=>btn.addEventListener('click',()=>{
  const saved=btn.classList.toggle('saved');
  btn.textContent=saved?'♥':'♡';
  notify(saved?'Added to your wishlist':'Removed from your wishlist');
}));

// Book category filtering.
function filterBooks(category){
  let count=0;
  document.querySelectorAll('.book-card').forEach(card=>{
    const visible=category==='all'||card.dataset.category===category;
    card.hidden=!visible;if(visible)count++;
  });
  document.getElementById('resultCount').textContent=String(count).padStart(2,'0')+' BOOKS';
  document.getElementById('emptyState').hidden=count!==0;
}
document.querySelectorAll('.filter').forEach(btn=>btn.addEventListener('click',()=>{
  document.querySelectorAll('.filter').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');filterBooks(btn.dataset.filter);
}));
document.querySelectorAll('.category-card').forEach(btn=>btn.addEventListener('click',()=>{
  document.querySelectorAll('.filter').forEach(b=>b.classList.toggle('active',b.dataset.filter===btn.dataset.category));
  filterBooks(btn.dataset.category);
  document.getElementById('books').scrollIntoView({behavior:'smooth'});
}));

// Search by book title.
document.getElementById('searchBtn').addEventListener('click',()=>{
  const term=window.prompt('Search for a book title or author:');
  if(term===null)return;
  let count=0;const query=term.trim().toLowerCase();
  document.querySelectorAll('.book-card').forEach(card=>{
    const match=!query||card.dataset.title.toLowerCase().includes(query)||card.textContent.toLowerCase().includes(query);
    card.hidden=!match;if(match)count++;
  });
  document.querySelectorAll('.filter').forEach(b=>b.classList.toggle('active',b.dataset.filter==='all'));
  document.getElementById('resultCount').textContent=String(count).padStart(2,'0')+' BOOKS';
  document.getElementById('emptyState').hidden=count!==0;
  document.getElementById('books').scrollIntoView({behavior:'smooth'});
  if(query)notify(`${count} matching book(s) found`);
});

// Mobile navigation.
const menuToggle=document.getElementById('menuToggle'),nav=document.getElementById('nav');
menuToggle.addEventListener('click',()=>{
  const open=nav.classList.toggle('open');menuToggle.setAttribute('aria-expanded',String(open));menuToggle.textContent=open?'✕':'☰';
});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menuToggle.textContent='☰';}));

// Newsletter demo: no email is sent or stored.
document.getElementById('newsletterForm').addEventListener('submit',e=>{
  e.preventDefault();const input=document.getElementById('email');
  document.getElementById('newsletterMessage').textContent=`Thanks for subscribing, ${input.value}! (Demo only)`;
  input.value='';
});

// Reveal content on scroll.
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}
}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
