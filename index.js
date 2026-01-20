
let board = document.getElementById('board');
let childs = board.getElementsByTagName('div');
board.style.display = "flex";
board.style.flexWrap = "wrap";
board.style.width = "400px";


for (let i = 0; i < childs.length; i++) {
    childs[i].style.width = "50px";
    childs[i].style.height = "50px";





    let row = Math.floor(i / 8);

    if ((row + i) % 2 === 0) {
        childs[i].style.backgroundColor = "white";
    } else {
        childs[i].style.backgroundColor = "black";
    }
}




let div = document.querySelector('.trafficlight');
div.style.width = "100px";
div.style.height = "100px";
div.style.borderRadius = "50px";
div.style.border = "2px solid black";

let color = prompt("rang kiriting: red,yellow,green")

if (color === "red") {
    div.style.backgroundColor ="red"
}else if(color=== "yellow"){
div.style.backgroundColor ="yellow"    
}else if (color==="green"){
    div.style.backgroundColor ="green"
}else{
    alert("hato notogri rang kiritildi")
}