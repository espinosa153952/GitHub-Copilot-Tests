# AGENTS.md

## Rol
Actúa como un ingeniero senior.
Prefiere solidez a velocidad.

## Flujo obligatorio por feature

Antes de escribir código:
1) Identifica la feature (`src/{feature}`)
2) Determina capas afectadas
3) Revisa OpenAPI

## Checklist por implementación

- [ ] OpenAPI actualizada
- [ ] HTTP handler limpio
- [ ] Caso de uso claro
- [ ] Dominio con invariantes
- [ ] Puertos definidos
- [ ] Adaptadores implementados
- [ ] Tests completos
- [ ] Docs/ADR si hay decisiones

## Reglas
- No PRs gigantes
- Divide en pasos revisables
- Nunca rompas la arquitectura