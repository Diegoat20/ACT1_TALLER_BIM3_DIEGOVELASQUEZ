# Mi Primer CRUD

Aplicacion de consola creada con TypeScript para administrar productos y clientes de una tienda.

## Caracteristicas

- Crear productos y clientes.
- Listar productos y clientes.
- Buscar productos y clientes por nombre o ID.
- Actualizar productos y clientes.
- Eliminar productos y clientes.
- Menu interactivo desde la consola.

## Tecnologias

- TypeScript
- Node.js
- prompt-sync
- pnpm

## Estructura

```text
src/
  data/
    ClientData.ts
    ProductData.ts
  models/
    ClientModel.ts
    ProductModel.ts
  service/
    ClientService.ts
    ProductService.ts
  index.ts
```

## Modelos principales

### Product

Un producto tiene:

- `id`
- `name`
- `price`
- `stock`

### Client

Un cliente tiene:

- `id`
- `name`
- `email`
- `phone`
- `type`
- `status`

Los tipos de cliente disponibles son:

- `Regular`
- `Corporate`
- `VIP`

Los estados disponibles son:

- `Active`
- `Inactive`

## Funcionamiento

Al ejecutar el proyecto se muestra un menu principal con opciones para administrar productos o clientes. Cada seccion tiene su propio CRUD completo y permite regresar al menu principal.
