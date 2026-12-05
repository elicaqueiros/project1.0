
// CONTROLE PARA NÃO ABRIR DUAS VEZES

let jaAbriu = false;


// SOM DE PLIM

function tocarPlim() {

    const AudioContext =
        window.AudioContext || window.webkitAudioContext;

    if (!AudioContext) return;

    const audio = new AudioContext();

    const agora = audio.currentTime;

    // Primeira notinha
    function nota(frequencia, inicio, duracao) {

        const oscilador = audio.createOscillator();
        const volume = audio.createGain();

        oscilador.type = "sine";

        oscilador.frequency.setValueAtTime(
            frequencia,
            agora + inicio
        );

        volume.gain.setValueAtTime(
            0.0001,
            agora + inicio
        );

        volume.gain.exponentialRampToValueAtTime(
            0.22,
            agora + inicio + 0.02
        );

        volume.gain.exponentialRampToValueAtTime(
            0.0001,
            agora + inicio + duracao
        );

        oscilador.connect(volume);
        volume.connect(audio.destination);

        oscilador.start(agora + inicio);
        oscilador.stop(agora + inicio + duracao + 0.05);
    }

    // Duas notas delicadas formando o plim
    nota(880, 0, 0.35);
    nota(1174.66, 0.12, 0.55);

    setTimeout(() => {
        audio.close();
    }, 1200);
}


// CRIAR FUMAÇA

function criarFumaca() {

    const presente = document.getElementById("presente");
    const fumaça = document.getElementById("fumaça");

    const posicao = presente.getBoundingClientRect();

    const centroX = posicao.left + posicao.width / 2;
    const centroY = posicao.top + posicao.height / 2;

    // Criar várias partículas
    for (let i = 0; i < 24; i++) {

        const particula = document.createElement("span");

        particula.classList.add("particula");

        const tamanho = Math.random() * 45 + 25;
        const movimento = (Math.random() - 0.5) * 200;

        particula.style.width = tamanho + "px";
        particula.style.height = tamanho + "px";

        particula.style.left = centroX + "px";
        particula.style.top = centroY + "px";

        particula.style.setProperty(
            "--tamanho",
            tamanho + "px"
        );

        particula.style.setProperty(
            "--movimento",
            movimento + "px"
        );

        particula.style.animationDelay =
            Math.random() * 0.35 + "s";

        fumaça.appendChild(particula);
    }
}


// ABRIR O PRESENTE

function abrirPresente() {

    if (jaAbriu) return;

    jaAbriu = true;

    const container = document.getElementById("container");
    const botao = document.getElementById("botaoAbrir");

    // Desativar botão
    botao.disabled = true;

    // Tocar som
    tocarPlim();

    // Criar fumaça
    criarFumaca();

    // Desaparecer com o conteúdo
    container.classList.add("saindo");

    // Ir para o livro depois da animação
    setTimeout(() => {

        window.location.href = "livro.html";

    }, 2100);

}
