let buttons = document .querySelectorAll('.button');
for(let b of buttons){
    b .addEventListener('click',show);
}
function show(event){
    let textbox;
    textbox=document .querySelector('#A1');
    textbox .value = textbox .value+event .target .innerText;
}