'use strict';
(()=>{
  const endpoint='https://script.google.com/macros/s/AKfycbyBZfiH62_TMc4QNpY2W39pvtugGswDu2lasL-FXo2-9R5bhp544-T2owq1A_wliJ90rQ/exec';
  const form=document.getElementById('feedback-form');
  const fields=form.querySelector('fieldset');
  const message=form.elements.namedItem('message');
  const error=document.getElementById('feedback-error');
  const button=form.querySelector('[type="submit"]');
  const done=document.querySelector('.feedback-sent');
  const note=button.firstChild.nodeValue;
  const clean=value=>/^[=+@-]/.test(value.trim())?"'"+value.trim():value.trim();
  let pending=false;
  message.addEventListener('input',()=>message.setCustomValidity(''));
  form.addEventListener('submit',async event=>{
    event.preventDefault();
    if(pending)return;
    error.textContent='';
    if(!message.value.trim()){
      message.setCustomValidity('Please write a message first.');
      message.reportValidity();return;
    }
    const body=new URLSearchParams();
    for(const key of ['name','email','message','website']){
      const val=clean(form.elements.namedItem(key).value);
      if(val.length>(key==='message'?8000:200)){
        error.textContent='Please shorten your '+key+' by one character.';return;
      }
      body.set(key,val);
    }
    pending=true;
    const controller=new AbortController();
    const timeout=setTimeout(()=>controller.abort(),30000);
    fields.disabled=true;
    button.firstChild.nodeValue='Sending… ';
    form.setAttribute('aria-busy','true');
    try{
      const response=await fetch(endpoint,{method:'POST',body,credentials:'omit',referrerPolicy:'no-referrer',signal:controller.signal});
      if(!response.ok||(await response.json())?.ok!==true)throw Error('Unconfirmed');
      form.reset();form.hidden=true;
      done.hidden=false;done.querySelector('h2').focus();
    }catch{
      error.textContent=navigator.onLine===false?'You appear to be offline. Your message is still here. Try again when you reconnect.':'I couldn’t confirm delivery. Your message is still here. Please check your connection before trying again.';
    }finally{
      clearTimeout(timeout);
      pending=false;fields.disabled=false;
      button.firstChild.nodeValue=note;form.removeAttribute('aria-busy');
    }
  });
  done.querySelector('button').addEventListener('click',()=>{
    done.hidden=true;form.hidden=false;message.focus();
  });
  fields.disabled=false;
})();
