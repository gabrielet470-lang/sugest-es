const dino = document.getElementById("dino5");

let x = 0;
let sentido = 1;
let tempo = 0;

function voar(){

    tempo += 0.05;

    x += sentido * 0.4;

    if(x > 18){

        sentido = -1;

    }

    if(x < -18){

        sentido = 1;

    }

    const y = Math.sin(tempo) * 10;

    const rot = Math.sin(tempo*2) * 10;

    dino.style.transform =
    `translate(${x}px, ${y}px) rotate(${rot}deg)`;

    requestAnimationFrame(voar);

}

voar();