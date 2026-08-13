// ===========================
// PARTICULAS
// ===========================

const canvas = document.getElementById("bg");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let mouse = {

    x: undefined,
    y: undefined

};

window.addEventListener("mousemove", e => {

    mouse.x = e.x;
    mouse.y = e.y;

});

window.addEventListener("resize", () => {

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

});

class Particle{

    constructor(){

        this.x = Math.random()*canvas.width;
        this.y = Math.random()*canvas.height;

        this.size = Math.random()*4+1;

        this.vx = (Math.random()-0.5)*0.5;
        this.vy = (Math.random()-0.5)*0.5;

    }

    update(){

        this.x += this.vx;
        this.y += this.vy;

        if(this.x<0 || this.x>canvas.width){

            this.vx *= -1;

        }

        if(this.y<0 || this.y>canvas.height){

            this.vy *= -1;

        }

        let dx = mouse.x - this.x;
        let dy = mouse.y - this.y;

        let dist = Math.sqrt(dx*dx+dy*dy);

        if(dist<140){

            this.x -= dx/40;
            this.y -= dy/40;

        }

    }

    draw(){

        ctx.beginPath();

        ctx.fillStyle="rgba(255,255,255,.8)";

        ctx.arc(this.x,this.y,this.size,0,Math.PI*2);

        ctx.fill();

    }

}

const particles=[];

for(let i=0;i<120;i++){

    particles.push(new Particle());

}

function connect(){

    for(let a=0;a<particles.length;a++){

        for(let b=a;b<particles.length;b++){

            let dx=particles[a].x-particles[b].x;
            let dy=particles[a].y-particles[b].y;

            let dist=Math.sqrt(dx*dx+dy*dy);

            if(dist<100){

                ctx.beginPath();

                ctx.strokeStyle=`rgba(255,255,255,${1-dist/100})`;

                ctx.lineWidth=.3;

                ctx.moveTo(particles[a].x,particles[a].y);

                ctx.lineTo(particles[b].x,particles[b].y);

                ctx.stroke();

            }

        }

    }

}

function animate(){

    ctx.clearRect(0,0,canvas.width,canvas.height);

    particles.forEach(p=>{

        p.update();

        p.draw();

    });

    connect();

    requestAnimationFrame(animate);

}

animate();
// ===========================
// FLASHCARDS
// ===========================

const flashcards = [

    {
        titulo: "O que é Miopia?",
        frente: "Definição",
        verso: "A miopia é um erro refrativo em que a imagem é formada antes da retina, fazendo com que objetos distantes pareçam embaçados."
    },

    {
        titulo: "Principal sintoma",
        frente: "Como identificar?",
        verso: "O principal sintoma é a dificuldade para enxergar objetos distantes, como placas, lousas e sinais de trânsito."
    },

    {
        titulo: "Causas",
        frente: "Por que acontece?",
        verso: "A miopia pode ser causada por fatores genéticos, crescimento excessivo do globo ocular e hábitos como o uso prolongado da visão de perto."
    },

    {
        titulo: "Diagnóstico",
        frente: "Como descobrir?",
        verso: "O diagnóstico é feito por um oftalmologista através de exames de acuidade visual e refração."
    },

    {
        titulo: "Tratamentos",
        frente: "Como corrigir?",
        verso: "Os tratamentos incluem óculos, lentes de contato e cirurgia refrativa, dependendo de cada caso."
    },

    {
        titulo: "Prevenção",
        frente: "É possível evitar?",
        verso: "Embora nem sempre seja possível evitar a miopia, passar mais tempo ao ar livre e reduzir o uso excessivo de telas pode ajudar a diminuir sua progressão."
    }

];

const cards = document.getElementById("cards");

flashcards.forEach(card=>{

const coluna=document.createElement("div");
coluna.className="col-lg-4 col-md-6";

coluna.innerHTML=`

<div class="flashcard">

<div class="conteudo">

<h4>${card.titulo}</h4>

<p>${card.frente}</p>

</div>

</div>

`;

const flash=coluna.querySelector(".flashcard");

let aberto=false;

flash.onclick=()=>{

if(!aberto){

flash.innerHTML=`

<h5>${card.verso}</h5>

`;

}else{

flash.innerHTML=`

<div class="conteudo">

<h4>${card.titulo}</h4>

<p>${card.frente}</p>

</div>

`;

}

aberto=!aberto;

}

cards.appendChild(coluna);

});


// ===========================
// QUIZ
// ===========================

