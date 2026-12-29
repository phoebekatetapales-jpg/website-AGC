/* =====================================================================
   AGC Tutorials — "Book a Consultation" pop-up (index.html, plans.html, enroll.html).
   Any link or button with data-consult opens the booking calendar in a pop-up.
   Without JavaScript the link still works (it goes to its normal href).
   To change the calendar, replace CONSULT_URL with the new booking link.
   ===================================================================== */
(function(){
var CONSULT_URL='https://api.multiplytalents.io/widget/bookings/consultation-4V5Nl';
var modal=null,frame=null,lastFocus=null;

function build(){
  modal=document.createElement('div');
  modal.className='agc-consult';modal.hidden=true;
  modal.innerHTML=
    '<div class="cs-backdrop" data-cs-close></div>'+
    '<div class="cs-box" role="dialog" aria-modal="true" aria-labelledby="csTitle" tabindex="-1">'+
      '<div class="cs-head"><div><p class="cs-eyebrow">Free consultation</p><h2 id="csTitle">Book a Consultation</h2></div>'+
        '<button type="button" class="cs-x" data-cs-close aria-label="Close">&times;</button></div>'+
      '<div class="cs-body"><p class="cs-loading">Loading the calendar…</p></div>'+
      '<div class="cs-foot">Trouble seeing the calendar? <a href="'+CONSULT_URL+'" target="_blank" rel="noopener">Open it in a new tab</a></div>'+
    '</div>';
  document.body.appendChild(modal);
  modal.addEventListener('click',function(e){if(e.target.closest('[data-cs-close]'))close();});
}
function open(trigger){
  if(!modal)build();
  if(!frame){                                   // load the calendar the first time only
    frame=document.createElement('iframe');
    frame.src=CONSULT_URL;frame.title='Book a consultation with AGC Tutorials';
    frame.setAttribute('allow','payment');frame.loading='eager';
    frame.addEventListener('load',function(){modal.classList.add('cs-ready');});
    modal.querySelector('.cs-body').appendChild(frame);
  }
  lastFocus=trigger||document.activeElement;
  modal.hidden=false;document.documentElement.classList.add('agc-cs-open');
  requestAnimationFrame(function(){modal.classList.add('cs-in');modal.querySelector('.cs-box').focus();});
}
function close(){
  if(!modal||modal.hidden)return;
  modal.classList.remove('cs-in');modal.hidden=true;document.documentElement.classList.remove('agc-cs-open');
  if(lastFocus&&lastFocus.focus)lastFocus.focus();
}
document.addEventListener('click',function(e){
  var t=e.target.closest('[data-consult]');if(!t)return;
  e.preventDefault();open(t);
});
document.addEventListener('keydown',function(e){if(e.key==='Escape')close();});
})();
