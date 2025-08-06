# Podcast Manager

## Descrição

Um app ao estilo Netflix, onde possa centralizar diferentes episódios de podcast separadamente por categoria.

## Domínio

Podcasts feitos em vídeo

## Como

### Features

- Listar os episódios podcasts em sessões de categorias

### Como vou implementar:

Vou retornar uma API REST (json), o nome podcast, nome do episódio, imagem de capa, link para acesso, categoria

```json
[
  {
    "podcast": "flow",
    "episode": "CORE FALANDO BALELA #159",
    "videoId": "JjixcBxLmTU",
    "category": ["humor", "gamer", "influencer"]
  },
  {
    "podcast": "balela",
    "episode": "LUCAS INUTILISMO FALANDO BALELA #009",
    "videoId": "Uqw1L_cyVDo",
    "category": ["humor", "musica", "aleatoriedade"]
  },
  {
    "podcast": "balela",
    "episode": "CELLBIT FALANDO BALELA #063",
    "videoId": "jWLDGWfJRpo",
    "category": ["humor", "gamer", "misterio"]
  }
]
```
