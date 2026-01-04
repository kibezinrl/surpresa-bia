const botaoSim = document.getElementById("sim");
const botaoNao = document.getElementById("nao");

botaoSim.addEventListener("mouseover", () => {
    const larguraTela = window.innerWidth - 150;
    const alturaTela = window.innerHeight - 80;

    const x = Math.random() * larguraTela;
    const y = Math.random() * alturaTela;

    botaoSim.style.position = "fixed";
    botaoSim.style.left = `${x}px`;
    botaoSim.style.top = `${y}px`;
});

botaoNao.addEventListener("click", () => {
    // 👉 troque essa URL pela página da sua linha do tempo
    window.location.href = "linha-do-tempo.html";
});
