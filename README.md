# Configurador moderno de balões

Protótipo V1 de um configurador moderno para balões personalizados, criado em **HTML/CSS/JS** com **prévia em SVG** e estrutura pensada para futura integração com **WordPress / Contact Form 7** ou evolução para plugin.

## Demo pública

- https://base-c.ridolfiweb.com.br/baloes-personalizados/

## Recursos atuais

- Seleção de **tipo do balão** (`Ar` / `Gás`)
- Seleção de **cor do balão** com 31 opções
- Seleção de **cor do carimbo** com 17 opções
- Prévia visual em tempo real com SVG
- Painel demonstrando o mapeamento de campos para **Contact Form 7**
- Comportamento ajustado para manter a prévia visível no desktop durante o scroll

## Estrutura

- `index.html` — estrutura da interface
- `style.css` — layout, visual moderno e responsividade
- `app.js` — dados das opções, renderização da prévia e sincronização dos campos

## Integração futura com Contact Form 7

Exemplo de campos ocultos no CF7:

```txt
[hidden tipo_balao id:tipo_balao]
[hidden cor_balao id:cor_balao]
[hidden cor_carimbo id:cor_carimbo]
```

## Próximos passos sugeridos

- Permitir texto customizado ou upload de logo no carimbo
- Integrar com formulário real do Contact Form 7
- Encapsular o configurador como componente reutilizável ou plugin WordPress
- Adicionar regras de combinações, quantidade e precificação
