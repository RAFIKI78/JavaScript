// DOMContentLoaded, click, dblclick, keydown, keyup...

// 1a Forma
document.addEventListener("dblclick", inici);

function inici(){
    console.log("Has pres una tecla");
}

// 2a Forma
document.addEventListener("keydown", (tecla)=>{
    // console.log("Has pres una tecla");

    document.getElementsByTagName("h1")[0].style.color = "red";
    document.getElementsByTagName("h1")[0].style.background = "yellow";

    // console.log(tecla.key);
    // console.log(tecla.keyCode);

    if(tecla.key == "ArrowUp"){
        console.log("amunt!");
    }
    if(tecla.key == "ArrowDown"){
        console.log("abaix!");
    }
    if(tecla.key == "ArrowLeft"){
        console.log("Esquerra!");
    }
    if(tecla.key == "ArrowRight"){
        console.log("Dreta!");
    }
    if(tecla.key == " "){
        console.log("Salta!");
    }
});

document.addEventListener("keyup", ()=>{
    console.log("Has soltat una tecla");

    document.getElementsByTagName("h1")[0].style.color = "black";
    document.getElementsByTagName("h1")[0].style.background = "white";
});