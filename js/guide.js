/* Adds a Copy button to every code block. */
document.querySelectorAll('pre').forEach(pre=>{
  const b=document.createElement('button');b.type='button';b.className='copy';b.textContent='Copy';
  b.addEventListener('click',async()=>{
    try{await navigator.clipboard.writeText(pre.innerText.replace(/Copy$/,'').trim());b.textContent='Copied';}
    catch(e){b.textContent='Press Ctrl+C';}
    setTimeout(()=>b.textContent='Copy',1600);
  });
  pre.classList.add('has-copy');pre.appendChild(b);
});
