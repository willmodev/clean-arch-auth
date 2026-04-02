## Plan: Clean Architecture & DDD Foundation (NotebookLM Aligned)

Evolución de la estructura actual hacia un diseño robusto de Domain-Driven Design y Clean Architecture en Node.js y TypeScript, siguiendo estrictamente las directrices recomendadas en "Clean Architecture and Domain-Driven Design in Node.js".

**Steps**
1. **Reestructurar en 4 Capas Principales:** Mover tu código actual para encajar en el patrón exacto sugerido:
   - `src/domain/` (Entities, Value Objects, Events, Ports/Interfaces)
   - `src/application/` (Use Cases/Commands/Queries, DTOs, Mappers)
   - `src/infrastructure/` (Persistence/Repositories, External services, DI Container)
   - `src/presentation/` (Renombrar `interface/http` a `presentation/` conteniendo controllers, routes, middlewares)

2. **Crear Entidades y Value Objects (Dominio Puro):** Implementar la clase `User` como entidad con identidad, y crear clases inmutables (Value Objects) para encapsular la validación de primitivos (ej. `Email`, `Password`). Esto elimina la "Anemia del modelo".

3. **Implementar Patrón CQRS y DTOs (Aplicación):** Separar los Casos de Uso actuales introduciendo DTOs de entrada y salida apoyados por *Mappers*, asegurando que el Dominio no se filtre a la presentación.

4. **Implementar "Thin Controllers" en Express:** Refactorizar los controladores para que **solo** manejen requests HTTP, usen Zod/Joi para validar esquemas, llamen al Caso de Uso y retornen HTTP. Cero lógica de negocio adentro.

5. **Configurar Data Mappers en Repositorios (Infraestructura):** Tu `SequelizeUserRepository` (o el ORM que declares) NO debe devolver `UserModel`. Debe actuar traduciendo la entidad de DB -> Entidad de Dominio `User` (y viceversa). Esta es una regla estricta: separación total entre Persistencia y Dominio.

6. **Manejo de Errores Global:** Implementar un middleware de errores de Express centralizado en `presentation/middlewares/errorHandler.ts` que capture Excepciones de Dominio agnósticas (ej. `AppError`) y las mapée a códigos HTTP (400, 404, etc.) en JSON estructurado.

7. **Inyección de Dependencias (DI):** Mantener/Ajustar el Container (idealmente usando `tsyringe` o herramientas sugeridas) en la capa de Infraestructura ("Composition Root") para inyectar repositorios de BD.

**Relevant files**
- `src/presentation/` — Renombrado de la carpeta `interface` completa.
- `src/presentation/http/middlewares/errorMiddleware.ts` — Manejador global JSON.
- `src/domain/value-objects/Email.ts` — Smart constructor para validación inmutable.
- `src/domain/entities/User.ts` — Entidad rica sin dependencias a Sequelize.
- `src/application/dtos/` y `src/application/mappers/` — Conversiones de datos aisladas.
- `src/infrastructure/repositories/SequelizeUserRepository.ts` — Implementación del mapper BD <-> Entity.

**Verification**
1. **Regla de Dependencia:** Inspeccionar `src/domain/` para garantizar `0` imports de express, bases de datos o libs externas (todo apuntando hacia adentro).
2. Los controladores solo instancian o resuelven casos de uso, manejan I/O HTTP y nada más.
3. Se lanzan errores como `throw new AppError(...)` en casos de uso, y el error atrapado en middleware devuelve JSON `{ "status": "error", "message": ... }`.
4. El contenedor DI compila todo exitosamente con tipos estáticos.

**Decisions**
- Aplicamos la carpeta principal "presentation" sobre "interface" como exige el documento.
- Vamos a mantener el ORM Sequelize que ya tienes incorporado, pero aplicaremos el patrón "Mapper" forzoso según las reglas (Domain Model != Persistence Model).
- Excluimos por ahora "Event Sourcing", nos mantenemos en CQRS simple para los casos de uso básicos de Auth.
