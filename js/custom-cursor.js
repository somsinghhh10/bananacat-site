(function(){
  const cursor=document.getElementById('custom-cursor');
  if(!cursor)return;

  function move(event){
    if(event.pointerType==='touch')return;
    cursor.style.transform='translate3d('+event.clientX+'px,'+event.clientY+'px,0)';
    cursor.style.opacity='1';
  }

  addEventListener('pointermove',move,{passive:true});
  addEventListener('pointerleave',()=>{cursor.style.opacity='0';});
  addEventListener('blur',()=>{cursor.style.opacity='0';});
})();
