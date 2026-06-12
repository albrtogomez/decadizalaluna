# MinIO para el almacenamiento de medios

Directus almacenará fotografías y demás archivos en un servicio MinIO autoalojado y compatible con S3, en lugar de usar el sistema de archivos interno de su contenedor. Esto permite conservar los medios fuera del ciclo de vida del CMS, aplicar copias de seguridad independientes y mantener abierta una futura migración a otro almacenamiento compatible con S3.
