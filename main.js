function lightOrDark(){
    const saved=localStorage.getItem("theme");
    if(saved){
        document.body.classList.add(saved);
        document.body.classList.remove(saved==="dark"?"light":"dark");

    }
    else if(window.matchMedia("(prefers-color-scheme:dark)").matches){
        document.body.classList.add("dark");
        document.body.classList.remove("light");
    }
    else{
        document.body.classList.add("light");
        document.body.classList.remove("dark")
    }

}
lightOrDark();

let btn = document.querySelector("#toggle");
btn.addEventListener("click",function(){
    if(document.body.classList.contains("dark")){
        document.body.classList.add("light")
        document.body.classList.remove("dark");
        localStorage.setItem("theme","light");
    }
    else{
        document.body.classList.add("dark");
        document.body.classList.remove("light");
        localStorage.setItem("theme","dark");
    }
})
window.matchMedia("(prefers-color-scheme:dark)").addEventListener("change",function(){
    if(!localStorage.getItem("theme")){
        lightOrDark();
    }
})