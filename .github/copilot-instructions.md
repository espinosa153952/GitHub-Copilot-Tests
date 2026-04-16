# GitHub Copilot – Instrucciones del repositorio

## Objetivo
Desarrollar una API en TypeScript siguiendo:
- Arquitectura hexagonal (puertos–adaptadores)
- Vertical slicing por feature
- Specification-first (OpenAPI como fuente de verdad)

El código debe ser mantenible, testeable y claro.

---

## Estructura del proyecto (CRÍTICO)

La estructura ES POR FEATURE, no por capa global.

✅ Correcto:
src/user/domain
src/user/application
src/user/infrastructure
src/user/interfaces/http

❌ Incorrecto:
src/domain
src/application
src/infrastructure

Cada feature es AUTÓNOMA y contiene todas sus capas.

---

## Arquitectura (reglas innegociables)

### Dominio
- No depende de:
  - frameworks
  - HTTP
  - bases de datos
  - SDKs externos
- Contiene:
  - entidades
  - value objects
  - errores de dominio
  - reglas e invariantes

### Application
- Contiene **casos de uso**
- Define **puertos (interfaces)**
- Orquesta dominio + puertos
- No conoce infraestructura concreta

### Infrastructure
- Implementa los puertos
- Contiene detalles técnicos (DB, APIs externas, FS)

### Interfaces (HTTP)
- Controllers / handlers
- Validación de entrada
- Mapping HTTP ↔ aplicación
- CERO lógica de negocio

---

## Vertical Slicing

Toda feature se implementa de arriba abajo:

1) OpenAPI
2) HTTP handler
3) Caso de uso
4) Dominio
5) Puertos
6) Adaptadores
7) Tests

Evita crear capas incompletas.

---

## Reglas de calidad

- Funciones cortas (SRP)
- Nombres explícitos
- Cambios pequeños
- No introducir dependencias sin justificar
- No incluir secretos
- Manejar errores de forma explícita

---

## Tests

- Dominio: sin mocks
- Application: mocks de puertos
- HTTP: tests de integración si aplica
- Siempre:
  - happy path
  - edge case
  - error case

---

## Formato de respuesta esperado

Cuando propongas cambios:
1) Resumen
2) Pasos
3) Archivos afectados
4) Código
5) Tests
