# Prompot Inicial 

Eres un experto en desarrollo de software, quiero que teniendo en cuenta el proyecto @backend me ayudes a implementar los siguientes endpoints:

GET /positions/:id/candidates
Este endpoint recogerá todos los candidatos en proceso para una determinada posición, es decir, todas las aplicaciones para un determinado positionID. Debe proporcionar la siguiente información básica:

Nombre completo del candidato (de la tabla candidate).
current_interview_step: en qué fase del proceso está el candidato (de la tabla application).
La puntuación media del candidato. Recuerda que cada entrevist (interview) realizada por el candidato tiene un score
PUT /candidates/:id/stage
Este endpoint actualizará la etapa del candidato movido. Permite modificar la fase actual del proceso de entrevista en la que se encuentra un candidato específico.


Utiliza buenas practicas como arquitectura hexagonal, DDD, scream architecture. y reliza pruebas de validación de datos de entrada 

# Prompt Revisión 

Ere un arquitecto experto quiero que revises el codigo que se hizo para el desarrollo de los endpoints y me des un informe de si se estan implememntando las buenas practicas de programación 

GET /positions/:id/candidates
PUT /candidates/:id/stage

que se encuntran en la carpeta @backend 

## Respuesta 

Informe de Revisión Arquitectónica
Resumen Ejecutivo
La implementación de los endpoints GET /positions/:id/candidates y PUT /candidates/:id/stage sigue una estructura de capas clara (Domain, Application, Presentation), lo cual es un buen punto de partida para una arquitectura mantenible. Sin embargo, existen desviaciones importantes respecto a los principios puristas de Arquitectura Hexagonal y DDD, principalmente debido al acoplamiento entre la lógica de dominio y la persistencia de datos (Patrón Active Record).

Análisis Detallado
1. Arquitectura Hexagonal y Screaming Architecture
Estado: Parcialmente Implementado

Puntos Fuertes:

La estructura de carpetas (src/domain, src/application, src/presentation) "grita" claramente la separación de responsabilidades, lo cual facilita la navegación y el entendimiento del proyecto.
El flujo de dependencia es correcto en dirección: Presentation -> Application -> Domain.
Áreas de Mejora (Crítico):

Acoplamiento Infraestructura-Dominio: Los modelos de dominio (
Position.ts
, 
Application.ts
) importan directamente @prisma/client e implementan métodos como 
save()
 y 
findOne()
. Esto corresponde al patrón Active Record.
Violación de Hexagonal: En una arquitectura hexagonal pura, el dominio no debe conocer la base de datos. Se deberían definir Interfaces de Repositorio en el dominio (ej. IPositionRepository) e implementarlas en una capa de infraestructura. Esto permitiría cambiar Prisma por otro ORM o mockear la base de datos para tests unitarios sin tocar el dominio.
2. Domain-Driven Design (DDD)
Estado: Inicial / Híbrido

Puntos Fuertes:

Se intenta evitar el "Modelo de Dominio Anémico" añadiendo métodos de negocio en las clases (ej. 
updateCurrentInterviewStep
, 
getApplications
), en lugar de tener solo getters/setters.
Áreas de Mejora:

Lógica de Persistencia en Entidades: Al mezclar lógica de negocio con lógica de acceso a datos (Prisma) dentro de la misma clase, se viola el Principio de Responsabilidad Única (SRP).
Agregados: La carga de datos relacionados (include: { candidate: true ... }) se hace explícita en el modelo. En DDD, los repositorios deberían encargarse de reconstruir los agregados completos.
3. Validación de Datos y Manejo de Errores
Estado: Básico

Puntos Fuertes:

Se realizan validaciones de tipos básicos (isNaN) en los controladores.
Áreas de Mejora:

Validación: No se utiliza una librería de validación robusta (como Zod o Joi) para los DTOs de entrada. La validación actual es manual y propensa a errores si los objetos de entrada crecen en complejidad.
Manejo de Errores Frágil: El servicio lanza errores genéricos (throw new Error('Position not found')) y el controlador compara cadenas de texto (error.message === '...') para determinar el código de estado HTTP. Esto es frágil (Magic Strings). Se recomienda usar Clases de Error Personalizadas (ej. PositionNotFoundError, DomainError) para un manejo de errores tipado y seguro.
Recomendaciones
Refactorizar a Patrón Repositorio: Extraer la lógica de Prisma de los modelos de dominio a clases Repositorio (PositionRepository, ApplicationRepository).
Desacoplar el Dominio: Hacer que las entidades de dominio sean objetos puros (POJOs) sin dependencias de infraestructura.
Mejorar el Manejo de Errores: Implementar un middleware de manejo de errores y clases de error personalizadas para evitar la lógica de comparación de strings en los controladores.
Validación Robusta: Implementar validación de esquemas (Zod/Joi) en la capa de presentación antes de llamar a los servicios.
Conclusión
El código es funcional y está organizado, pero se inclina más hacia una arquitectura MVC con Active Record que hacia una Arquitectura Hexagonal/DDD pura. Para un proyecto pequeño/mediano es aceptable, pero si se busca escalabilidad y testabilidad estricta, se recomienda desacoplar la persistencia del dominio.

# Prompt QA 
Eres un experto en QA de software quiero que realices pruebas a los endpoints  

GET /positions/:id/candidates
PUT /candidates/:id/stage

teniendo cuenta validaciones de datos requeridos, tipos de datos y casos borde, y me entreges un informe detallado de las pruebas que realizaste 