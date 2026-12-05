
/* =========================================
   UM ANO DE NÓS — JAVASCRIPT
========================================= */

// ELEMENTOS DO LIVRO

const book = document.getElementById("book");
const openButton = document.getElementById("openButton");
const navigation = document.getElementById("navigation");
const prevButton = document.getElementById("prevButton");
const nextButton = document.getElementById("nextButton");

const leftPage = document.querySelector(".left-page");
const rightPage = document.querySelector(".right-page");


// GUARDAR AS PÁGINAS ORIGINAIS

const initialLeft = leftPage.innerHTML;
const initialRight = rightPage.innerHTML;


// ESTADOS

let isOpen = false;
let currentSpread = 0;
let isFlipping = false;
let envelopeOpened = false;
let counterStarted = false;


// =========================================
// CRIAR UMA PÁGINA DE MARCOS
// =========================================

function createHistoryPage(title, events, ending = false) {

    const isFirstHistoryPage = title === "Nossos marcos importantes";

    return `
        <div class="history-page ${isFirstHistoryPage ? "first-history-page" : ""}">

            ${title ? `<h1 class="history-title">${title}</h1>` : ""}

            <div class="history-decoration">♡</div>

            <div class="history-layout">

                <svg class="history-ribbon"
                     viewBox="0 0 400 500"
                     preserveAspectRatio="none">

                    <path
                        d="M 190 0
                           C 330 65, 50 115, 205 180
                           S 340 285, 170 345
                           S 60 440, 220 500"
                        fill="none"
                        stroke="#b52b43"
                        stroke-width="10"
                        stroke-linecap="round"
                    />

                    <path
                        d="M 190 0
                           C 330 65, 50 115, 205 180
                           S 340 285, 170 345
                           S 60 440, 220 500"
                        fill="none"
                        stroke="#e9a0aa"
                        stroke-width="3"
                        stroke-linecap="round"
                    />

                </svg>

                ${events.map((event, index) => `
                    <article class="history-event event-${index + 1} ${event.featured ? "featured-event" : ""}">

                        <div class="history-heart">
                            <span>${event.date}</span>
                        </div>

                        ${event.label ? `
                            <h2>${event.label}</h2>
                        ` : ""}

                        <p>${event.text}</p>

                    </article>
                `).join("")}

            </div>

            ${ending ? `
                <div class="history-ending">
                    <span>♡</span>
                    <h2> eu te amo</h2>
                    <p>
                       te conhecer foi a segunda melhor coisa que já me aconteceu, 
                       a primeira foi você ter esolhido ficar. Obrigada por
                        permancer até hoje, espero ainda viver muitos dias especiais ao seu lado.
                    </p>
                    <span>♡</span>
                </div>
            ` : ""}

            <div class="history-bottom-decoration">♡　୨୧　♡</div>

        </div>
    `;
}


// =========================================
// PÁGINAS EXTRAS
// =========================================

