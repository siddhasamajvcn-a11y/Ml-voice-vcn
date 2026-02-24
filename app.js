const editor = document.getElementById("editor");

function clearText(){
    editor.value="";
}

function downloadDoc(){
    const blob = new Blob([editor.value], {type:"text/plain;charset=utf-8"});
    const a=document.createElement("a");
    a.href=URL.createObjectURL(blob);
    a.download="report.txt";
    a.click();
}