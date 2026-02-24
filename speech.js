let recognition;
let running=false;
const micBtn=document.getElementById("micBtn");

function initSpeech(){
if(!('webkitSpeechRecognition' in window)){
alert("Speech not supported");
return false;
}

recognition=new webkitSpeechRecognition();
recognition.continuous=true;
recognition.interimResults=false;
recognition.lang="ml-IN";

recognition.onstart=()=>micBtn.classList.add("recording");

recognition.onresult=(e)=>{
for(let i=e.resultIndex;i<e.results.length;i++){
if(e.results[i].isFinal){
editor.value+=e.results[i][0].transcript+" ";
}
}
};

recognition.onend=()=>{
micBtn.classList.remove("recording");
if(running){
setTimeout(()=>recognition.start(),200);
}
};

return true;
}

function toggleSpeech(){
if(!recognition && !initSpeech()) return;

if(running){
running=false;
recognition.stop();
}else{
running=true;
recognition.start();
}
}