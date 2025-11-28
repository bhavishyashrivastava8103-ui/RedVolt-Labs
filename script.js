// header nav toggle (for multiple pages IDs)
document.querySelectorAll('.nav-toggle').forEach(btn=>{
  btn.addEventListener('click', ()=> {
    // find sibling nav element (same header)
    const header = btn.closest('.header-inner') || btn.parentElement;
    const nav = header.querySelector('.nav');
    if(nav) nav.classList.toggle('show');
  });
});

// reveal on scroll
const revealElems = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add('visible');
      // optionally unobserve to prevent re-trigger
      io.unobserve(entry.target);
    }
  });
},{threshold: 0.12});

revealElems.forEach(el=>io.observe(el));

// Fill current year
const yearSpans = ['year','year2','year3','year4','year5'];
yearSpans.forEach(id=>{
  const el = document.getElementById(id);
  if(el) el.textContent = new Date().getFullYear();
});

// contact form handler (simple)
const contactForm = document.getElementById('contactForm');
if(contactForm){
  contactForm.addEventListener('submit', (e)=>{
    e.preventDefault();
    const name = contactForm.elements['name'].value;
    // simple feedback
    alert(`Thanks ${name || 'there'}! We received your message — we'll reply soon.`);
    contactForm.reset();
  });
}

// small safety: close mobile nav on link click
document.querySelectorAll('.nav a').forEach(a=>{
  a.addEventListener('click', ()=> {
    document.querySelectorAll('.nav').forEach(nav=>nav.classList.remove('show'));
  });
});
