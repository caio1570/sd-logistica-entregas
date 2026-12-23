# Logística e Entregas – Serviços Distribuídos 2026/2027

Trabalho prático de grupo da UC de Serviços Distribuídos (TPSI – ESTG, IPVC).

## Elementos do grupo

| Nome | Número |
|---|---|
|Caio Feijó| 36326 |
| Afonso Paiva | 36343 |


## Tema

**Tema 3 – Logística e Entregas.** Sistema de gestão de encomendas e entregas, com atribuição a estafetas e consulta do estado logístico.

Regras de negócio principais:
- Uma entrega só pode ser atribuída a um estafeta ativo.
- As transições de estado seguem uma sequência válida (criada → atribuída → recolhida → em trânsito → entregue).
- Uma entrega entregue ou cancelada não regressa a um estado inicial.
- O histórico de rastreio preserva a ordem temporal dos eventos.

## Arquitetura

- **API REST principal** (Node.js/Express, porta 3000): utilizadores, autenticação JWT, encomendas, volumes, estafetas e entregas.
- **Serviço de Rastreio** (Node.js/Express, porta 4000): regista e disponibiliza o histórico de estados e localizações das entregas.
- **PostgreSQL**: persistência, com volume persistente.

Os serviços comunicam por REST/HTTP dentro da rede do Docker Compose. Os diagramas de arquitetura, modelo de dados e estados estão em [`docs/`](docs/).

## Estrutura do repositório

```
services/
  api/          API REST principal
  rastreio/     Serviço de Rastreio
db/
  migrations/   criação das tabelas
  seeds/        dados de exemplo
docs/           OpenAPI, diagramas e documento de enquadramento
tests/          testes automáticos
.env.example    variáveis de ambiente (sem credenciais reais)
```

## Como executar

_Em construção._

## Utilização de IAGen

Caio Feijó - Utilizei a IAGen como ferramenta de auxílio à tarefas mais demoradas, como a estruturação das pastas dentro do VS Code e deixar o README mais organizado.
