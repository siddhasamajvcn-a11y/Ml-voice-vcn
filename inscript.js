let inscriptOn=false;

function toggleInscript(){
inscriptOn=!inscriptOn;
localStorage.setItem("inscriptOn",inscriptOn);
alert("InScript "+(inscriptOn?"Enabled":"Disabled"));
}

inscriptOn=localStorage.getItem("inscriptOn")==="true";

function isMobile(){
return /Android|iPhone/i.test(navigator.userAgent);
}

const map={
"k":"ക",
"K":"ഖ",
"b":"വ",
"B":"ഴ",
"v":"ന",
"d":"്"
};

editor.addEventListener("keydown",function(e){

if(!inscriptOn || isMobile()) return;

if(e.key.length===1){
e.preventDefault();

let char=e.key;
let pos=editor.selectionStart;
let text=editor.value;

if(char==="]"){
if(text[pos-1]==="്"){
editor.value=text.slice(0,pos-1)+"ൻ"+text.slice(pos);
editor.selectionStart=editor.selectionEnd=pos;
return;
}
}

let mapped=map[char]||char;

editor.value=text.slice(0,pos)+mapped+text.slice(pos);
editor.selectionStart=editor.selectionEnd=pos+mapped.length;
}
});


/* Mobile Keyboard */

if(isMobile()){
const keyboard=document.getElementById("mobileKeyboard");
keyboard.style.display="flex";

["ക","ഖ","വ","ഴ","ന","്","ൻ"].forEach(letter=>{
let btn=document.createElement("button");
btn.innerText=letter;
btn.onclick=()=>editor.value+=letter;
keyboard.appendChild(btn);
});
}