# Fernando R. L. Contreras

Site pessoal, publicado em https://feraul.github.io

## Como editar

Abra **https://feraul.github.io/editor.html**, mude o que quiser vendo o site ao lado
e clique em **Publicar**. Também dá para editar à mão, como explicado abaixo.

Todo o conteúdo fica em **`data.js`**. Para mudar um texto, uma publicação
ou uma disciplina, abra esse arquivo aqui no GitHub, clique no lápis
(Edit), faça a mudança e clique em **Commit changes**. Em um ou dois minutos
o site está atualizado. Não há nada para instalar nem para rodar.

- Apagar um item é apagar o bloco entre `{` e `}` (com a vírgula depois).
- Adicionar é copiar um bloco, colar abaixo e trocar os textos.
- Uma lista vazia, como `people: []`, faz a seção sumir do site e do menu.
- Vídeos do FlowSim vão em `videos/` (formato .mp4) e materiais de aula em `files/`.
- Imagens novas vão na pasta `images/`, pelo botão **Add file > Upload files**.

## Arquivos

| Arquivo      | Para que serve                         |
|--------------|----------------------------------------|
| `data.js`    | Todo o conteúdo do site                |
| `index.html` | Visual e funcionamento (não precisa mexer) |
| `editor.html` | Editor visual do conteúdo             |
| `images/`    | Figuras e foto                         |
| `videos/`    | Simulações                             |
| `files/`     | PDFs e listas para os alunos           |
| `fonts/`, `katex/` | Letras e equações (não precisa mexer) |
| `.nojekyll`  | Diz ao GitHub para publicar sem processar |
