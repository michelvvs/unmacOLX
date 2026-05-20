# OLX Term Filter

Uma extensão simples para o Google Chrome que permite filtrar e ocultar anúncios na OLX Brasil baseado em termos de busca definidos por você. Por exemplo, se você estiver buscando por "notebook" mas quiser remover dos resultados qualquer anúncio que tenha "macbook" no título, basta adicionar a palavra na extensão.

## Funcionalidades

- Adicionar palavras-chave (termos) que você deseja excluir dos resultados de pesquisa.
- Remove automaticamente os anúncios que contêm esses termos no título enquanto a página carrega.
- Lida com rolagem infinita/atualização dinâmica da página.
- Funciona em qualquer página do domínio `*.olx.com.br`.

## Como Instalar

Como esta extensão ainda está em desenvolvimento e não foi publicada na Chrome Web Store, você pode instalá-la localmente:

1. Baixe ou clone este repositório para o seu computador.
2. Abra o Google Chrome e acesse a página de extensões digitando `chrome://extensions/` na barra de endereços.
3. Ative o "Modo do desenvolvedor" (Developer mode) no canto superior direito da página.
4. Clique no botão "Carregar sem compactação" (Load unpacked) que aparecerá no canto superior esquerdo.
5. Selecione a pasta onde você salvou este repositório (`unmacOLX`).
6. A extensão será instalada e o ícone do "Filtro OLX" aparecerá na barra de ferramentas do seu navegador.

## Como Usar

1. Acesse o site da OLX e faça a sua pesquisa normalmente.
2. Clique no ícone da extensão "Filtro OLX" na barra de ferramentas do Chrome.
3. Digite o termo que você deseja ocultar (ex: "macbook", "quebrado", "troca") e clique em "Add" ou pressione Enter.
4. Os anúncios que tiverem esse termo no título desaparecerão imediatamente da página.
5. Para remover um filtro, basta abrir a extensão novamente e clicar no "X" ao lado do termo. Os anúncios bloqueados voltarão a aparecer caso ainda estejam na página.

## Tecnologias

- HTML / CSS / Vanilla JavaScript
- Chrome Extension Manifest V3
