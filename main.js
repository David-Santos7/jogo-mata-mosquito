/**
 * LÓGICA DO JOGO MATA MOSQUITO - SENIOR EDITION
 */

// 1. Definições de Configuração (Single Source of Truth)
const CONFIG = {
    tempoInicial: 100,
    vidaMaxima: 3,
    niveis: {
        normal: 2500,
        dificil: 1500,
        chucknorris: 1000
    },
    arquivos: {
        musica: 'audio/musica.mp3',
        batida: 'audio/batida.mp3',
        mosquito: 'audio/mosquito.mp3'
    }
}

// 2. Estado do Jogo
let altura = 0, largura = 0, vidas = 1, tempo = CONFIG.tempoInicial
const nivelUrl = window.location.search.replace('?', '')
const spawnIntervalo = CONFIG.niveis[nivelUrl] || CONFIG.niveis.normal

// 3. Sistema de Áudio Profissional
const sons = {
    musica: new Audio(CONFIG.arquivos.musica),
    batida: new Audio(CONFIG.arquivos.batida),
    mosquito: new Audio(CONFIG.arquivos.mosquito)
}

sons.musica.loop = true
sons.musica.volume = 0.4

/**
 * Toca um efeito sonoro cortando-o em exatamente 1 segundo
 */
const playEfeitoUmSegundo = (audio) => {
    audio.currentTime = 0
    audio.play()
    setTimeout(() => audio.pause(), 1000)
}

/**
 * Tenta iniciar a música de fundo
 * Esta função tenta o play imediato e fica em standby para o primeiro clique
 */
const iniciarMusicaAmbiente = () => {
    sons.musica.play()
        .then(() => {
            // Se o play funcionar, removemos os gatilhos de clique
            document.removeEventListener('click', iniciarMusicaAmbiente)
        })
        .catch(() => {
            console.log("Autoplay bloqueado. Aguardando interação para iniciar música...");
        })
}

// Gatilhos de interação para liberar o áudio conforme exigência dos browsers
document.addEventListener('click', iniciarMusicaAmbiente)
window.onload = iniciarMusicaAmbiente // Tenta ao carregar

// 4. Redimensionamento
const ajustarPalco = () => {
    altura = window.innerHeight
    largura = window.innerWidth
}
window.onresize = ajustarPalco
ajustarPalco()

// 5. Lógica do Cronômetro
const elementoCronometro = document.getElementById('cronometro')
if (elementoCronometro) elementoCronometro.innerHTML = tempo

const cronometro = setInterval(() => {
    tempo--
    if (tempo < 0) {
        clearInterval(cronometro)
        clearInterval(loopMosquito)
        window.location.href = 'vitoria.html'
    } else if (elementoCronometro) {
        elementoCronometro.innerHTML = tempo
    }
}, 1000)

// 6. Ciclo de Vida do Mosquito
function criarMosquito() {
    // Remover mosquito anterior se existir (perda de vida)
    const mosquitoAntigo = document.getElementById('mosquito-alvo')
    if (mosquitoAntigo) {
        mosquitoAntigo.remove()
        
        if (vidas > CONFIG.vidaMaxima) {
            window.location.href = 'fim_de_jogo.html'
            return
        }
        
        const coracao = document.getElementById(`v${vidas}`)
        if (coracao) coracao.src = "imagens/coracao_vazio.png"
        vidas++
    }

    // Posições randômicas
    let posX = Math.max(0, Math.floor(Math.random() * largura) - 90)
    let posY = Math.max(0, Math.floor(Math.random() * altura) - 90)

    // Criar elemento DOM
    const mosquito = document.createElement('img')
    mosquito.src = 'imagens/mosquito.png'
    mosquito.id = 'mosquito-alvo'
    mosquito.className = `${getTamanho()} ${getLado()}`
    mosquito.style.position = 'absolute'
    mosquito.style.left = `${posX}px`
    mosquito.style.top = `${posY}px`

    // Efeito: Barulho do mosquito ao aparecer (1 segundo)
    playEfeitoUmSegundo(sons.mosquito)

    // Evento de Clique
    mosquito.onclick = function() {
        playEfeitoUmSegundo(sons.batida) // Barulho de batida (1 segundo)
        this.remove()
    }

    document.body.appendChild(mosquito)
}

// 7. Helpers (Funções Auxiliares)
function getTamanho() {
    const tipos = ['mosquito1', 'mosquito2', 'mosquito3', 'mosquito4', 'mosquito5']
    return tipos[Math.floor(Math.random() * tipos.length)]
}

function getLado() {
    return Math.random() < 1.0 ? 'ladoA' : 'ladoB'
}

// 8. Inicialização do Loop do Jogo
const loopMosquito = setInterval(criarMosquito, spawnIntervalo)

// Estilo do Cursor
document.body.style.cursor = "url('imagens/mata_mosca.png'), auto"