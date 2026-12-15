# Sala Sensorial — roteiro de apresentação

Roteiro para explicar o módulo novo da Sala Sensorial na plataforma ALT. O texto segue o que a tela faz hoje, na rota `/sensory-room`.

A página abre com o selo **Dados de demonstração** e o subtítulo **Unidade Demonstração CISALP**. Equipamentos, cenas, protocolos, pacientes, profissionais e sessões nascem de uma base local de exemplo. Cadastros e edições ficam na memória do navegador: ao recarregar a página, voltam ao exemplo inicial. Ainda não há gravação em API.

O acesso é só da hierarquia **secretaria**. Qualquer outro perfil que abra o endereço é enviado para a home. No menu, a opção fica na Central de Gestão, item **Sala Sensorial**.

## Como contar a ideia em uma frase

A sala sensorial deixa de ser só um espaço físico. A plataforma organiza o que existe na sala, monta cenas e protocolos, e mostra como as sessões estão evoluindo.

A cadeia da tela é esta:

1. **Equipamento** é o item da sala (luz, som, aroma, painel tátil).
2. **Cena** liga alguns equipamentos com intensidade, cor, efeito e conteúdo.
3. **Protocolo** encadeia cenas em etapas, com tempo e instrução para o profissional.
4. **Painel** lê as sessões já registradas e resume uso, engajamento e evolução.

## Ordem sugerida da demo

Comece pelo Painel, porque é o resultado que a gestão quer ver. Depois desça para Cenas, Protocolos e Equipamentos, para mostrar de onde aqueles números saem. Feche voltando ao Painel e abrindo o relatório.

| Momento | Onde clicar | O que a plateia deve entender |
| --- | --- | --- |
| 1 | Aba Painel | A gestão enxerga a sala no período |
| 2 | Aba Cenas, depois uma cena | A cena é o ambiente sensorial pronto |
| 3 | Aba Protocolos, depois um protocolo | O protocolo é o roteiro da sessão |
| 4 | Aba Equipamentos | O inventário da sala, por zona |
| 5 | Painel, exportar | A mesma leitura sai em planilha ou relatório |

Enquanto a página carrega, aparece um esqueleto no lugar dos números. A carga é curta e só marca o estado de espera.

---

## 1. Painel

Diga: “Aqui a secretaria acompanha a sala sem abrir sessão por sessão.”

### Filtros

No topo há quatro filtros:

- **Período:** últimos 30, 60 ou 90 dias. Ele muda indicadores e tabelas.
- **Área:** a profissão responsável, como integração sensorial, fonoaudiologia ou fisioterapia.
- **Profissional**
- **Paciente**

**Limpar filtros** só aparece depois que área, profissional ou paciente foi escolhido. O filtro de perfil das cenas não entra nessa limpeza.

Os gráficos de semana **não** seguem o seletor de 30, 60 ou 90 dias. Eles mostram sempre as **últimas 8 semanas**. Vale falar isso para ninguém achar que o gráfico e os cartões usam a mesma janela.

### Oito indicadores

Primeira linha:

- Sessões realizadas
- Pacientes atendidos
- Duração média, em minutos
- Sessões com protocolo interrompidas

Segunda linha:

- Engajamento médio, numa escala de 1 a 5
- Percentual de etapas com regulação estável
- Percentual de sessões com evolução parcial ou meta atingida
- Pacientes com engajamento em alta, no formato “X de Y”

Engajamento em alta compara a primeira sessão pontuada com a última do paciente no período. Só conta quem subiu.

### Sessões por semana e atenção

À esquerda, um gráfico de barras com o volume semanal. À direita, o bloco **Atenção**. Ele lista pacientes ativos sem sessão concluída há mais de 15 dias. Se todos foram atendidos nesse prazo, a mensagem é que não há pendência.

### Evolução terapêutica

Dois gráficos de linha:

- Engajamento médio por semana, de 1 a 5
- Percentual de etapas com regulação estável por semana

