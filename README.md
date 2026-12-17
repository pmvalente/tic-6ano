# TIC · 6.º ano

Site com as aulas de TIC do 6.º ano, passo a passo, para os alunos seguirem ao seu ritmo.

**Site:** https://pmvalente.github.io/tic-6ano/

- **2.º período – Pensamento computacional e programação** (9 aulas): algoritmos, Scratch e micro:bit.
- **3.º período – Investigar, criar e partilhar** (8 aulas): segurança online, pesquisa e projeto em grupo (Forms, Excel e PowerPoint).

Cada aula tem explicação, desafios, a ficha em PDF e um quiz. Cada período tem uma página **Socorro!** com os problemas mais comuns.

## Ficheiros

| Ficheiro | Conteúdo |
|---|---|
| `index.html` | Página inicial: escolher o período |
| `2_periodo_programacao/`, `3_periodo_investigar/` | `index.html`, `aula01.html`…, `ajuda.html` (Socorro!) |
| `…/assets/estilo.css`, `…/assets/quiz.js` | Aspeto e quizzes. **Estão repetidos nas duas pastas: alterar os dois.** |
| `…/fichas/` | Fichas em PDF |
| `img/icones/` | Cópias dos ícones, só para a tabela deste README |

## Ícones dos botões

Os nomes dos botões aparecem com um pequeno desenho, parecido com o da aplicação (não são as imagens oficiais). Os desenhos estão no `assets/estilo.css`; a pasta `img/icones/` tem cópias só para esta tabela.

### Botão (nome escrito a negrito)

**Scratch**

| Ícone | Botão | Como escrever no HTML |
|---|---|---|
| <img src="img/icones/extensao.svg" width="22" alt=""> | Adicionar Extensão | `<b class="ic ic-extensao">Adicionar Extensão</b>` |
| <img src="img/icones/lingua.svg" width="22" alt=""> | Language (globo) | `<b class="ic ic-lingua">Language</b>` |
| <img src="img/icones/ator.svg" width="22" alt=""> | Escolher um Actor | `<b class="ic ic-ator">Escolher um Actor</b>` |
| <img src="img/icones/cenario.svg" width="22" alt=""> | Escolher um Cenário | `<b class="ic ic-cenario">Escolher um Cenário</b>` |
| <img src="img/icones/som.svg" width="22" alt=""> | Escolher um Som | `<b class="ic ic-som">Escolher um Som</b>` |
| <img src="img/icones/pintar.svg" width="22" alt=""> | Pintar | `<b class="ic ic-pintar">Pintar</b>` |

**MakeCode (micro:bit)**

| Ícone | Botão | Como escrever no HTML |
|---|---|---|
| <img src="img/icones/mc-novo.svg" width="22" alt=""> | Novo Projeto | `<b class="ic ic-mc-novo">Novo Projeto</b>` |
| <img src="img/icones/mc-transferir.svg" width="22" alt=""> | Transferir | `<b class="ic ic-mc-transferir">Transferir</b>` |
| <img src="img/icones/mc-partilhar.svg" width="22" alt=""> | Partilhar | `<b class="ic ic-mc-partilhar">Partilhar</b>` |

**Office 365**

| Ícone | Botão | Como escrever no HTML |
|---|---|---|
| <img src="img/icones/whiteboard.svg" width="22" alt=""> | Whiteboard | `<b class="ic ic-whiteboard">Whiteboard</b>` |
| <img src="img/icones/forms.svg" width="22" alt=""> | Forms | `<b class="ic ic-forms">Forms</b>` |
| <img src="img/icones/novo-formulario.svg" width="22" alt=""> | Novo Formulário | `<b class="ic ic-novo-formulario">Novo Formulário</b>` |
| <img src="img/icones/pre-visualizar.svg" width="22" alt=""> | Pré-visualizar | `<b class="ic ic-pre-visualizar">Pré-visualizar</b>` |
| <img src="img/icones/partilhar.svg" width="22" alt=""> | Partilhar | `<b class="ic ic-partilhar">Partilhar</b>` |
| <img src="img/icones/excel.svg" width="22" alt=""> | Abrir resultados no Excel | `<b class="ic ic-excel">Abrir resultados no Excel</b>` |
| <img src="img/icones/grafico.svg" width="22" alt=""> | Gráfico | `<b class="ic ic-grafico">Gráfico</b>` |
| <img src="img/icones/powerpoint.svg" width="22" alt=""> | PowerPoint | `<b class="ic ic-powerpoint">PowerPoint</b>` |
| <img src="img/icones/comentario.svg" width="22" alt=""> | Novo Comentário | `<b class="ic ic-comentario">Novo Comentário</b>` |
| <img src="img/icones/citacao.svg" width="22" alt=""> | Inserir Citação | `<b class="ic ic-citacao">Inserir Citação</b>` |
| <img src="img/icones/designer.svg" width="22" alt=""> | Designer | `<b class="ic ic-designer">Designer</b>` |
| <img src="img/icones/imagens.svg" width="22" alt=""> | Imagens | `<b class="ic ic-imagens">Imagens</b>` |
| <img src="img/icones/historico.svg" width="22" alt=""> | Histórico de Versões | `<b class="ic ic-historico">Histórico de Versões</b>` |

Num caminho como “Inserir → Gráfico”, separa em dois `<b>` e põe o ícone só no botão: `<b>Inserir</b> → <b class="ic ic-grafico">Gráfico</b>`.

### Ícone sozinho (no meio de uma frase)

| Ícone | O que é | Como escrever no HTML |
|---|---|---|
| <img src="img/icones/bandeira.svg" width="22" alt=""> | bandeira verde | `<span class="ic-so ic-bandeira" role="img" aria-label="…"></span>` |
| <img src="img/icones/parar.svg" width="22" alt=""> | sinal vermelho | `<span class="ic-so ic-parar" role="img" aria-label="…"></span>` |
| <img src="img/icones/definicoes.svg" width="22" alt=""> | engrenagem do Scratch | `<span class="ic-so ic-definicoes" role="img" aria-label="…"></span>` |
| <img src="img/icones/ficheiro.svg" width="22" alt=""> | menu Ficheiro do Scratch (folha) | `<span class="ic-so ic-ficheiro" role="img" aria-label="…"></span>` |
| <img src="img/icones/editar.svg" width="22" alt=""> | menu Editar do Scratch (lápis) | `<span class="ic-so ic-editar" role="img" aria-label="…"></span>` |
| <img src="img/icones/mostrar.svg" width="22" alt=""> | Mostrar (olho) | `<span class="ic-so ic-mostrar" role="img" aria-label="…"></span>` |
| <img src="img/icones/mc-definicoes.svg" width="22" alt=""> | engrenagem do MakeCode | `<span class="ic-so ic-mc-definicoes" role="img" aria-label="…"></span>` |