const extraSpreads = [

    // PÁGINAS 4 E 5 — PRIMEIROS MARCOS

    {
        leftHTML: createHistoryPage(
            "Nossos marcos importantes",
            [
                {
                    date: "29.09.25",
                    text: "Nossa primeira conversa de verdade como amigas."
                },
                {
                    date: "17.10.25",
                    text: "Ficamos de boiolice durante todo o jogo, fofinhas."
                },
                {
                    date: "22.10.25",
                    text: 'Você disse "te amo" pra mim pela primeira vez.'
                },
                {
                    date: "31.10.25",
                    text: "Eu, top atacante, gravei o vídeo da Lei da Atração te chamando de namorada no interclasse."
                }
            ]
        ),

        rightHTML: createHistoryPage(
            "",
            [
                {
                    date: "01.11.25",
                    text: "Nossa primeira saída só nós duas (naquele banheiro em que tu foi sozinha com a Cecília KKKKK). Foi quando tive certeza de que gostava de ti."
                },
                {
                    date: "20.11.25",
                    text: "Quando saímos para o Valparaíso com meus amigos. KKKKK, é meio besta, mas acho que foi a primeira vez que fiquei REALMENTE nervosa quando te vi. Fiquei toda boba, com o coração acelerado e blablabla."
                },
                {
                    date: "06.12.25",
                    featured: true,
                    label: "O dia mais especial ♡",
                    text: "Começamos a falar muito sobre namorar de verdade, e foi a melhor decisão da minha vida."
                }
            ]
        )
    },


    // PÁGINAS 6 E 7 — MAIS MOMENTOS

    {
        leftHTML: createHistoryPage(
            "",
            [
                {
                    date: "25.12.25",
                    text: "Você me enviou aquele texto e eu finalmente tive certeza de que tu realmente gostava de mim de volta."
                },
                {
                    date: "11.02.26",
                    text: "Voltei para a escola depois da confusão com meus pais e acho que nunca tinha te amado tanto quanto naquele dia. Obrigada por não ter desistido de mim, apesar de tudo. E obrigada por continuar aqui até hoje."
                },
                {
                    date: "27.02.26",
                    text: "nosso primeiro beijoooooooooo"
                }
            ]
        ),

        rightHTML: createHistoryPage(
            "",
            [
                {
                    date: "16.05.26",
                    text: "Fomos para a casa da Júlia e, pela primeira vez, ficamos deitadas juntinhas e abraçadas. Foi a realização de um sonho, tá?"
                },
                {
                    date: "01.07.26",
                    text: "Fomos pintar meu cabelo e o da Jujuba na casa dela, demos vários beijinhos e ficamos de grude, amo."
                },
                {
                    date: "15.07.26",
                    text: "Fui para sua casa e ficamos grudadinhas, dando beijinhos e nem precisa falar mais, né?"
                }
            ],
            true
        )
    },


    // OUTRAS PÁGINAS QUE JÁ EXISTIAM

 
    // PÁGINAS 8 E 9 — CALENDÁRIO E NOSSO LAR

    {
leftHTML: `
    <div class="calendar-memory-page">

        <p class="calendar-top-text">a day to remember ♡</p>

        <h1>Dezembro</h1>
        <p class="calendar-year">2025</p>

        <div class="calendar-date">
            <strong>06</strong>
            <span>Sábado<br>Dezembro</span>
        </div>

        <div class="calendar-grid">

            <span>SEG</span><span>TER</span><span>QUA</span>
            <span>QUI</span><span>SEX</span><span>SÁB</span><span>DOM</span>

            <span>1</span><span>2</span><span>3</span>
            <span>4</span><span>5</span>
            <span class="selected-day">6</span><span>7</span>

            <span>8</span><span>9</span><span>10</span>
            <span>11</span><span>12</span><span>13</span><span>14</span>

            <span>15</span><span>16</span><span>17</span>
            <span>18</span><span>19</span><span>20</span><span>21</span>

            <span>22</span><span>23</span><span>24</span>
            <span>25</span><span>26</span><span>27</span><span>28</span>

            <span>29</span><span>30</span><span>31</span>
            <span></span><span></span><span></span><span></span>

        </div>

        <p class="calendar-footer">
            o dia em que escolhemos viver essa história. ♡
        </p>

    </div>
`,


        rightHTML: `
    <div class="home-memory-page">

        <div class="home-title">
            <span>Você é</span>
        </div>

        <div class="home-illustration">
            <img
                src="casa7.png"
                alt="Nós duas, meu lar"
                class="home-photo"
            >
        </div>

        <div class="home-caption">
            <span>minha</span>
            <strong>Casa</strong>
        </div>

        <p class="home-message">
            Em qualquer lugar, se for com você, eu estou em casa. ♡
        </p>

    </div>
`
    },


    // PÁGINAS 10 E 11 — YOU + ME = US

    {
        leftHTML: `
            <div class="scrapbook-page scrapbook-left">

                <div class="polaroid polaroid-one">
                    <img src="imagem.3.png" alt="Nossa foto">
                    <span>mini Lilica</span>
                </div>

                <div class="scrapbook-symbol">+</div>

                <div class="polaroid polaroid-two">
                    <img src="imagem.2.png" alt="Nossa foto">
                    <span> mini Ceci</span>
                </div>

                

            </div>
        `,

        
        rightHTML: `
            <div class="scrapbook-page scrapbook-right">

                <div class="scrapbook-equals">=</div>

                <div class="heart-lace">
                    <div class="heart-photo">
                        <img src= " Cinza Simples Polaroid Seu Story (1).png" alt="Nós duas">
                    </div>
                </div>

                <div class="scrapbook-Nós">Nós</div>

            </div>
`

    },

    // PÁGINAS 12 E 13 — OUR SONGS & LOVE YOU SO MUCH

    {
        leftHTML: `
            <div class="songs-memory-page">

                <div class="songs-heading">
                    <span>MÚSICAS QUE ME FAZEM</span>
                    <strong>LEMBRAR DE VOCÊ</strong>
                    <div class="songs-star">✦</div>
                </div>

                <div class="vinyl-area">

                    <div class="vinyl-record">
                        <div class="vinyl-lines"></div>
                        <div class="vinyl-center">
                            <span>♡</span>
                        </div>
                    </div>

                    <img class="vinyl-photo vinyl-photo-one" src="bb.jpg" alt="Nossa lembrança">
                    <img class="vinyl-photo vinyl-photo-two" src="tay.jpg" alt="Nossa lembrança">
                    <img class="vinyl-photo vinyl-photo-three" src="tribalistas.jpg" alt="Nossa lembrança">
                    <img class="vinyl-photo vinyl-photo-four" src="great.jpg" alt="Nossa lembrança">
                    <img class="vinyl-photo vinyl-photo-five" src="jeff.jpg" alt="Nossa lembrança">

                </div>

                <div class="songs-list">
                    <p><span>01</span> BB (Garupa de moto amarela) - Tim Bernades</p>
                    <p><span>02</span> Can't Take My Eyes Off You - Frankie Valli </p>
                    <p><span>03</span> Velha Infância - Tribalistas</p>
                    <p><span>04</span> Call It What You Want - Taylor Swift</p>
                    <p><span>05</span> Everybody Here Wants You - Jeff Buckley</p>
                </div>

            </div>
        `,

        

rightHTML: `
    <div class="favorite-messages-page">

        <div class="messages-heading">
            <h1>você é minha<br>notificação favorita!</h1>
            <h2>o começo de tudo...</h2>
        </div>

        <div class="phone-frame">

            <div class="phone-top">
                <span>21:30</span>
                <span>●●●</span>
            </div>

            <div class="chat-header">
                <div class="chat-avatar">♡</div>
                <div class="chat-contact">
                    <strong>Cecília </strong>
                    <small>online</small>
                </div>
                <span>♡</span>
            </div>

            <div class="chat-messages">

                <div class="chat-date">
                    14 de setembro de 2025
                </div>

                <div class="chat-bubble received">
                    Vixe ela vai tbm
                    <small>21:30</small>
                </div>

                <div class="chat-bubble sent">
                    chata
                    <small>21:31 ✓✓</small>
                </div>

                <div class="chat-bubble received">
                    Ei
                    <small>21:31</small>
                </div>

                <div class="chat-bubble sent">
                    Oi
                    <small>21:31 ✓✓</small>
                </div>

                <div class="chat-bubble received emoji-bubble">
                    🖕
                    <small>21:31</small>
                </div>

                <div class="chat-bubble sent">
                    Que ódio
                    <small>21:31 ✓✓</small>
                </div>

            </div>

            <div class="chat-input">
                <span>＋</span>
                <div>mensagem...</div>
                <span>♡</span>
            </div>

        </div>

    </div>
`



    },

    {
        leftTitle: "My favorite person",
        leftText:
            "Entre tantas pessoas no mundo, você continua sendo minha escolha favorita.",

        rightTitle: "Forever and always",
        rightText:
            "Que ainda existam infinitas páginas para escrevermos juntas."
    },

    {
        leftTitle: "To be continued...",
        leftText:
            "Nossa história não termina aqui. Ainda temos tantas coisas lindas para viver.",

        rightTitle: "I love you",
        rightText:
            "Obrigada por fazer parte da minha história. Com todo meu amor, Élica. ♡"
    }

];