Semana sem sessão fica sem ponto. Se o filtro não tiver registro, o gráfico avisa.

Abaixo, a tabela **Evolução por paciente** traz:

- nome
- áreas atendidas no período
- quantidade de sessões
- engajamento da primeira sessão até a última
- tendência: em alta, em queda, estável, ou só uma sessão
- resultado da última sessão: meta atingida, evolução parcial, estagnação ou regressão

### Resultados por área

Uma linha por profissão presente no filtro, com pacientes, sessões, engajamento médio, regulação estável e percentual de evolução ou meta atingida.

### Operação da sala

Três leituras de uso:

- protocolos mais usados
- cenas mais usadas, contadas pelas etapas das sessões
- sessões por profissional, com a área de cada um

### Exportar

O texto deixa claro que a exportação respeita o período e os filtros.

- **Sessões em planilha (CSV)** baixa `sala-sensorial-sessoes.csv`, com paciente, profissional, área, protocolo, data, duração, engajamento e resultado.
- **Relatório gerencial (PDF)** abre a visão de impressão. O botão **Baixar PDF** chama a impressão do navegador. **Painel** volta para o dashboard.

O relatório repete período, filtros e a data, e organiza: resultados por área, evolução por paciente, engajamento, regulação, protocolos mais usados e sessões por profissional. No rodapé há o aviso de que o documento trata dados de saúde de crianças, com uso restrito à equipe da instituição.

---

## 2. Cenas

Diga: “A cena é o clima da sala: o que liga, em que intensidade e para qual perfil de criança.”

A lista é um mosaico de cartões. Cada cartão mostra a faixa de cor da luz principal, o nome, o objetivo, a intensidade, a descrição, os perfis indicados, avisos e os equipamentos ligados.

Objetivos possíveis: acalmar, alertar, organizar e explorar. Intensidade: baixa, média e alta.

Perfis terapêuticos, usados no filtro e na indicação:

- evita estímulos
- busca estímulos
- responde pouco
- em sobrecarga ou crise

O filtro **Perfil indicado** reduz os cartões. A contagem ao lado diz quantas cenas restaram. Cena inativa fica marcada e visualmente apagada.

Em cada cartão:

- **Editar e pré-visualizar** abre o editor
- **Duplicar** cria uma cópia com o sufixo “(cópia)”, já ativa
- **Inativar** ou **Reativar** tira ou devolve a cena de uso, sem apagar

Exemplos que já vêm na base: Fundo do mar suave, Floresta calma, Céu estrelado e Exploração tátil.

### Editor da cena

**Nova cena** abre um rascunho sem nome, objetivo acalmar, intensidade baixa e nenhum equipamento ligado. O nome é obrigatório para salvar.

Campos:

- nome
- objetivo
- descrição
- intensidade geral
- perfil terapêutico indicado, em seleção múltipla

A tabela **Equipamentos na cena** lista o inventário ativo. Cada linha liga ou desliga o item.

O que dá para ajustar depende da categoria:

- **Luz:** intensidade, cor e efeito fixo, pulsante lento ou piscante
- **Som:** intensidade e o conteúdo, por exemplo “som de ondas”
- **Projeção e aroma:** o conteúdo, por exemplo “peixes nadando devagar” ou “capim-limão”
- **Demais itens:** só entram ligados ou desligados

Se a cena já entra em algum protocolo, um aviso diz em quantos protocolos ela é usada e que a alteração vale para as próximas sessões.

### Pré-visualização

Ao lado do formulário, um desenho da sala reage à configuração:

- a parede pega a cor e a intensidade da luz principal
- a projeção mostra o texto do conteúdo
- tubo de bolhas, fibra óptica, painel tátil, balanço e peso aparecem quando aqueles equipamentos estão na cena
- a legenda resume luz, som e aroma

Avisos calculados, para a apresentação e para a segurança da tela:

- **Luz piscante:** o efeito não é reproduzido na prévia
- **Contém aroma**
- volume máximo do som, no formato “até X%”
- **Sem avisos**, quando nada disso se aplica

