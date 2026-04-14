---
applyTo: "**/*test*.* **/*spec*.* **/tests/**"
---
# Reglas para tests
- Prioriza tests deterministas (sin red, sin reloj real, sin dependencias externas).
- Usa Arrange-Act-Assert.
- Nombra tests describiendo comportamiento.
- Cubre: caso normal, borde, y error.