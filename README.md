# Solicitação de Nota Fiscal

Formulário de Solicitação de NF que se preenche sozinho a partir de uma pasta com três arquivos. Funciona no navegador, pode ser instalado como aplicativo (PWA) e roda sem internet depois de instalado. Os arquivos ficam no seu computador e nenhum dado é enviado para a internet.

## Como usar

1. Abra o app e escolha como carregar:
   - **Carregar pasta**: começa um formulário novo com os dados da pasta. Havendo várias planilhas de retrabalho, entra só a **mais recente** (data de modificação).
   - **Selecionar arquivos** (ou arrastar para a tela): **todos** os retrabalhos escolhidos entram no mesmo formulário, somados por item. Novas seleções são acrescentadas ao que já está nele. Selecionar de novo um arquivo com o mesmo nome substitui o anterior.
2. Os arquivos necessários são:
   - **Planilha de retrabalho**: colunas `ITEM` e `SALDO_UN` (ex.: `FOCUS_01_12_26.xlsx`).
   - **Itens ativos**: coluna `ITEM_NO` (abas `ATIVOS_EV` / `ATIVOS_UD`).
   - **Custos (preço dos produtos)**: colunas `ITEM` e `CUSTO` (aba `CUSTOS`).
3. Confira o quadro de avisos, ajuste o que for preciso e clique em **Imprimir**. Para começar outro formulário, use **Limpar formulário**.

### Dados da pasta ao selecionar arquivos

- **Programa instalado no Windows (.exe)**: os itens ativos e os custos são lidos automaticamente da pasta onde estão os arquivos selecionados.
- **Navegador / PWA**: o navegador não permite ler a pasta sozinho. Se faltarem dados, clique em **Usar dados da pasta destes arquivos** e escolha a pasta. Eles ficam na memória enquanto o app estiver aberto.

Os arquivos são reconhecidos pelas colunas, não pelo nome. Podem estar separados ou na mesma planilha (.xlsx, .xlsm, .ods ou .csv). De cada arquivo é usada a primeira aba de retrabalho. Itens ativos e custos priorizam o arquivo mais novo. Alterações digitadas à mão são refeitas quando novos arquivos são carregados.

## Regras de cálculo

- **Qtd (PLT)**: número de linhas do item na planilha de retrabalho (1 linha = 1 palete).
- **Qtd (UN)**: soma de `SALDO_UN` do item.
- **Valor unitário**: `CUSTO` ÷ 1000 (mês mais recente). **Valor total** = unitário × unidades.
- **Descrição, peso bruto e líquido, volume**: vêm dos itens ativos. Peso bruto = `PESO_BRT` × qtd ÷ 1000; peso líquido = `PESO_LIQ` × qtd; volume = `VOLUME` × paletes.
- **Item que não está exatamente nas listas**: usa a média dos itens da mesma família (mesmos 5 primeiros caracteres e mesmo final, ex.: `P001`). Esses valores ficam em amarelo na tela e são listados no quadro de avisos. Se nada parecido existir, o preço usa 2,000.
- **Razão social**: escolhida pelo título da planilha de retrabalho quando contém o nome (ex.: "CARGA FOCUS").
- **Impressão**: a folha sai em uma única página A4 retrato, com o logotipo Wheaton Decor como marca d'água centralizada.
- **Pular linha entre itens**: ligado por padrão (8 itens por folha); desmarque para 16 itens por folha. Acima disso, o sistema cria mais folhas (botões ‹ ›) e cada folha é impressa separadamente.

## Publicar no GitHub Pages

1. Crie um repositório novo no GitHub (ex.: `solicitacao-nf`).
2. Envie todos os arquivos desta pasta para a raiz do repositório (**Add file ▸ Upload files** e arraste tudo, incluindo as pastas `build` e `icons`).
3. Vá em **Settings ▸ Pages**, em *Build and deployment* escolha **Deploy from a branch**, branch `main`, pasta `/ (root)`, e salve.
4. Em alguns minutos o app estará em `https://SEU-USUARIO.github.io/solicitacao-nf/`.

## Instalar no Windows (instalador .exe, recomendado)

O repositório já tem um fluxo do GitHub que gera o instalador sozinho:

1. Envie todos os arquivos para o repositório (incluindo as pastas `build` e `icons`).
   - O envio pelo site do GitHub costuma ignorar pastas que começam com ponto. Por isso, confira se existe `.github/workflows/instalador-windows.yml` no repositório. Se não existir, clique em **Add file ▸ Create new file**, digite o nome `.github/workflows/instalador-windows.yml` (as barras criam as pastas) e cole o conteúdo do arquivo `copiar-para-github/instalador-windows.yml`.
2. Abra a aba **Actions**, escolha **Gerar instalador Windows** e clique em **Run workflow**. Se a aba pedir, habilite os workflows.
3. Espere uns 3 a 5 minutos. Ao terminar, abra a execução e baixe o arquivo em **Artifacts ▸ instalador-windows** (dentro vem `Instalador-Solicitacao-NF-1.1.0.exe`).
4. Execute o instalador no computador. Ele cria o atalho na área de trabalho e no menu Iniciar, com o logotipo como ícone, e funciona sem internet.

Para gerar uma nova versão, rode o fluxo de novo (ou crie uma tag `v1.1.0`, que também publica o instalador em **Releases**). O Windows pode mostrar o aviso "SmartScreen" porque o instalador não é assinado digitalmente: clique em *Mais informações ▸ Executar assim mesmo*.

## Instalar pelo navegador (PWA)

Só funciona abrindo o endereço `https://` do GitHub Pages, nunca pelo arquivo no computador. Se já tinha instalado antes, **desinstale o app antigo** (Chrome: `chrome://apps` ▸ clique direito ▸ Remover) e abra o endereço com Ctrl+F5 antes de instalar de novo, senão o ícone antigo continua.

- **Chrome ou Edge (computador)**: abra o endereço e clique no ícone de instalar na barra de endereços (ou menu ▸ *Instalar Solicitação de Nota Fiscal*).
- **Android**: menu do Chrome ▸ *Instalar app*. No celular a escolha de pasta é limitada; use **Selecionar arquivos**.

## Atualizar uma nova versão

Troque os arquivos no repositório e aumente o número de `VERSAO` em `sw.js` (a atual é `nf-v4`; a próxima, `nf-v5`). O app instalado pega a versão nova ao ser aberto com internet.

## Estrutura

```
index.html              formulário e toda a lógica
main.js, preload.js, package.json   empacotamento do instalador Windows (Electron)
.github/workflows/      gera o instalador .exe no GitHub
build/icon.ico          ícone do instalador
manifest.webmanifest    dados do aplicativo instalável
sw.js                   cache para uso sem internet
icons/                  ícones do aplicativo
.nojekyll               evita processamento do Jekyll no GitHub Pages
```
