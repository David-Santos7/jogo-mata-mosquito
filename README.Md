🦟 Mata Mosquito - Game

Um jogo interativo desenvolvido para praticar a manipulação dinâmica do DOM, lógica de temporização e gerenciamento de recursos de áudio em ambiente web. O desafio consiste em eliminar o maior número de mosquitos antes que o tempo acabe ou que o jogador perca suas 3 vidas.
🎯 Objetivo do Projeto

Este projeto foi construído durante a transição de carreira para o Front-end, aplicando conceitos avançados de JavaScript, como o tratamento de políticas de autoplay de áudio dos navegadores modernos e a criação de loops dinâmicos de execução.
🚀 Funcionalidades

    Ajuste Dinâmico de Palco: O jogo detecta automaticamente as dimensões do navegador (window.innerHeight/innerWidth) para garantir que o mosquito sempre surja dentro da área visível.

    Três Níveis de Dificuldade: * Normal: Spawn a cada 1.5s.

        Difícil: Spawn a cada 1.0s.

        Chuck Norris: Spawn a cada 0.75s.

    Sistema de Áudio Sincronizado: * Trilha sonora de fundo (loop).

        Efeito de batida ao acertar o alvo (travado em 1s).

        Zunido do mosquito ao surgir na tela (travado em 1s).

    Controle de Vidas: Sistema de corações dinâmicos que monitora a perda de pontos de vida ao deixar o mosquito sumir sozinho.

🛠️ Tecnologias Utilizadas

    HTML5 & CSS3: Estrutura e estilização responsiva.

    JavaScript (ES6+): Lógica central, manipulação do DOM e Audio API.

    Bootstrap 4: Utilizado na tela inicial para garantir um layout limpo e alinhado.

🧠 Desafios de Engenharia Resolvidos
🔊 Política de Autoplay

Navegadores modernos bloqueiam sons automáticos. Implementei um Event Listener que aguarda a primeira interação do usuário no palco do jogo para "destravar" o contexto de áudio, garantindo que a música comece sem erros no console.
⏱️ Controle Preciso de Buffers

Utilizei setTimeout combinado com audio.pause() para forçar que os efeitos sonoros durem exatamente 1 segundo, independente da duração original do arquivo de áudio, evitando poluição sonora.
📂 Como rodar o projeto

    Clone este repositório.

    Certifique-se de ter as pastas imagens/ e audio/ com os arquivos necessários.

    Abra o arquivo index.html em qualquer navegador moderno.

Desenvolvido por David | Professor de Linguagens e Estudante de Ciência da Computação.