# Vidraçaria Master

A página atende quem está planejando uma obra comercial ou residencial e precisa identificar a solução em vidro e reunir os dados iniciais do orçamento. A ação principal leva ao formulário de briefing, com preparação local do resumo.

## Direção visual

A composição segue uma prancha de arquitetura. Linhas retas, volumes de grafite, fundo mineral e um único acento em bronze remetem aos perfis da fachada e à luz refletida pelo vidro. Barlow Condensed dá verticalidade aos títulos e DM Sans mantém o texto e os controles legíveis. A abertura usa uma fachada ilustrativa como peça dominante. As referências seguintes usam enquadramentos mais próximos para mostrar integração e transparência.

As cores editáveis ficam em `styles.css`. O grafite `#181a1a` é o fundo dos painéis escuros, o papel `#f1eee6` é a base de leitura no modo claro e o bronze `#efd096` indica ação sobre grafite. A base de espaçamento é de 8 px. A grade tem 12 colunas, os controles principais têm 54 px de altura e os demais oferecem no mínimo 44 px.

| Capítulo | Estrutura e função |
| --- | --- |
| Abertura | Fachada com composição assimétrica e CTA visível antes da foto no celular. |
| Soluções | Lista de serviços com links que preenchem o tipo de projeto no briefing. |
| Perspectiva | Vídeo de referência que acompanha a rolagem para mostrar reflexos do guarda-corpo. |
| Aplicações | Duas fotos em proporções diferentes, com legendas legíveis sem interação. |
| Processo | Linha do tempo vertical da primeira conversa à instalação. |
| Orçamento | Formulário lateral em desktop e sequência vertical no celular. |

## Publicação

- Sirva a raiz em hospedagem estática. Suba a pasta `media/` junto com o HTML, CSS e scripts.
- Configure `contactNumber` em `site.js` somente com o WhatsApp oficial no formato internacional com dígitos. Com o canal configurado, o botão encaminha o visitante ao WhatsApp com a mensagem preenchida. Sem ele, o navegador permite preparar e copiar o resumo localmente.
- As imagens da fachada e da sala são ilustrações geradas. O [vídeo da varanda](https://www.pexels.com/video/modern-architecture-with-glass-balcony-and-trees-40807485/) é de Alef Morais, no Pexels. Publique fotos de obras próprias e informações sobre cobertura somente depois de confirmadas. As licenças das fontes estão em `media/`.
- O vídeo carrega quando a seção se aproxima da área visível. As versões H.264 possuem quadros-chave a cada oito quadros. A distância do efeito é definida por `.film.is-interactive` em `styles.css`. A capa atende movimento reduzido, economia de dados e erro de mídia.

## Verificação

Teste 360 × 640, 390 × 844 e 1440 × 900 nos temas claro e escuro. Confira a primeira dobra, a seleção de serviço, o resumo e a cópia por teclado. Nas duas larguras, avance e volte no vídeo e confira que a preferência por movimento reduzido mantém a imagem sem baixar o MP4.