**Salvar cena** volta para a lista. Sem nome, a tela pede o nome e não grava.

---

## 3. Protocolos

Diga: “O protocolo é o roteiro. Cada etapa tem um tempo, uma cena e uma instrução para quem conduz.”

A tabela mostra nome, para quem é indicado, uma linha do tempo colorida pelas cenas, quantidade de etapas, duração total, versão, quantas sessões de exemplo usaram aquele protocolo, status e ações.

A linha do tempo é proporcional aos minutos: uma etapa de 10 minutos ocupa o dobro de uma de 5.

Ações: editar, duplicar e inativar ou reativar. A cópia nasce na versão 1, ativa, com “(cópia)” no nome.

### Editor do protocolo

**Novo protocolo** começa com uma etapa chamada Acolhimento, 5 minutos, e a primeira cena ativa.

Campos gerais:

- nome, obrigatório
- profissão responsável
- objetivo
- indicado para
- contraindicações
- o que observar

Em cada etapa:

- nome
- duração em minutos, no mínimo 1
- cena; se a cena tem luz piscante, a opção avisa isso no nome
- instrução ao profissional
- subir, descer ou remover

Não dá para apagar a última etapa. **Adicionar etapa** inclui outra, também de 5 minutos. O total de minutos fica visível acima da lista.

Se o protocolo **já foi usado em sessão** e é editado, salvar sobe a versão. As sessões antigas continuam associadas à versão anterior. Um aviso explica isso antes de salvar. Protocolo novo, ou que ainda não foi usado, mantém a versão atual.

Sem nome, ou com etapa sem nome, sem duração válida ou sem cena, o salvamento é bloqueado.

---

## 4. Equipamentos

Diga: “Antes da cena, a instituição descreve o que realmente existe na sala.”

O texto de abertura explica que o cadastro de exemplo segue os itens do checklist da prova de conceito e pode ser personalizado por instituição.

Os itens são agrupados por zona:

- Relaxamento e regulação
- Imersiva
- Tátil e motora
- Foco e atenção
- Todas

Cada linha mostra ícone e nome, categoria, sistema sensorial, controle, em quantas cenas o item entra, status e inativar ou reativar.

O controle de todos os itens de exemplo é **Manual**. Um aviso no fim da aba deixa isso explícito: o controle automático só entra quando o equipamento tiver integração. Na prova de conceito, o profissional aplica a cena no próprio aparelho.

**Novo equipamento** abre um formulário com nome, zona, categoria e sistema sensorial. O nome é obrigatório. O item nasce ativo. Não há edição do equipamento já cadastrado, só ativar, inativar ou incluir outro.

Categorias: luz, som, projeção, aroma, tátil, movimento, imersivo, digital, controle e outro. Sistemas: visual, auditivo, olfativo, tátil, vestibular, proprioceptivo e nenhum.

Alguns itens da base, para citar na fala: iluminação de teto colorida, painel de LED, projetor imersivo, caixa de som, difusor de aroma, painel tátil, tubo de bolhas, balanço, fibra óptica, óculos de realidade virtual, piso interativo, cobertor com peso, tablet com o app e central de automação.

---

## O que não prometer nesta apresentação

- A tela não grava no servidor. Recarregar desfaz o que foi cadastrado na hora.
- Pacientes, profissionais e sessões do painel são leitura. Não há, nesta página, o botão de lançar uma sessão nova.
- O PDF é a impressão do navegador, não um arquivo gerado no servidor.
- O aviso de LGPD do relatório descreve a regra de uso. O registro em log de acesso ainda não é feito por esta tela.
- Luz piscante é sinalizada, mas a prévia não pisca de propósito.
- Só a secretaria entra no módulo.

## Frase de fechamento

A secretaria configura a sala, o profissional ganha um roteiro seguro para a sessão, e a gestão acompanha se a criança está mais engajada e regulada, com a opção de levar o recorte do período para uma planilha ou para um relatório.
