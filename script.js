function onButtonclick(div) {
    document.getElementById("screen").innerText=document.getElementById
    ("screen").innerText+div .innerText;
}
function cleanscreen(){
    document.getElementById("screen").innerText=""
}
function onEqual(){
    const screenValue=document.getElementById('screen').innerText;
    const result=math.evaluate(screenValue);document.getElementById("screen")
    .innerText=result;
}
