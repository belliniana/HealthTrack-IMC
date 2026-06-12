const peso =
    document.getElementById("peso");

const altura =
    document.getElementById("altura");

const calcularBtn =
    document.getElementById("calcularBtn");

const valorIMC =
    document.getElementById("valorIMC");

const classificacao =
    document.getElementById("classificacao");

const barraIMC =
    document.getElementById("barraIMC");

const listaHistorico =
    document.getElementById("listaHistorico");

const limparHistorico =
    document.getElementById("limparHistorico");

let historico =
    JSON.parse(
        localStorage.getItem("historicoIMC")
    ) || [];

function salvarHistorico() {

    localStorage.setItem(
        "historicoIMC",
        JSON.stringify(historico)
    );

}

function renderizarHistorico() {

    listaHistorico.innerHTML = "";

    historico.forEach(item => {

        const li =
            document.createElement("li");

        li.textContent =
            `${item.imc} - ${item.classificacao}`;

        listaHistorico.appendChild(li);

    });

}

function calcularIMC() {

    const p =
        Number(peso.value);

    const a =
        Number(altura.value);

    if (!p || !a) {

        alert(
            "Preencha todos os campos."
        );

        return;
    }

    const imc =
        (p / (a * a));

    const valor =
        imc.toFixed(1);

    let texto = "";
    let cor = "";

    if (imc < 18.5) {

        texto = "Abaixo do peso";
        cor = "#3b82f6";

    } else if (imc < 25) {

        texto = "Peso normal";
        cor = "#22c55e";

    } else if (imc < 30) {

        texto = "Sobrepeso";
        cor = "#f59e0b";

    } else {

        texto = "Obesidade";
        cor = "#ef4444";

    }

    valorIMC.textContent = valor;

    classificacao.textContent =
        texto;

    classificacao.style.color =
        cor;

    barraIMC.style.width =
        `${Math.min(imc * 2, 100)}%`;

    barraIMC.style.background =
        cor;

    historico.unshift({

        imc: valor,

        classificacao: texto

    });

    salvarHistorico();

    renderizarHistorico();

}

calcularBtn.addEventListener(
    "click",
    calcularIMC
);

limparHistorico.addEventListener(
    "click",
    () => {

        historico = [];

        salvarHistorico();

        renderizarHistorico();

    }
);

renderizarHistorico();