# Instrucciones de GitHub Copilot (repo-wide)

## Objetivo
Ayúdame a desarrollar este proyecto de forma mantenible y consistente. Prioriza claridad, seguridad y pruebas.

## Estilo y calidad
- Escribe código simple y legible; evita complejidad accidental.
- Mantén funciones cortas; aplica SRP (una responsabilidad).
- Nombres claros (variables/funciones) y consistentes.
- Evita duplicación; propone refactors cuando detectes repetición.
- Prefiere cambios pequeños e incrementales.

## Arquitectura (reglas generales)
- No inventes dependencias nuevas sin proponer alternativa y justificarlo.
- Respeta el layout de carpetas y no mezcles capas (dominio / aplicación / infraestructura / UI) si existen.
- No “muevas todo” en un solo cambio: propone un plan por pasos.

## Seguridad
- Nunca incluyas secretos (tokens, passwords, claves) en código, tests o ejemplos.
- Valida entradas y maneja errores de forma explícita.
- Si sugieres dependencias, prioriza las más conocidas y mantenidas.

## Pruebas
- Para lógica importante, incluye tests unitarios.
- Si cambias comportamiento, actualiza o añade tests.
- Cuando generes tests: cubre caso feliz + borde + error.

## Documentación
- Actualiza README / comentarios solo si aportan valor.
- Añade ejemplos de uso si una función no es obvia.

## Formato de respuesta (para chat)
- Si propongo cambios: 1) resumen, 2) pasos, 3) código.
- Si falta contexto: haz suposiciones explícitas y mantenlas mínimas.