function troca(tipo) {
    const logo = document.getElementById('logo');
    const titulo = document.getElementById('titulo');
    const descricao = document.getElementById('descricao');
    const lata = document.getElementById('lataPrincipal');
    const botao = document.getElementById('botao');

    logo.style.opacity = "0";
    titulo.style.opacity = "0";
    descricao.style.opacity = "0";
    lata.style.opacity = "0";
    botao.style.opacity = "0";

    setTimeout(() => {

        if (tipo === 'fanta') {
            document.body.style.background = '#FF8400';
            logo.src = 'https://logospng.org/download/fanta/logo-fanta-4096.png';
            titulo.innerHTML = 'Fanta Laranja';
            descricao.innerHTML = 'É um refrigerante borbulhante e refrescante, <br> conhecido pelo seu sabor cítrico.';
            lata.src = './img/latadefanta.png';
            botao.style.backgroundColor = "#fff";
            botao.style.color = "#FF8400";
            botao.style.borderColor = "#fff";
        }

        if (tipo === 'coca') {
            document.body.style.background = "#FF0000";
            logo.src = './img/cocacolaLogo.svg';
            titulo.innerHTML = 'Coca-cola';
            descricao.innerHTML = 'É a versão clássica do refrigerante <br> mais famoso do mundo';
            lata.src = './img/latadecoca.png';
            botao.style.backgroundColor = "#fff";
            botao.style.color = "#b30000";
            botao.style.borderColor = "#fff";
        }

        if(tipo === 'guarana'){
            document.body.style.background = "#10883A";
            logo.src = './img/logoGuarana.png';
            titulo.innerHTML = 'Guarána Antarctica';
            descricao.innerHTML = 'É o clássico refrigerante brasileiro, <br> conhecido pelo seu sabor único e refrescância';
            lata.src = './img/latadeguarana.png';
            botao.style.backgroundColor = "#fff";
            botao.style.color = "#008C45";
            botao.style.borderColor = "#fff";
        }

        logo.style.opacity = "2";
        titulo.style.opacity = "2";
        descricao.style.opacity = "2";
        lata.style.opacity = "2";
        botao.style.opacity = "2";



    }, 500);
}