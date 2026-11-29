---
title: Política de privacidad
description: Política de privacidad de Nentaf.
slug: privacy
sections:
  - type: legal_page
    lastUpdated: Noviembre de 2026
---
## Qué recopilamos

Cuando usas la versión en la nube, almacenamos los datos financieros que introduces (transacciones, presupuestos y nombres de cuentas) y tu dirección de correo electrónico para la autenticación. Las instalaciones autoalojadas no nos envían ningún dato.

## Operador

El servicio alojado de Nentaf está operado por SAMO DANNI EOOD (VAT: BG207395566). Nentaf fue creado por Kirill Markin y [kirill-markin.com](https://kirill-markin.com/) es el sitio personal relacionado dentro del mismo ecosistema de creador y producto.

Esta política se aplica al sitio web, la aplicación, la API y el servicio MCP remoto alojados que operamos. Las instancias autoalojadas permanecen bajo el control de sus operadores.

## Cómo usamos tus datos

Tus datos financieros se utilizan únicamente para prestar el servicio. No los vendemos ni los usamos con fines publicitarios. Solo los comunicamos a un cliente de terceros cuando indicas al servicio que lo haga, por ejemplo al autorizar una conexión MCP. Cada espacio de trabajo queda aislado mediante la seguridad a nivel de fila de Postgres.

## MCP y clientes de IA de terceros

Cuando conectas un cliente de IA al servicio MCP alojado, Nentaf procesa la solicitud de autorización OAuth, la herramienta solicitada y sus argumentos, el espacio de trabajo elegido y los registros financieros necesarios para responder a una consulta de lectura o aplicar una escritura aprobada. Los cambios realizados mediante MCP pasan a formar parte de los mismos datos financieros alojados que los cambios hechos en la aplicación web.

El servicio almacena el nombre y las URL de redirección del cliente registrado, los metadatos de la conexión y sus permisos, las fechas de creación, actividad y revocación, y hashes unidireccionales de códigos de autorización y tokens OAuth de acceso y actualización. No almacena los tokens OAuth originales. El servicio MCP no guarda la conversación del cliente de IA como una conversación del producto, aunque recibe cada solicitud de herramienta y devuelve el resultado solicitado.

El cliente de IA es un tercero independiente y puede procesar o conservar prompts, argumentos de herramientas y datos financieros devueltos conforme a sus propias condiciones y política de privacidad. Revisa su política antes de conectarlo. Puedes revocar una conexión MCP en cualquier momento desde **Ajustes > Acceso de agentes**. Consulta la sección «Eliminación de datos» más abajo para saber cómo solicitar la eliminación de tu cuenta del servicio alojado.

## Almacenamiento de datos

Los datos de la nube se almacenan en AWS RDS (Postgres), en la región `eu-central-1`, con copias de seguridad automáticas diarias. Los datos están cifrados en reposo y en tránsito.

## Cookies

Usamos una cookie `session` para la autenticación (HttpOnly, Secure, SameSite=Lax). No usamos cookies de seguimiento ni analítica de terceros. Para nuestra propia analítica del sitio, guardamos tus preferencias y, cuando está permitido, un token de identificador de visitante en el almacenamiento local del navegador.

## Analítica del sitio web

Usamos nuestra propia herramienta de analítica en nentaf.com para entender cómo llegan las personas al sitio y cómo lo usan, y para mejorar sus páginas y la navegación.

Cuando la analítica está activada en tu navegador, registramos las visitas a determinadas páginas públicas, una señal de que una página ha estado visible durante al menos 10 segundos en total y has interactuado con ella y los clics en enlaces seleccionados, como el que abre la aplicación. Cada evento incluye la hora y un identificador predefinido de la página. Los clics también incluyen un identificador predefinido del enlace. En las visitas a páginas registramos su idioma, el tipo general de dispositivo y la vía de llegada, por ejemplo, una búsqueda. Si el sitio de procedencia está en una lista predefinida, también registramos su nombre.

Las solicitudes de analítica omiten las cookies de inicio de sesión, la actividad en la aplicación de Nentaf, los datos de tu cuenta, tus datos financieros, el texto que introduces, las URL completas, incluidas las de las páginas de procedencia, y los parámetros de las URL.

Cuando la analítica está activada, estimamos el país desde el que te conectas para decidir si debemos pedirte consentimiento. Usamos un identificador de visitante persistente solo con tu consentimiento en el Espacio Económico Europeo (EEE), el Reino Unido, Åland, la Guayana Francesa, Guadalupe, Martinica, la parte francesa de San Martín, Reunión y Mayotte, y cuando no podemos determinar el país. En esos casos, mostramos un aviso de consentimiento si todavía no has elegido. En los demás países que podemos identificar, asignamos automáticamente un identificador propio si tus ajustes de analítica lo permiten y no lo has rechazado.

El identificador se genera al azar y nos ayuda a reconocer visitas desde el mismo navegador. Guardamos su token en el almacenamiento local del navegador (`localStorage`). Cada token tiene una validez de 90 días. También podemos asociar algunas interacciones y clics con la visita a la página correspondiente.

Para eventos recogidos sin un identificador persistente, incluso mientras decides o después de rechazarlo, nuestro servicio puede obtener un seudónimo temporal a partir de la dirección IP de la conexión observada mediante una fuente de confianza y del agente de usuario del navegador, si ambos datos se pueden usar. El seudónimo solo permite vincular actividad dentro del mismo día natural en UTC. Usamos una clave aleatoria nueva cada día y la eliminamos poco después de que termine ese día. Una vez eliminada, ya no podemos volver a generar el seudónimo de ese día a partir de la dirección IP y el agente de usuario. Los eventos ya registrados ese día pueden seguir compartiendo el mismo seudónimo. En la analítica no conservamos la dirección IP ni el agente de usuario originales.

Puedes rechazar el identificador en el aviso. Para retirar el permiso y eliminar un token guardado, desactiva **Permitir un identificador de visitante** en **Ajustes de analítica**, al final de esta página o en el pie del sitio. Para detener todas las solicitudes de analítica de este navegador, desactiva **Analítica del sitio web**. Si el token sigue permitido, permanece en el almacenamiento local. Al caducar, deja de poder usarse. Tus preferencias se guardan en este navegador. Si detectamos una señal de Control Global de Privacidad (GPC) o No rastrear (DNT), detenemos las solicitudes de analítica, eliminamos el token guardado y borramos cualquier permiso anterior. Si ya habías rechazado el identificador, conservamos esa decisión.

Los registros individuales de eventos de la base de datos activa de analítica pueden eliminarse a partir de los 90 días. La limpieza está programada cada cinco minutos y, cuando se ejecuta correctamente, elimina por lotes los registros que cumplen ese plazo. La cola cifrada de procesamiento está configurada para conservar mensajes durante un día, y la cola cifrada de mensajes fallidos, durante tres días. El periodo de conservación es de siete días para las copias de RDS y de 35 días para las copias diarias de AWS Backup.

Si tienes preguntas o solicitudes sobre la analítica del sitio, contacta con [Soporte](/es/support/). El proceso de eliminación de la cuenta desde la aplicación, descrito más abajo, se aplica a los datos de la cuenta alojada.

## Eliminación de datos

Puedes solicitar la eliminación de tu cuenta del servicio alojado desde Configuración en la aplicación. Cuando aceptamos la solicitud, eliminamos tu cuenta y tus registros privados de la base de datos en producción, y borramos los espacios de trabajo en los que eres el único miembro. Una vez aceptada la solicitud, eliminamos por separado tu identidad de inicio de sesión y los archivos de chat almacenados.

Los espacios de trabajo compartidos conservan sus registros financieros y enlaces públicos, y los demás miembros mantienen su acceso. Si un espacio de trabajo en el que eres el único miembro contiene datos privados de otra cuenta o ajustes para compartir datos mensuales que siguen vinculados a otra cuenta, aunque la opción de compartir esté desactivada, ponte en contacto con el equipo de soporte para que revise tu solicitud de eliminación.

Las copias de seguridad habituales de la base de datos pueden conservar copias de los datos durante un máximo de 35 días. Otras copias de seguridad, los registros del servicio y de auditoría, y las copias en poder de terceros tienen plazos de conservación propios. En las instalaciones autoalojadas, controlas directamente la base de datos.

## Código abierto

Todo el código fuente está disponible como código abierto. Puedes auditar exactamente qué hace la aplicación con tus datos.
