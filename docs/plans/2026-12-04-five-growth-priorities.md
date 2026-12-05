# Plan de ejecución — cinco prioridades AgentesVA

Fecha: 4 diciembre 2026. Base: origin/main b32ebd0. Rama: feat/growth-five-priorities. Implementación autorizada por Fernando; sin outreach, compras ni promesas de resultados. Conservar cambios ajenos del checkout original.

## Alcance ejecutable

1. Medición/CRM: generar baseline reproducible y proteger clasificación de pruebas en API. Revisar atribución, distinguir recepción, cualificación y reserva. No inventar GA4/GSC/Meta; registrar acceso pendiente.
2. Oferta: concretar seguimiento comercial en rutas ES/EN existentes con un canal de entrada, CRM, responsable, borrador y revisión; inclusiones, exclusiones, coste orientativo, requisitos y CTA contextual. Sin rutas duplicadas.
3. Demo: ampliar simulación existente con trazabilidad de seguimiento y casos normal, duplicado, dato ausente y fallo de proveedor; sin afirmar integración real. Preparar protocolo para posterior piloto conectado autorizado.
4. Operación: fichas de capacidades verificadas frente a conexiones propuestas; permisos, datos, límites, fallos y mantenimiento. No publicar logos como conexiones certificadas.
5. Captación: reforzar tres contenidos existentes relacionados con seguimiento comercial y CTAs al servicio/demo; preparar revisión de campaña y plantilla de resultados. No enviar mensajes ni publicar campaña.

## Reparto y dependencias

- Agente medición: API/libs/tests de diagnóstico y documentación de medición. No edita UI.
- Agente oferta: páginas comerciales ES/EN, componente nuevo propio para oferta y fichas de operación, documentación de piloto. No edita demo ni API.
- Agente demo: datos/componentes de demo y tests propios. No edita páginas comerciales.
- Coordinador: medición, tres contenidos editoriales, integración, pruebas globales y registro final.

## Aceptación

- Pruebas identificadas y excluidas del baseline; ninguna cifra de negocio inventada.
- Oferta bilingüe coherente con precio vigente, sin garantía de ahorro.
- Demo distingue simulación de producción; errores no aparecen como éxitos; no transmite datos a terceros.
- Contexto comercial conservado hacia diagnóstico; no PII en analítica.
- Integraciones propuestas claramente separadas de verificaciones realizadas.
- Tests pertinentes, build y comprobaciones del repositorio pasan; revisión de especificación y calidad por otro agente.

## Trabajo dependiente de terceros

Exportación GA4/GSC/Meta autenticada, entrevistas, piloto pagado, acceso a sistemas de cliente y medición antes/después requieren datos/personas reales. Entregar instrumentos y próximos pasos; no marcarlos realizados por tener código.

## Estado

- [x] Actualizar main y crear worktree aislado.
- [x] Plan y reparto.
- [x] Prioridad 1: parte local implementada y verificada; dependencias externas según registro final.
- [x] Prioridad 2: parte local implementada y verificada; dependencias externas según registro final.
- [x] Prioridad 3: parte local implementada y verificada; dependencias externas según registro final.
- [x] Prioridad 4: parte local implementada y verificada; dependencias externas según registro final.
- [x] Prioridad 5: parte local implementada y verificada; dependencias externas según registro final.
- [x] Revisión independiente y pruebas globales.
- [x] Entrega local y pendientes de producción documentados en ../growth/2026-12-04-delivery.md.
