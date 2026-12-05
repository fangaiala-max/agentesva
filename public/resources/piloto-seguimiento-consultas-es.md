# Cada consulta, con responsable y próximo paso
Ficha de alcance y operación — versión 4 diciembre 2026

Plantilla para completar con el cliente antes de activar. No acredita un piloto ejecutado ni constituye un presupuesto cerrado.

## Decisión y alcance
- Empresa / responsable comercial / responsable técnico / aprobador: por acordar.
- Un canal de entrada (formulario o buzón): por acordar.
- Un CRM y campos permitidos: por acordar tras prueba en la cuenta del cliente.
- Incluido: asignación, próximo paso, borrador sujeto a aprobación y aviso de pendiente.
- Excluido: varios canales/CRM, migración, prospección, envío autónomo y agenda. Ampliaciones por separado.
- Alternativa a valorar: regla nativa del CRM o lista manual si el volumen no justifica la conexión.

## Coste y límites antes de contratar
Referencia existente: implementación desde 1.500 €, normalmente 2–4 semanas después de confirmar alcance y accesos. Soporte opcional desde 300 €/mes. Precios orientativos.
Completar presupuesto con: volumen mensual y tamaño máximo por entrada; límites de API y reintentos; coste de licencias/API/mensajes y quién los paga; IVA aplicable; tope de gasto y acción al alcanzarlo; cobertura y horario de soporte; plazo de respuesta; frecuencia de revisión; ajustes incluidos y coste de excedentes. No activar con estos campos sin resolver. No hay volumen ilimitado ni SLA por defecto.

## Permisos y datos
- Inventariar campos necesarios, finalidad, sistema de origen/destino y personas autorizadas. Evitar adjuntos o categorías sensibles que no sean necesarios.
- Cliente autoriza acceso mínimo por cuenta/sistema; documentar quién puede conceder y revocar permisos. Secretos en servidor y separados de los datos de consultas.
- Acordar conservación de entradas, borradores y registros de errores; responsable y procedimiento de exportación/borrado, incluidos proveedores.
- Registrar autorización aplicable al uso de datos y a cada mensaje. La revisión humana no sustituye esa autorización.
- CRM propuesto: lectura de campos y escritura de consulta/responsable/próximo paso. Correo propuesto: lectura acotada o creación de borrador, sin envío automático. Agenda: ampliación explícita, no incluida.

## Ensayo y aceptación
Usar primero datos ficticios. Para cada prueba registrar fecha, identificador sin datos personales, resultado esperado/observado, evidencia y aprobador.
1. Normal: un registro reconciliado, responsable y próximo paso visibles; borrador pendiente de aprobación.
2. Duplicado/reintento: reconciliar con la entrada original; comprobar concurrencia antes de crear otro registro. Notion no garantiza unicidad por sí solo.
3. Dato ausente: detener la acción dependiente y solicitar el dato al responsable; no inventarlo.
4. Fallo, timeout o permiso revocado: no mostrar entrega correcta; conservar estado, avisar por el canal acordado y resolver antes de un reintento controlado.
5. Borrador inválido/rechazado: no enviar; registrar revisión/corrección.
6. Parada: desactivar disparador, conciliar pendientes y continuar manualmente. Probar revocación y recuperación antes de aceptar.

## Operación y cierre
El responsable del cliente aprueba mensajes y resuelve excepciones comerciales. AgentesVA atiende fallos técnicos dentro del soporte contratado. Nombrar suplente y canal de aviso, y acordar quién concilia pendientes al comenzar y terminar cada jornada operativa.
En cada revisión acordada: pendientes, errores, duplicados, consumo y cambios de permisos/proveedor. Cambios de alcance requieren presupuesto y prueba.
Al finalizar: detener entradas, conciliar trabajos pendientes, exportar documentación/datos acordados, revocar accesos y ejecutar el borrado según el plazo pactado. El cliente conserva una guía del proceso manual.

## Medición del piloto
Acordar periodo, volumen y criterio de inclusión antes de iniciar. Registrar tiempo manual previo y tiempo posterior incluyendo revisión y corrección; consultas recibidas, cubiertas y pendientes; errores y duplicados. Presentar tamaño de muestra y excepciones. Recepción técnica, oportunidad cualificada y venta son estados diferentes. No extrapolar ahorro ni ventas a partir de una simulación.

## Evidencia disponible
Flujo interno AgentesVA: diagnóstico alojado en Vercel → Notion. La recepción del flujo interno se verificó en septiembre de 2026. Las conexiones al CRM, correo o agenda de un cliente requieren su propia prueba. Esta ficha no declara certificaciones ni resultados de clientes.
