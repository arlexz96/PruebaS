
# App Gestion De Tareas

Esta API permite gestionar tareas del día a día, incluyendo la creación, edición, eliminación y administración de su estado. Es una herramienta diseñada para facilitar el control y seguimiento de actividades de manera sencilla y eficiente.



## Requerimientos
Para ejecutar esta aplicación necesitas:

- .NET 8 SDK o superior

Descargar desde: https://dotnet.microsoft.com

- Servidor MySQL

Se recomienda MySQL 8.x o superior.

- Swagger integrado

La aplicación incluye Swagger UI, por lo que no es necesario usar Postman u otras herramientas externas para probar los endpoints.
## Variables De Entorno
Antes de iniciar el proyecto, asegúrate de configurar las siguientes variables de entorno en tu sistema o en tu archivo appsettings.json:

`ConnectionStrings__ConnetionToken`  = "oHRNWhqAbAEFlea4+xqNoLwk745ehnevyOuqTxy4oyGnR8fcBOzTtslNkjb1Sf0hnMMxT1aFODbaUkT5....."

`ConnectionStrings__Connetion` = "oHRNWhqAbAEFlea4+xqNoLwk745ehnevyOuqTxy4oyGnR8fcBOzTtslNkjb1Sf0hnMMxT1aFODbaUkT5oR37vy+qwrOmXUAz0...."

## Restaurar Migraciones

Para asegurar el correcto funcionamiento del aplicativo, es necesario restaurar las migraciones para que se genere la base de datos y se carguen los datos por defecto configurados mediante seeders,  ejecutar los scrips de la base de datos.

Ejecuta el siguiente comando:

`dotnet ef database update --startup-project ..\ApiGenerico.WebAPI`

Asegúrate de ejecutar este comando desde la carpeta Infrastructure, ya que es la ubicación correcta para que el proceso funcione sin inconvenientes.

## Arquitectura

Este proyecto sigue una arquitectura limpia, modular y desacoplada, basada en principios de Clean Architecture y Domain-Driven Design (DDD).
El objetivo principal es mantener una separación clara entre capas, favoreciendo la escalabilidad, mantenibilidad y facilidad de pruebas.

 Capas principales
- Domain (Núcleo del negocio)

Contiene las entidades, DTOs, interfaces de servicios y la lógica de negocio pura.
No depende de ninguna otra capa, lo que garantiza independencia y reutilización.

Incluye:

Modelos de dominio (TaskItem, State, etc.)

DTOs y Requests/Responses

Interfaces de servicios

Reglas de negocio y validaciones

- Infrastructure (Acceso a datos y servicios externos)

Implementa las interfaces definidas en Domain.
Aquí se encuentra toda la interacción con:

Base de datos MySQL

Repositories

Migrations

Entity Framework Core

Seeders para datos iniciales

Su trabajo es ejecutar las operaciones físicas y devolver datos ya estructurados hacia Domain.

- WebAPI (Capa de presentación / Controladores)

Expone la API pública y gestiona:

Rutas y endpoints

Autenticación y autorización JWT

Validación de tokens y roles

Formato de respuestas

Swagger para documentación automática

Los controladores no contienen lógica de negocio, solo coordinan peticiones y respuestas.

- Flujo de una solicitud

El cliente realiza una petición a un endpoint de WebAPI.

El controlador valida token, roles y modelo.

Llama al servicio correspondiente en la capa Domain.

El servicio utiliza los repositories de Infrastructure para acceder a datos.

Se construye la respuesta y se retorna a WebAPI.

WebAPI entrega la respuesta al cliente.

- Seguridad

El sistema implementa:

Autenticación con JWT

Validación de roles (solo Administrador puede gestionar tareas/estados)

Códigos de error claros y controlados