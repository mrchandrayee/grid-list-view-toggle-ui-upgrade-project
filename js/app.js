function bindViewToggle({buttons,grid,indicator=null}){
  buttons.forEach((button,index)=>{
    button.addEventListener("click",()=>{
      const view=button.dataset.layout;
      grid.classList.toggle("list",view==="list");
      buttons.forEach(item=>{
        const active=item===button;
        item.classList.toggle("active",active);
        item.setAttribute("aria-pressed",String(active));
      });
      if(indicator){
        const step=buttons[0].getBoundingClientRect().width+3;
        indicator.style.transform=`translateX(${index*step}px)`;
      }
    });
  });
}
bindViewToggle({
  buttons:[...document.querySelectorAll(".basic-view")],
  grid:document.querySelector("#basicGrid")
});
bindViewToggle({
  buttons:[...document.querySelectorAll(".view-btn")],
  grid:document.querySelector("#premiumGrid"),
  indicator:document.querySelector("#toggleIndicator")
});
