let box = document.querySelector(".box");
let btn = document.querySelector("button");
let lodin = document.querySelector(".lodbarin")
let lod = document.querySelector("#load");
let grow=0;
let num = 30+Math.floor(Math.random()*50)
btn.addEventListener('click',()=>{
   let stop = setInterval(()=>{
      grow++;
      load.innerHTML = grow+"%"
      lodin.style.width = grow+"%"
      btn.style.pointerEvents = 'none'
   },num)
   setTimeout(()=>{
      clearInterval(stop);
      btn.innerHTML = "DOWNLOADED"
      btn.style.backgroundColor = "grey"
      btn.style.opacity = "0.7"
   },num*100)
})