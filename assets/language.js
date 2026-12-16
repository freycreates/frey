(()=>{
  const key="frey-language";
  const read=()=>{try{return sessionStorage.getItem(key)}catch{return null}};
  const write=value=>{try{sessionStorage.setItem(key,value)}catch{}};
  const apply=lang=>{
    document.documentElement.lang=lang;
    document.querySelectorAll("[data-en][data-nl]").forEach(el=>{el.textContent=el.dataset[lang]});
    document.querySelectorAll("[data-href-nl]").forEach(el=>{el.href=lang==="nl"?el.dataset.hrefNl:el.dataset.hrefEn});
    document.querySelectorAll("[data-lang]").forEach(button=>button.setAttribute("aria-pressed",String(button.dataset.lang===lang)));
    const description=document.querySelector('meta[name="description"]');
    const key=lang[0].toUpperCase()+lang.slice(1); // data-title-nl → dataset.titleNl
    if(description&&document.body.dataset[`description${key}`])description.content=document.body.dataset[`description${key}`];
    if(document.body.dataset[`title${key}`])document.title=document.body.dataset[`title${key}`];
    write(lang);
    window.dispatchEvent(new CustomEvent("languagechange",{detail:{lang}}));
  };
  document.querySelectorAll("[data-lang]").forEach(button=>button.addEventListener("click",()=>apply(button.dataset.lang)));
  window.FREY_LANGUAGE=()=>document.documentElement.lang==="nl"?"nl":"en";
  apply(read()==="nl"?"nl":"en");
})();