// =========================================
// SOM ANTIGO DE PAPEL
// =========================================

function paperSound() {

    const AudioClass =
        window.AudioContext || window.webkitAudioContext;

    if (!AudioClass) return;

    const audio = new AudioClass();
    const duration = 0.55;

    const buffer = audio.createBuffer(
        1,
        audio.sampleRate * duration,
        audio.sampleRate
    );

    const data = buffer.getChannelData(0);

    for (let i = 0; i < data.length; i++) {

        data[i] =
            (Math.random() * 2 - 1) *
            (1 - i / data.length);

    }

    const source = audio.createBufferSource();
    const volume = audio.createGain();

    source.buffer = buffer;

    volume.gain.setValueAtTime(
        0.0001,
        audio.currentTime
    );

    volume.gain.exponentialRampToValueAtTime(
        0.12,
        audio.currentTime + 0.08
    );

    volume.gain.exponentialRampToValueAtTime(
        0.0001,
        audio.currentTime + duration
    );

    source.connect(volume);
    volume.connect(audio.destination);

    source.start();

    source.onended = () => audio.close();

}


// =========================================
// ABRIR LIVRO
// =========================================

openButton.addEventListener("click", () => {

    if (isOpen) return;

    isOpen = true;
    currentSpread = 0;

    paperSound();

    book.classList.add("opened");

    openButton.classList.add("hidden");
    navigation.classList.add("visible");

    updatePages();

    setTimeout(() => {
        animateCounter();
    }, 700);

});


