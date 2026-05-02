# Gestao Cliente API

Projeto Java com Spring Boot e MongoDB para gerenciamento de `Cliente` e `TermoUso`.

## Tecnologias

- Java 17
- Spring Boot
- Spring Web
- Spring Data MongoDB
- Maven

## Estrutura

```text
src
└── main
    ├── java/com/gestaocliente
    │   ├── controller
    │   ├── exception
    │   ├── model
    │   ├── repository
    │   └── service
    └── resources
```

## Configuracao

O arquivo `src/main/resources/application.properties` ja vem configurado para um MongoDB local:

```properties
spring.data.mongodb.uri=mongodb://localhost:27017/gestao_cliente_db
```

Se necessario, altere a URI conforme o seu ambiente.

## Como executar no VS Code

1. Instale Java 17.
2. Tenha o MongoDB em execucao localmente.
3. Abra a pasta do projeto no VS Code.
4. Execute:

```bash
mvn spring-boot:run
```

Ou rode a classe `GestaoClienteApplication`.

## Endpoints

### Clientes

- `GET /api/clientes`
- `GET /api/clientes/{id}`
- `POST /api/clientes`
- `PUT /api/clientes/{id}`
- `DELETE /api/clientes/{id}`

Exemplo de payload:

```json
{
  "nome": "Maria Silva",
  "telefone": "(11) 99999-0000",
  "email": "maria@email.com",
  "termoUso": true
}
```

### Termos de Uso

- `GET /api/termos-uso`
- `GET /api/termos-uso/{id}`
- `POST /api/termos-uso`
- `PUT /api/termos-uso/{id}`
- `DELETE /api/termos-uso/{id}`

Exemplo de payload:

```json
{
  "descricao": "Termo de uso versao 1",
  "data": "2026-05-02T00:00:00.000+00:00",
  "status": true
}
```
