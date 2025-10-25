// 
let form = document.querySelector("form");
let inp = document.querySelector("input");
let error_text = document.querySelector(".error-text");
let pattern = /^[a-zA-Z0-9._%+-]+@gmail\.com$/i;
form.onsubmit = (el)=>{
    if(!pattern.test(inp.value.trim())){
     el.preventDefault();
    error_text.style.display = "block" 
}};
inp.oninput = ()=>{
    error_text.style.display = "none" 
};


