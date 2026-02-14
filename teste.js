/**
 * LÓGICA DO JOGO MATA MOSQUITO
 */

// 1. Definição de Variáveis Globais de Estado
var altura = 0
var largura = 0
var vidas = 1
var tempo = 15
var criaMosquitoTempo = 1500

// --- INCLUSÃO DO MATA-MOSCA NO CURSOR ---
// Aplicamos o estilo diretamente no body via JS. 
// O 'auto' é o fallback caso a imagem falhe.
document.body.style.cursor = "url('imagens/mata_mosca.png'), auto"

// 2. Sistema de Áudio
const somBatida = new Audio('audio/batida.mp3')
const musicaFundo = new Audio('audio/musica.mp3')
musicaFundo.loop = true
musicaFundo.volume = 0.4

// 3. Captura da Dificuldade via URL
var nivel = window.location.search.replace('?', '')

if (nivel === 'normal') {
    criaMosquitoTempo = 1500
} else if (nivel === 'dificil') {
    criaMosquitoTempo = 1000
} else if (nivel === 'chucknorris') {
    criaMosquitoTempo = 750
}

// 4. Ajuste Dinâmico da Área do Jogo
function ajustaTamanhoPalcoJogo() {
    altura = window.innerHeight
    largura = window.innerWidth
}
ajustaTamanhoPalcoJogo()

// Inicia a música ao primeiro clique
document.body.onclick = function() {
    musicaFundo.play()
}

// 5. Controle do Cronômetro
var cronometro = setInterval(function() {
    tempo -= 1

    if (tempo < 0) {
        clearInterval(cronometro)
        clearInterval(criaMosquitoLoop)
        window.location.href = 'vitoria.html'
    } else {
        document.getElementById('cronometro').innerHTML = tempo
    }
}, 1000)

// 6. Função Principal: Criação e Gestão do Mosquito
function posicaoRandomica() {

    // Lógica de Vidas
    if (document.getElementById('mosquito')) {
        document.getElementById('mosquito').remove()

        if (vidas > 3) {
            window.location.href = 'fim_de_jogo.html'
        } else {
            document.getElementById('v' + vidas).src = "imagens/coracao_vazio.png"
            vidas++
        }
    }

    // Gerar coordenadas
    var posicaoX = Math.floor(Math.random() * largura) - 90
    var posicaoY = Math.floor(Math.random() * altura) - 90

    posicaoX = posicaoX < 0 ? 0 : posicaoX
    posicaoY = posicaoY < 0 ? 0 : posicaoY

    // Criar o elemento HTML
    var mosquito = document.createElement('img')
    mosquito.src = 'imagens/mosquito.png'
    mosquito.className = tamanhoAleatorio() + ' ' + ladoAleatorio()
    mosquito.style.left = posicaoX + 'px'
    mosquito.style.top = posicaoY + 'px'
    mosquito.style.position = 'absolute'
    mosquito.id = 'mosquito'

    // EVENTO: Acertar o mosquito
    mosquito.onclick = function() {
        somBatida.play() 
        this.remove()    
    }

    // Comportamento Especial: Modo Chuck Norris
    if (nivel === 'chucknorris') {
        let mutacao = setInterval(() => {
            if (document.getElementById('mosquito')) {
                document.getElementById('mosquito').className = tamanhoAleatorio() + ' ' + ladoAleatorio()
            } else {
                clearInterval(mutacao)
            }
        }, 300)
    }

    document.body.appendChild(mosquito)
}

// 7. Funções Auxiliares
function tamanhoAleatorio() {
    var classe = Math.floor(Math.random() * 5) 
    
    switch(classe) {
        case 0: return 'mosquito1'
        case 1: return 'mosquito2'
        case 2: return 'mosquito3'
        case 3: return 'mosquito4'
        case 4: return 'mosquito5'
    }
}

function ladoAleatorio() {
    var classe = Math.floor(Math.random() * 2)
    return classe === 0 ? 'ladoA' : 'ladoB'
}

// 8. Início do Loop do Jogo
var criaMosquitoLoop = setInterval(function() {
    posicaoRandomica()
}, criaMosquitoTempo)