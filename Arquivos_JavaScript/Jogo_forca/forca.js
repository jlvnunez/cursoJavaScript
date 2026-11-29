const tela = document.getElementById('tela')
const g = tela.getContext('2d')
const tecladoDiv = document.getElementById('teclado')
const btnNovo = document.getElementById('btn-novo')

const PALAVRAS = [
  'PYTHON', 'TECLADO', 'INTERNET', 'PROGRAMA',
  'ALGORITMO', 'SERVIDOR', 'MEMORIA', 'SENHA',
  'PARALELEPIPEDO', 'DESENVOLVIMENTO'
]

let palavra, letras, erros

function criaTeclado() {
  tecladoDiv.innerHTML = ''
  for (let i = 65; i <= 90; i++) {
    const letra = String.fromCharCode(i)
    const btn = document.createElement('button')
    btn.textContent = letra
    btn.className = 'tecla'
    btn.id = 'tecla-' + letra
    btn.type = 'button'
    btn.addEventListener('click', () => tentarLetra(letra))
    tecladoDiv.appendChild(btn)
  }
}

function novo() {
  const sorteio = Math.floor(Math.random() * PALAVRAS.length)
  palavra = PALAVRAS[sorteio]
  letras = []
  erros = 0
  btnNovo.style.display = 'none'
  criaTeclado()
  desenha()
}

function linha(x1, y1, x2, y2) {
  g.beginPath()
  g.moveTo(x1, y1)
  g.lineTo(x2, y2)
  g.stroke()
}

const BONECO = [
  () => { g.beginPath(); g.arc(250, 110, 22, 0, Math.PI * 2); g.stroke() },
  () => linha(250, 132, 250, 210),
  () => { linha(250, 150, 215, 185); linha(215, 185, 207, 180) },
  () => { linha(250, 150, 285, 185); linha(285, 185, 293, 180) },
  () => { linha(250, 210, 225, 265); linha(225, 265, 210, 265) },
  () => { linha(250, 210, 275, 265); linha(275, 265, 290, 265) }
]

function ganhou() {
  return [...palavra].every((c) => letras.includes(c))
}

function tentarLetra(c) {
  const fim = erros === 6 || ganhou()
  if (fim || !/^[A-Z]$/.test(c) || letras.includes(c)) return

  letras.push(c)
  const acertou = palavra.includes(c)
  if (!acertou) erros++

  const btn = document.getElementById('tecla-' + c)
  if (btn) {
    btn.disabled = true
    btn.classList.add(acertou ? 'certa' : 'errada')
  }

  desenha()
}

function desenha() {
  g.fillStyle = '#fdf6e3'
  g.fillRect(0, 0, 400, 400)

  g.strokeStyle = '#3b2f2f'
  g.lineWidth = 6
  g.lineCap = 'round'

  linha(60, 300, 200, 300)
  linha(110, 300, 110, 50)
  linha(110, 50, 250, 50)
  linha(250, 50, 250, 88)

  for (let i = 0; i < erros; i++) BONECO[i]()

  if (erros === 6) {
    g.lineWidth = 3
    linha(238, 102, 246, 110); linha(246, 102, 238, 110)
    linha(254, 102, 262, 110); linha(262, 102, 254, 110)
  }

  const perdeu = erros === 6
  const fim = perdeu || ganhou()
  const mostra = [...palavra].map((c) => (letras.includes(c) || perdeu ? c : '_'))
  const textoPalavra = mostra.join(' ')

  g.fillStyle = '#3b2f2f'
  g.textAlign = 'center'

  // Ajusta a fonte automaticamente para palavras longas caberem com folga
  let tamanhoFonte = 28
  g.font = `bold ${tamanhoFonte}px monospace`
  while (g.measureText(textoPalavra).width > 360 && tamanhoFonte > 12) {
    tamanhoFonte--
    g.font = `bold ${tamanhoFonte}px monospace`
  }

  g.fillText(textoPalavra, 200, 350)

  const erradas = letras.filter((c) => !palavra.includes(c)).join(' ')
  g.font = 'bold 16px monospace'

  if (ganhou()) {
    g.fillStyle = '#4c7a34'
    g.fillText('VOCÊ GANHOU!', 200, 385)
  } else if (perdeu) {
    g.fillStyle = '#a8323e'
    g.fillText('ENFORCADO!', 200, 385)
  } else {
    g.fillText('Erradas: ' + erradas, 200, 385)
  }

  if (fim) {
    document.querySelectorAll('.tecla').forEach((b) => (b.disabled = true))
    btnNovo.style.display = 'block'
  }
}

document.addEventListener('keydown', (e) => {
  const fim = erros === 6 || ganhou()
  if (fim && e.key === 'Enter') return novo()
  tentarLetra(e.key.toUpperCase())
})

novo()