const perguntas = [

{

pergunta:"O que é a miopia?",

opcoes:[
"Uma doença que causa cegueira permanente.",
"Um erro refrativo que dificulta enxergar objetos distantes.",
"Uma infecção causada por bactérias.",
"Uma alteração que afeta apenas idosos."
],

correta:1

},

{

pergunta:"Em uma pessoa míope, onde a imagem é formada?",

opcoes:[
"Exatamente sobre a retina.",
"Depois da retina.",
"Antes da retina.",
"No nervo óptico."
],

correta:2

},

{

pergunta:"Qual é um dos principais sintomas da miopia?",

opcoes:[
"Dificuldade para enxergar objetos próximos.",
"Visão embaçada para objetos distantes.",
"Perda total da visão durante a noite.",
"Olhos sempre vermelhos."
],

correta:1

},

{

pergunta:"Qual é um tratamento comum para corrigir a miopia?",

opcoes:[
"Uso de óculos ou lentes de contato.",
"Aplicação de colírio diariamente.",
"Uso de vitaminas.",
"Repouso dos olhos por uma semana."
],

correta:0

},

{

pergunta:"Qual profissional é responsável por diagnosticar a miopia?",

opcoes:[
"Dentista.",
"Cardiologista.",
"Oftalmologista.",
"Fisioterapeuta."
],

correta:2

}

];

const quizBtn=document.getElementById("quizBtn");
const quizArea=document.getElementById("quizArea");

quizBtn.onclick=()=>{

quizBtn.style.display="none";

let indice=0;
let pontos=0;

mostrarPergunta();

function mostrarPergunta(){

if(indice>=perguntas.length){

quizArea.innerHTML=`

<h3>Você acertou ${pontos} de ${perguntas.length} perguntas.</h3>

`;

return;

}

const atual=perguntas[indice];

let html=`

<h4>${atual.pergunta}</h4>

`;

atual.opcoes.forEach((opcao,i)=>{

html+=`

<button class="btn btn-outline-light d-block mx-auto">

${opcao}

</button>

`;

});

quizArea.innerHTML=html;

const botoes=quizArea.querySelectorAll("button");

botoes.forEach((botao,i)=>{

botao.onclick=()=>{

if(i===atual.correta){

pontos++;

}

indice++;

mostrarPergunta();

}

});

}

};


// ===========================
// BOTÃO TOPO
// ===========================

const topo=document.getElementById("topo");

window.addEventListener("scroll",()=>{

if(window.scrollY>500){

topo.style.display="block";

}else{

topo.style.display="none";

}

});

topo.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};


// ===========================
// NAVBAR
// ===========================

const navbar=document.querySelector(".navbar");

window.addEventListener("scroll",()=>{

if(window.scrollY>50){

navbar.style.background="#050505";

}else{

navbar.style.background="rgba(0,0,0,.65)";

}

});


// ===========================
// ANIMAÇÃO AO ROLAR
// ===========================

const elementos=document.querySelectorAll(".card-app,.box,.flashcard");

const aparecer=()=>{

const altura=window.innerHeight;

elementos.forEach(el=>{

const topo=el.getBoundingClientRect().top;

if(topo<altura-80){

el.style.opacity="1";
el.style.transform="translateY(0)";

}

});

};

elementos.forEach(el=>{

el.style.opacity="0";
el.style.transform="translateY(40px)";
el.style.transition=".7s";

});

window.addEventListener("scroll",aparecer);

aparecer();

// ===========================
// MOUSE TRAIL
// ===========================

document.addEventListener("mousemove",(e)=>{

    const trail = document.createElement("div");

    trail.className = "trail";

    trail.style.left = e.clientX + "px";
    trail.style.top = e.clientY + "px";

    document.body.appendChild(trail);

    setTimeout(()=>{

        trail.remove();

    },600);

});

//===========================
// SMOOTH MOUSE TRAIL
//===========================

const trailCanvas = document.getElementById("trailCanvas");
const tctx = trailCanvas.getContext("2d");

function resizeTrail(){

    trailCanvas.width = window.innerWidth;
    trailCanvas.height = window.innerHeight;

}

resizeTrail();

window.addEventListener("resize",resizeTrail);

const trail = [];

document.addEventListener("mousemove",(e)=>{

    trail.push({

        x:e.clientX,
        y:e.clientY,
        life:1

    });

});

function drawTrail(){

    tctx.clearRect(0,0,trailCanvas.width,trailCanvas.height);

    for(let i=0;i<trail.length;i++){

        const p=trail[i];

        p.life-=0.025;

        if(p.life<=0){

            trail.splice(i,1);
            i--;
            continue;

        }

        tctx.beginPath();

        tctx.fillStyle=`rgba(59,130,246,${p.life*0.25})`;

        tctx.arc(

            p.x,
            p.y,

            10*(1-p.life)+3,

            0,
            Math.PI*2

        );

        tctx.fill();

    }

    requestAnimationFrame(drawTrail);

}

drawTrail();