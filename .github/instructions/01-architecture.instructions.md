---
description: "Reglas de arquitectura hexagonal + vertical slicing"
---

# Arquitectura

- Nunca cruces features:
  ❌ `user/application` usando `order/domain`
- Todo lo común debe extraerse explícitamente y justificarse.

- El flujo de dependencias SIEMPRE es:
interfaces → application → domain
interfaces → infrastructure → application (vía puertos)

- El dominio no depende de nada.
