var container=document.querySelector('#container')
var btn=document.querySelector('#btn')
var bulb=document.querySelector('#icon')

btn.addEventListener("click",()=>{
    if(btn.innerHTML==='ON'){
        container.classList.remove('dark');
        container.classList.add('light');
        btn.textContent='OFF';
        bulb.classList.remove("ri-lightbulb-ai-fill");
        bulb.classList.add("ri-lightbulb-line");
    }
    else{
        container.classList.remove('light');
        container.classList.add('dark');
        btn.textContent='ON';
        bulb.classList.remove("ri-lightbulb-line");
        bulb.classList.add("ri-lightbulb-ai-fill");
    }

})