// =========================================
// ATUALIZAR PÁGINAS
// =========================================

function updatePages() {

    if (currentSpread === 0) {

        leftPage.innerHTML = initialLeft;
        rightPage.innerHTML = initialRight;

        // MANTER A CARTINHA ABERTA

        if (envelopeOpened) {

            const envelope =
                document.getElementById("envelope");

            const button =
                document.getElementById("envelopeButton");

            if (envelope && button) {
                envelope.classList.add("open");
                button.textContent = "Cartinha aberta ♡";
                button.disabled = true;
            }

        }

        // MANTER O CONTADOR EM 365

        if (counterStarted) {

            const cells =
                document.querySelectorAll(".number-cell");

            ["3", "6", "5"].forEach((number, index) => {

                if (cells[index]) {
                    cells[index].textContent = number;
                }

            });

        }

    } else {

        const spread = extraSpreads[currentSpread - 1];

        // PÁGINAS PERSONALIZADAS

        if (spread.leftHTML && spread.rightHTML) {

            leftPage.innerHTML = spread.leftHTML;
            rightPage.innerHTML = spread.rightHTML;

        } else {

            // OUTRAS PÁGINAS EXTRAS

            leftPage.innerHTML = `
                <div class="page-content">

                    <p class="small-title">
                        our story ♡
                    </p>

                    <h2>${spread.leftTitle}</h2>

                    <p>${spread.leftText}</p>

                    <span class="decoration">♡</span>

                </div>
            `;

            rightPage.innerHTML = `
                <div class="page-content">

                    <p class="small-title">
                        a little reminder ♡
                    </p>

                    <h2>${spread.rightTitle}</h2>

                    <p>${spread.rightText}</p>

                    <span class="decoration">♡</span>

                </div>
            `;

        }

    }

    updateButtons();

}


// =========================================
// ATUALIZAR BOTÕES
// =========================================

function updateButtons() {

    prevButton.textContent =
        currentSpread === 0
            ? "← Voltar à capa"
            : "← Página anterior";

    nextButton.textContent =
        currentSpread === extraSpreads.length
            ? "Fim do livro ♡"
            : "Próxima página →";

    nextButton.disabled =
        currentSpread === extraSpreads.length;

}


// =========================================
// ANIMAÇÃO DAS PÁGINAS
// =========================================

function turnPage(direction) {

    if (isFlipping) return;

    isFlipping = true;

    paperSound();

    book.classList.add("page-turning");

    setTimeout(() => {

        currentSpread += direction;

        updatePages();

        book.classList.remove("page-turning");

        isFlipping = false;

    }, 550);

}


// =========================================
// PRÓXIMA PÁGINA
// =========================================

nextButton.addEventListener("click", () => {

    if (!isOpen || isFlipping) return;

    if (currentSpread < extraSpreads.length) {
        turnPage(1);
    }

});


// =========================================
// VOLTAR PÁGINA OU CAPA
// =========================================

prevButton.addEventListener("click", () => {

    if (!isOpen || isFlipping) return;

    if (currentSpread > 0) {

        turnPage(-1);

    } else {

        paperSound();

        book.classList.remove("opened");

        isOpen = false;

        navigation.classList.remove("visible");
        openButton.classList.remove("hidden");

    }

});


// =========================================
// ABRIR ENVELOPE
// =========================================

document.addEventListener("click", (event) => {

    const button =
        event.target.closest("#envelopeButton");

    if (!button || envelopeOpened) return;

    envelopeOpened = true;

    paperSound();

    const envelope =
        document.getElementById("envelope");

    if (envelope) {
        envelope.classList.add("open");
    }

    button.textContent = "Cartinha aberta ♡";
    button.disabled = true;

});


// =========================================
// CONTADOR DE 365 DIAS
// =========================================

function animateCounter() {

    if (counterStarted) return;

    const cells =
        document.querySelectorAll(".number-cell");

    if (cells.length !== 3) return;

    counterStarted = true;

    let count = 0;

    const totalSteps = 25;

    const interval = setInterval(() => {

        const randomNumber = String(
            Math.floor(Math.random() * 366)
        ).padStart(3, "0");

        cells.forEach((cell, index) => {
            cell.textContent = randomNumber[index];
        });

        count++;

        if (count >= totalSteps) {

            clearInterval(interval);

            cells[0].textContent = "3";
            cells[1].textContent = "6";
            cells[2].textContent = "5";

        }

    }, 100);

}

