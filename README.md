# Solicitação de Nota Fiscal

Formulário de Solicitação de NF que se preenche sozinho a partir de uma pasta com três arquivos. Funciona no navegador, pode ser instalado como aplicativo (PWA) e roda sem internet depois de instalado. Os arquivos ficam no seu computador e nenhum dado é enviado para a internet.

## Como usar

1. Abra o app e clique em **Carregar pasta** (ou **Selecionar arquivos**, ou arraste os arquivos para a tela).
2. Escolha a pasta com os três arquivos:
   - **Planilha de retrabalho**: colunas `ITEM` e `SALDO_UN` (ex.: `FOCUS_01_12_26.xlsx`).
   - **Itens ativos**: coluna `ITEM_NO` (abas `ATIVOS_EV` / `ATIVOS_UD`).
   - **Custos (preço dos produtos)**: colunas `ITEM` e `CUSTO` (aba `CUSTOS`).
3. Confira o quadro de avisos, ajuste o que for preciso e clique em **Imprimir**.

Os arquivos são reconhecidos pelas colunas, não pelo nome. Podem estar em arquivos separados ou na mesma planilha (.xlsx, .xlsm, .ods ou .csv). Se a pasta tiver várias planilhas de retrabalho, só a **mais recente** (pela data de modificação do arquivo) é usada; as outras aparecem como ignoradas no quadro de avisos. Itens ativos e custos também priorizam o arquivo mais novo.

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
2. Envie todos os arquivos desta pasta para a raiz do repositório (**Add file ▸ Upload files** e arraste tudo, incluindo a pasta `icons`).
3. Vá em **Settings ▸ Pages**, em *Build and deployment* escolha **Deploy from a branch**, branch `main`, pasta `/ (root)`, e salve.
4. Em alguns minutos o app estará em `https://SEU-USUARIO.github.io/solicitacao-nf/`.

## Instalar

- **Chrome ou Edge (computador)**: abra o endereço e clique no ícone de instalar na barra de endereços (ou menu ▸ *Instalar Solicitação de Nota Fiscal*).
- **Android**: menu do Chrome ▸ *Instalar app*. No celular a escolha de pasta é limitada; use **Selecionar arquivos**.

## Atualizar uma nova versão

Troque os arquivos no repositório e aumente o número de `VERSAO` em `sw.js` (ex.: `nf-v2`). O app instalado pega a versão nova ao ser aberto com internet.

## Estrutura

```
index.html              formulário e toda a lógica
manifest.webmanifest    dados do aplicativo instalável
sw.js                   cache para uso sem internet
icons/                  ícones do aplicativo
.nojekyll               evita processamento do Jekyll no GitHub Pages
```
