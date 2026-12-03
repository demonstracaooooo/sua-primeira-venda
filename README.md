# Sua Primeira Venda 3.0

Página estática de afiliado em português brasileiro. Abra o arquivo `index.html` ou sirva esta pasta com um servidor estático. O site foi feito com HTML, CSS e JavaScript nativos, sem instalação ou etapa de compilação.

## Atualizar a oferta

Edite `oferta.js` para atualizar produto, preço, parcelas, garantia, benefícios, módulos, imagens, vídeos e contato. Ao alterar valores ou endereço de pagamento, atualize também os valores de reserva em `index.html`, usados sem JavaScript. Confirme as condições no checkout e preserve o parâmetro de afiliado.

- Anúncio original do [produtor](https://heyinvestidor.com.br/spv3-kiwify/).
- [Checkout do afiliado](https://pay.kiwify.com.br/pFhcTot?afid=FIRUl7xK). O valor exibido no site corresponde à opção à vista deste checkout na conferência.
- O roteiro sobre tráfego orgânico é uma explicação editorial. Os itens da oferta são descritos separadamente em O treinamento e Acesso ao treinamento.

## Adicionar vídeos

Crie a pasta `videos/` na raiz. Use nomes como `videos/resultado-01.mp4` e indique o caminho no campo `arquivo`. Preencha `capa`, `origem` e, quando houver legendas, `legendas` com o caminho de um arquivo VTT. As mídias são próprias ou autorizadas e a origem de resultados de terceiros deve ficar visível. Os espaços ficam sinalizados como indisponíveis enquanto não houver arquivos.

Os campos `resultados` e `depoimentos` aceitam itens com `titulo`, `origem`, `texto`, `imagem` e `alt`. Para prova social, use somente materiais autênticos e autorizados.

## Hospedagem e segurança

Use um serviço estático que permita uso comercial e habilite HTTPS. `vercel.json` configura os cabeçalhos em um projeto comercial na Vercel. Em outros serviços, replique esses cabeçalhos de acordo com a configuração disponível. A página também usa uma política de conteúdo no próprio HTML. Pagamentos são feitos no domínio da Kiwify e a página não inclui formulários, armazenamento de dados de visitantes, rastreadores nem scripts de terceiros.

As artes da escultura esmeralda e do estúdio foram criadas com ImageGen. Capas e arte de encerramento usam recortes e tratamento dessas imagens.
