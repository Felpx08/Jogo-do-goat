// ==================================================
// ELEMENTOS
// ==================================================

let mario = document.querySelector('.mario');
let cascao = document.querySelector('.cascao');
let cano = document.querySelector('.cano');
let telaFim = document.querySelector('.fim');
let botaoReiniciar = document.querySelector('.reiniciar');

// CONTADOR DE PULOS
let contador = 0;
let contadorTela = document.getElementById("contadorPulos");

// ==================================================
// FUNÇÃO PULAR
// ==================================================

function pular() {

contador++;
contadorTela.textContent = contador;

mario.classList.add('pular');
cascao.classList.add('pular');

setTimeout(() => {

mario.classList.remove('pular');
cascao.classList.remove('pular');

},500);

}

document.addEventListener('click', () => {

console.log('Clique detectado → pular()');
pular();

});

// ==================================================
// REINICIAR JOGO
// ==================================================

function reiniciarJogo() {

console.log('=== REINICIANDO JOGO ===');

// RESETAR CONTADOR
contador = 0;
contadorTela.textContent = contador;

if(telaFim){
telaFim.style.visibility='hidden';
}

cano.style.animation='mexerCano 1.5s infinite linear';
cano.style.left='';

// restaurar personagens

mario.src="./img/monica.gif";
mario.style.width='400px';
mario.style.bottom='0px';
mario.style.marginLeft='0';
mario.style.animation='';

cascao.src="./img/cebolinha.gif";
cascao.style.width='380px';
cascao.style.bottom='0px';
cascao.style.left='180px';
cascao.style.animation='';

loopDoJogo=setInterval(verificarColisao,10);

}

// reiniciar tecla R

document.addEventListener('keydown',(event)=>{

if(event.key==='r'||event.key==='R'){

reiniciarJogo();

}

});

// botão reiniciar

if(botaoReiniciar){

botaoReiniciar.addEventListener('click',reiniciarJogo);

}

// ==================================================
// COLISÃO
// ==================================================

function verificarColisao(){

let posicaoCano=cano.offsetLeft;

let posicaoMario=+window.getComputedStyle(mario).bottom.replace('px','');
let posicaoCascao=+window.getComputedStyle(cascao).bottom.replace('px','');

if(posicaoCano<=150 && posicaoCano>0 &&
(posicaoMario<60 || posicaoCascao<60)){

clearInterval(loopDoJogo);

cano.style.animation='none';
cano.style.left=posicaoCano+'px';

mario.style.animation='none';
mario.style.bottom=posicaoMario+'px';
mario.style.width="50px";
mario.style.marginLeft="50px";

cascao.style.animation='none';
cascao.style.bottom=posicaoCascao+'px';
cascao.src="./img/caido (1) (1).png";
cascao.style.width="50px";

if(telaFim){
telaFim.style.visibility='visible';
}

document.addEventListener('click',reiniciarJogo,{once:true});

}

}

// ==================================================

let loopDoJogo=setInterval(verificarColisao,10);