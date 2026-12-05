# Línea base comercial y verificación

Fecha de preparación: 4 diciembre 2026. Alcance: API de diagnóstico y snapshot del CRM AgentesVA. Código preparado localmente; no acredita despliegue ni recepción productiva.

## Diagnóstico corregido

La API calculaba la cualificación en servidor pero nunca enviaba `Registro de prueba`. La regresión reproduce que un envío QA válido dejaba esa propiedad ausente. Ahora un Submission ID con prefijo reservado `AGENTESVA-QA-` y sufijo alfanumérico/guiones marca la casilla y explica el motivo al principio de Notas. Esta convención es interna; no se añade a la interfaz pública.

La marca se deriva en servidor del ID, pero el ID sigue siendo declarado por el cliente: no autentica a un probador. Revisar los marcados antes de excluirlos definitivamente. No se suprime entrega, notificación ni validación por la marca; no cambia el resultado comercial calculado por las respuestas. Flags arbitrarios `isTest` y cualificación recibida del cliente no gobiernan el CRM. Las actualizaciones nunca escriben `false`, para conservar una revisión manual previa. Pruebas antiguas sin ese prefijo necesitan revisión del operador; no se clasifican por palabras genéricas como «test», «QA» o por dominios de email.

La API no hace una migración ni corrige retrospectivamente registros existentes.

## Qué mide hoy el código

| Dato | Interpretación y límite |
|---|---|
| `source.landingPage` | Ruta del formulario al enviar, no primera landing de sesión. |
| referrer, placement, service, offer, UTM | Contexto declarado por navegador, acotado y con claves UTM permitidas; no atribución verificada. Se guarda en Notas del CRM. No hay persistencia de primer contacto a través de todas las rutas. |
| `diagnostic_completed` | El navegador recibió éxito de API después del CRM y de la notificación si está habilitada. Bloqueos/consentimiento impiden observar todos los envíos en GA4. |
| `lead_qualified` | Recomendación automatizada `qualified_call`; no oportunidad comercial validada por una persona. |
| `booking_started` | Clic hacia agenda, no reserva confirmada. |
| Estado CRM / propuesta / venta / cobro | Requiere revisión y referencia a evidencia comercial; un evento web no sustituye esa evidencia. |

Los eventos del funnel admiten propiedades concretas; las respuestas, email y nombre no se envían mediante `trackGrowthEvent`. No se ha auditado aquí la configuración GA4 remota ni la recopilación automática de URLs: no incluir datos personales en URLs o parámetros UTM. QA del navegador requiere segmentación interna o entorno de prueba; marcar CRM no elimina eventos ya enviados a GA4.

## Generar el baseline sin acceso externo

Crear fuera del repositorio un JSON depurado siguiendo este contrato (el ejemplo es ficticio, no datos comerciales):

```json
{
  "retrievedAt": "2026-12-04T12:00:00Z",
  "complete": true,
  "scope": "AgentesVA; pipeline completo; todas las páginas recuperadas",
  "records": [
    {
      "id": "ficticio-1",
      "agency": "AgentesVA",
      "review": "pending",
      "source": "",
      "owner": "",
      "nextAction": "",
      "stage": "",
      "evidenceRef": ""
    }
  ]
}
```

```sh
node scripts/growth-baseline.mjs /private/tmp/agentesva-reviewed-ledger.json
```

El script no consulta servicios ni modifica el CRM. Rechaza exports incompletos, identidades repetidas y otras agencias. `review` admite `test`, `non_test` o `pending`: lo establece el operador después de revisar checkbox, ID, notas y evidencia, no solo el checkbox. `complete` declara que se agotó la paginación; el script no puede comprobar esa declaración. `evidenceRef` es referencia interna a evidencia revisada, no una prueba validada automáticamente. La salida contiene recuentos, sin nombres, contactos ni referencias de evidencia. No guardar datos personales en el repositorio.

El denominador es el conjunto completo de registros en ese snapshot. `reviewedNonTests` no significa oportunidades; `verifiedStages` cuenta estados con referencia aportada por el operador. Los no resueltos quedan en `pendingTestReview`; no se convierten en leads reales. Si no existen estados acreditados, el mapa queda vacío, sin inventar ceros de ingresos.

## Datos actuales y pendientes

Los archivos `baseline-2026-12-04.input.json` y `.output.json` son ejemplos ficticios, no evidencia comercial. Los exports y resultados reales permanecen fuera del repositorio público.

Pendiente:

1. Exportar dos ventanas consecutivas de 28 días completos, misma zona horaria, propiedad, filtros y fechas; registrar fecha de extracción y datos retrasados.
2. GSC: clics/impresiones por país, página, dispositivo y consulta cuando esté disponible. No sumar consultas anonimizadas como si cubrieran el total.
3. GA4: sesiones, rutas e interacción con diagnóstico por canal/país; separar QA y consentimiento. Distinguir la ruta de formulario del origen de sesión.
4. Meta: alcance, clics de enlace, conversaciones y gasto por campaña/periodo; reconciliar oportunidades en CRM. Volumen de publicaciones no mide ventas.
5. CRM: conciliar conversaciones, propuestas, contratos y cobros con origen, responsable, próxima acción y evidencia; misma agencia y periodo. Mantener una lista explícita de registros pendientes.

No mezclar estimaciones Semrush con sesiones observadas ni inferir reservas del clic a agenda. Conservar exports privados y publicar solo agregados revisados.
