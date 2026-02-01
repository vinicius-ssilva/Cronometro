const cronometro_timer=document.getElementById("cronometro-timer")
const reset=document.getElementById("reset")
const start=document.getElementById("start")
const pausar=document.getElementById("stop")

const salvar=document.getElementById('salvar')
const btnhistorico=document.getElementById("a")
const content_historico=document.getElementById("contentHistorico")


const historico=["05:10","08:55"]

let minutos=0
let segundos=0;
let timer=null;

function transformTimer(segundosTotal){
   const minutos=Math.floor(segundosTotal/60)
   const segundos=segundosTotal%60

    return `${String( minutos).padStart(2,"0")}:${String(segundos).padStart(2,"0")}`
}

function atulizarTimer(){
        cronometro_timer.textContent=transformTimer(segundos)
}

function timerAuto(){
    start.textContent="Começar"

    if(timer=== null){
        timer=setInterval(()=>{
            segundos++
atulizarTimer()
        },1000)
    }
}

function limparTimer(){
 clearInterval(timer)
timer=null
minutos=0
segundos=0
}
salvar.addEventListener('click',()=>{
    salvar.style.display="none"
    start.style.display="block"
   

    let tempoSalvar=transformTimer(segundos)
        const li=document.createElement("li")
        li.textContent=tempoSalvar
        ul.appendChild(li)
  
  limparTimer()
    atulizarTimer()


})

pausar.addEventListener("click",()=>{
    pausar.style.display="non"
    salvar.style.display="block"
clearInterval(timer)
if(timer===null){
    pausar.style.display="none"

    start.style.display="block"
    start.textContent="continuar"

    reset.style.display="none"

}
   

})

start.addEventListener("click",()=>{
    timerAuto()
    
    reset.style.display="block"
    pausar.style.display="block"
    start.style.display="none"

})
reset.addEventListener("click",()=>{

        reset.style.display="none"

        start.style.display="block"
         pausar.style.display="none"
limparTimer()
minutos=0
segundos=0
atulizarTimer()



})

const ul=document.createElement("ul")

historico.forEach(item=>{
    const li=document.createElement('li')
    li.textContent=item
    ul.appendChild(li)
    content_historico.appendChild(ul)

})



btnhistorico.addEventListener( 'click', ()=>{
    content_historico.style.display="block"
})
