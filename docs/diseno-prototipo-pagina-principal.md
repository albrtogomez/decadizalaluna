# Diseño del prototipo de la página principal

## 1. Propósito

Este documento consolida las decisiones visuales, de interacción y dirección artística para el primer prototipo de la página principal de **De Cádiz a la Luna**.

Complementa el alcance editorial definido en `alcance-prototipo-pagina-principal.md`. No sustituye sus prioridades: la experiencia visual debe reforzar la orientación y la utilidad del contenido.

## 2. Concepto rector

La dirección creativa será **cuaderno de ruta atlántico contemporáneo**:

- Editorial, cálida y luminosa.
- Inspirada en Cádiz mediante la sal, la arena, el cielo y la luz, sin recurrir a una temática marinera literal.
- La luna funciona como hilo gráfico sutil, no como estética espacial.
- La fotografía real mantiene el protagonismo, acompañada por capas tipográficas y pequeños trazos ilustrados.
- El movimiento será cinematográfico y puntual, sin convertir la portada en una demostración técnica.
- La identidad será familiar sin parecer infantil y premium sin adoptar códigos de hotel de lujo.

## 3. Hero e imagen inaugural

El hero tendrá carácter editorial y ocupará casi toda la primera pantalla.

Su titular principal será **“La próxima aventura empieza aquí”**.

Su etiqueta será **“El sur como punto de partida”**.

Su texto de apoyo será **“Compartimos lugares, rutas y consejos reales para ayudarte a disfrutar más de cada viaje en familia.”**

Su llamada a la acción principal será **“Encuentra tu próximo viaje”**.

La etiqueta se validará durante el primer prototipo antes de incorporarse como una línea permanente de marca.

La imagen inaugural mostrará:

- Un paisaje atlántico real durante la hora dorada.
- Una autocaravana integrada en el entorno, sin dominar el encuadre.
- Una escena de llegada o pausa, no de conducción.
- Mucho cielo o espacio negativo para alojar el mensaje.
- Señales sutiles de viaje vivido frente a una fotografía publicitaria o de catálogo.

No aparecerán personas en el hero. El rostro de Laura se reservará para otros puntos donde aporte confianza o contexto editorial. La calidez del atardecer se concentrará en la fotografía y no oscurecerá el conjunto de la interfaz.

## 4. Sistema cromático

La paleta será contenida y luminosa:

| Función | Color | Referencia |
| --- | --- | --- |
| Fondo dominante | Caliza cálida | `#F3EDE1` |
| Texto y contraste | Azul atlántico profundo | `#173B4D` |
| Acción y energía | Coral de poniente | `#E9785D` |
| Superficies secundarias | Arena dorada | `#D9B978` |
| Acento práctico y natural | Verde salina | `#7FA69A` |

El azul y la caliza construirán la mayor parte de la interfaz. Coral, arena y verde salina tendrán funciones diferenciadas y no competirán con el mismo peso visual.

## 5. Dirección tipográfica

La identidad combinará:

- Una serif expresiva, editorial y orgánica para titulares.
- Una sans serif limpia y muy legible para navegación, cuerpo, etiquetas y datos prácticos.
- Gestos manuscritos solo como intervenciones ilustradas excepcionales.

Los titulares podrán emplear gran escala, cursivas o variaciones de peso. La selección de familias concretas se realizará más adelante considerando disponibilidad, licencia, rendimiento y soporte tipográfico en español.

## 6. Composición

La portada utilizará **asimetría controlada**:

- Grandes titulares distribuidos en varias líneas.
- Ritmos descentrados en los momentos de marca.
- Fotografías que rompen puntualmente la cuadrícula.
- Espacio abundante para sostener claridad y sensación editorial.
- Cuadrícula rigurosa en rutas de entrada, tarjetas, datos prácticos y llamadas a la acción.

No se girará, cortará ni deformará texto esencial. La expresividad no puede perjudicar la orientación ni la lectura.

## 7. Firma gráfica y movimiento

El gesto visual distintivo será una **línea de ruta ilustrada** que acompaña el desplazamiento por la portada:

- Nace discretamente en el hero.
- Conecta momentos editoriales sin atravesar zonas densas de lectura.
- Puede transformarse puntualmente en una luna creciente, una ola o un marcador.
- Su dibujo y progresión responden al desplazamiento de la página.
- En móvil se simplifica para mantener claridad y rendimiento.
- Respeta la preferencia de movimiento reducido del sistema.

GSAP es la opción de referencia para prototipar esta firma cinética por su control sobre secuencias y desplazamiento. Three.js no formará parte del primer prototipo mientras no exista una necesidad visual concreta que justifique su coste y complejidad.

## 8. Principios de experiencia

- El contenido y las rutas de exploración conservan prioridad sobre el espectáculo.
- Cada efecto debe explicar una transición, reforzar la identidad o dirigir la atención.
- La experiencia debe seguir siendo clara y completa sin animación.
- La versión móvil no será una reducción literal de la composición de escritorio.
- La fotografía evitará niños identificables y respetará la presencia familiar protegida.

## 9. Decisiones pendientes

- Carácter expresivo exacto y construcción final del logotipo.
- Familias tipográficas concretas y escala.
- Tratamiento fotográfico consistente.
- Estilo de ilustración e iconografía.
- Diseño del encabezado y navegación.
- Composición y comportamiento exactos del hero.
- Traducción visual de las tres rutas principales.
- Orden, ritmo y tratamiento de las demás secciones.
- Ubicación y tratamiento visual de Laura.
- Patrones de tarjetas y componentes editoriales.
- Microinteracciones, transiciones y comportamiento del cursor.
- Adaptación móvil y criterios de accesibilidad.

## 10. Sistema de logotipo

El prototipo partirá de un logotipo nuevo, diseñado como parte del mismo sistema editorial que la web.

La dirección inicial será:

- Logotipo tipográfico con el nombre completo **De Cádiz a la Luna**.
- Construcción basada en una serif editorial con una intervención propia.
- Tratamiento estable y legible para **“De Cádiz a la”**, reservando el gesto más expresivo para **“Luna”**.
- Integración sutil de la línea de ruta, que podrá formar una luna creciente o prolongar un gesto de las letras.
- Versión horizontal prioritaria para la cabecera.
- Símbolo mínimo derivado para favicon, avatar y espacios reducidos.
- Ausencia de eslogan dentro de la marca principal.

Se evitará construir un emblema que acumule ilustraciones de autocaravana, familia, mar y luna. Estos elementos podrán vivir en el universo visual, pero no competirán juntos dentro del logotipo.

El protagonismo de **“Luna”** se validará en el primer prototipo antes de considerarlo una solución definitiva de marca.

## 11. Navegación principal

La navegación utilizará etiquetas breves y cálidas:

- **Viajar**
- **Descubrir Cádiz**
- **Con niños**
- **Disney**
- **Nosotros**
- **Colabora**

El logotipo funcionará como acceso a la portada, por lo que no se mostrará una opción adicional de “Inicio”. La búsqueda tendrá un acceso secundario mediante icono.

Las etiquetas se entienden como puertas editoriales:

- **Viajar** agrupa el contenido de rutas, autocaravana, áreas, campings y vida camper. Deberá conducir a una página de aterrizaje clara o desplegar sus destinos para no resultar abstracta.
- **Descubrir Cádiz** reúne planes, escapadas y recomendaciones vinculadas con Cádiz y su entorno.
- **Con niños** permite explorar el contenido desde las necesidades prácticas de una familia.
- **Disney** conserva acceso directo por su identidad y demanda específicas.
- **Nosotros** presenta la historia y los valores del proyecto mediante Laura como portavoz.
- **Colabora** conduce a la propuesta profesional para colaboradores afines.

En escritorio, los cinco accesos editoriales formarán un grupo y **Colabora** se presentará separado como enlace textual discreto, acompañado por una pequeña flecha o un subrayado coral. No se utilizará un botón sólido. En móvil aparecerá al final del panel de navegación, también separado del grupo editorial.

### Comportamiento de la cabecera

- El logotipo se situará a la izquierda y la navegación a la derecha.
- La cabecera será inicialmente transparente sobre el hero.
- Al desplazarse se convertirá en una barra caliza compacta con texto azul atlántico.
- No habrá una llamada comercial dominante que compita con la exploración editorial.
- En móvil, la navegación se presentará en un panel simplificado.

## 12. Rutas principales de exploración

La primera sección después del hero demostrará la utilidad de la portada mediante tres rutas:

1. **Viajar en autocaravana**
2. **Descubrir planes con niños**
3. **Preparar Disney y viajes especiales**

Se presentarán como grandes paneles fotográficos editoriales, no como tres tarjetas convencionales idénticas. En escritorio, el panel enfocado podrá expandirse suavemente para revelar su mensaje y acción. En móvil serán bloques apilados y completos que no dependerán del gesto de pasar el cursor.

**Viajar en autocaravana** tendrá mayor peso visual por ser el territorio más diferencial del proyecto. Esta dominancia no debe reducir las otras dos rutas a accesos secundarios ni comunicar que el blog se dirige exclusivamente a familias autocaravanistas.

La línea de ruta conectará visualmente los tres paneles y ayudará a conducir la transición desde el hero.

### Viajar en autocaravana

- **Título:** Viajar en autocaravana
- **Texto:** Desde elegir una ruta hasta encontrar dónde parar: te contamos cómo lo hacemos.
- **Acción:** Salir de ruta

### Planes con niños

- **Título:** Planes con niños
- **Texto:** Escapadas, lugares y actividades que disfrutamos juntos y volveríamos a elegir.
- **Acción:** Encontrar un plan

### Disney y viajes especiales

- **Título:** Disney y viajes especiales
- **Texto:** Consejos, decisiones y pequeños detalles para preparar esos viajes que se recuerdan durante años.
- **Acción:** Preparar la aventura

## 13. Selección editorial destacada

La sección de contenido destacado se titulará **“Empieza por aquí”** y tendrá apariencia de selección de revista, no de cuadrícula cronológica:

- Un artículo principal con fotografía horizontal de gran formato.
- Tres artículos secundarios presentados como lista editorial numerada.
- Categoría y explicación breve del valor práctico de cada contenido.
- Fechas visualmente secundarias o ausentes.
- Cambio suave de la imagen asociada al enfocar cada artículo secundario en escritorio.
- Acceso final al archivo completo mediante **“Ver todas las historias”**.

La personalidad de esta sección recaerá en la composición, la numeración y la línea de ruta, manteniendo el encabezado deliberadamente directo.

Para el primer prototipo se utilizarán estos cuatro contenidos representativos:

1. **Dónde aparcar en autocaravana por la Bahía de Cádiz**, como pieza principal.
2. **10 playas de Cádiz cómodas para ir con niños**.
3. **Comer en Disneyland Paris: precios y consejos**.
4. **Área de Campillos: nuestra experiencia real**.

Esta selección sirve para validar el equilibrio entre los pilares editoriales y no establece una cuota permanente para la portada definitiva.

## 14. Cádiz como territorio propio

La sección territorial introducirá un cambio de ritmo y se construirá con:

- **Etiqueta:** Nuestro punto de partida
- **Titular:** Cádiz se descubre sin prisa
- **Texto:** Playas, pueblos, naturaleza y escapadas que conocemos de cerca y disfrutamos en familia.
- **Acción:** Descubrir Cádiz

Será el único gran momento de fondo azul atlántico profundo de la portada. Este contraste puntual no convertirá la experiencia general en oscura y reforzará la luminosidad de las secciones contiguas.

La composición incluirá:

- Un mapa abstracto de la provincia trazado o recorrido por la línea de ruta.
- Un collage editorial de dos o tres fotografías reales.
- Marcadores breves como **playas**, **planes**, **escapadas** y **autocaravana**.
- Transiciones pausadas que comuniquen exploración sin prisa.

Se evitarán los códigos visuales de un portal turístico institucional y la acumulación de tópicos gráficos de Cádiz.

## 15. Presencia de Laura

Laura aparecerá después de la sección territorial en una franja editorial breve, una vez que la portada ya haya demostrado su utilidad.

La composición incluirá:

- Un retrato natural de Laura en contexto de viaje, sin niños identificables.
- Una cita destacada en primera persona del plural.
- Una firma breve que la presente como portavoz del proyecto familiar.
- Un enlace discreto hacia la página **Nosotros**.

La cita será:

> Detrás de cada recomendación hay un lugar vivido, una decisión en familia y algo que merece la pena compartir.

La firma será **“Laura · De Cádiz a la Luna”** y el enlace **“Nuestra historia”**.

Esta franja aportará rostro, criterio y confianza sin convertirse en una biografía resumida ni desplazar el contenido editorial.

## 16. Publicaciones recientes

La sección cronológica tendrá el encabezado **“Últimas paradas”** y menor jerarquía que la selección **“Empieza por aquí”**.

Mostrará tres publicaciones mediante tarjetas horizontales compactas con miniatura, categoría, titular y fecha secundaria. No incluirá extractos largos. En móvil podrá utilizar un desplazamiento horizontal accesible con indicadores claros.

Su llamada a la acción será **“Ir al cuaderno”**.

## 17. Invitación a colaborar

La invitación profesional aparecerá hacia el final de la portada con:

- **Etiqueta:** Creemos algo juntos
- **Titular:** Colaboraciones que encajan en el viaje
- **Texto:** Colaboramos con proyectos afines para contar experiencias relevantes, honestas y conectadas con nuestra comunidad.
- **Acción:** Hablemos

Utilizará un fondo arena dorada muy suave y una fotografía de detalle vinculada con la preparación de una ruta, como una libreta, un mapa o una cámara. La línea de ruta representará el encuentro entre dos puntos.

No mostrará logotipos, estadísticas, tarifas ni formatos concretos. Su función será comunicar apertura profesional sin interrumpir la confianza editorial.

## 18. Conexión con redes

Instagram y TikTok serán los únicos canales sociales visibles en el primer prototipo.

La conexión aparecerá en el prefooter, sin constituir otra gran sección ni reproducir publicaciones:

- **Titular:** El viaje continúa en el día a día.
- **Texto:** Síguenos para acompañarnos entre rutas, novedades y pequeñas historias del camino.
- **Enlaces:** Instagram y TikTok.

La composición será tipográfica, amplia y luminosa, con un pequeño gesto animado de la línea de ruta. Preparará la transición desde el fondo caliza hacia el pie azul atlántico.

## 19. Pie de página

El pie tendrá fondo azul atlántico profundo y contendrá:

- El logotipo en color caliza.
- La frase **“El sur como punto de partida”** como eco del hero.
- Un grupo **Explora** con Viajar, Cádiz, Con niños y Disney.
- Un grupo **Proyecto** con Nosotros y Colabora.
- Un grupo **Síguenos** con Instagram y TikTok.
- El acceso **“Buscar en el cuaderno”**.
- Los enlaces legales mínimos, crédito y copyright con jerarquía discreta.

La línea de ruta terminará formando una luna creciente. No se incluirán formulario de suscripción, descripciones extensas ni canales sociales todavía inexistentes.

## 20. Dirección fotográfica

La fotografía tendrá un tratamiento natural y editorial:

- Luz natural cálida, sin dominantes anaranjadas intensas.
- Contraste moderado y sombras ligeramente abiertas.
- Azules profundos y verdes algo apagados para convivir con la paleta.
- Alternancia entre paisajes amplios y detalles cotidianos del viaje.
- Encuadres con espacio negativo suficiente para composiciones tipográficas.
- Personas solo cuando aporten escala, contexto o verdad, evitando posados familiares perfectos.
- Grano muy sutil inspirado en película.
- Bordes limpios, sin marcos Polaroid ni efectos vintage evidentes.

El resultado debe sentirse real y cuidado, evitando tanto la espontaneidad visual inconsistente de un archivo social como el acabado impersonal de un catálogo turístico.

## 21. Ilustración e iconografía

El sistema gráfico utilizará un estilo de **anotaciones de mapa**:

- Trazos monolineales finos, de extremos redondeados y con una imperfección controlada.
- Dibujos parciales que parezcan anotaciones realizadas sobre una ruta.
- Iconos funcionales para autocaravana, aparcamiento, playa, niños, camping, ruta y luna.
- Azul atlántico como color habitual; coral y verde salina solo para estados o acentos concretos.
- Ausencia de caras, personajes y vehículos caricaturizados.
- Coherencia formal entre los iconos, las pequeñas ilustraciones y la línea de ruta.
- Animaciones breves de dibujo cuando aporten orientación o énfasis.

Los iconos informativos priorizarán reconocimiento y claridad. Las ilustraciones editoriales podrán adoptar composiciones algo más libres sin abandonar el mismo trazo.

## 22. Sistema de movimiento

El movimiento se concentrará en momentos narrativos y de orientación:

- Entrada secuencial del hero durante aproximadamente 1 a 1,5 segundos.
- Parallax muy leve únicamente en fotografías de gran formato.
- Aparición de textos mediante desplazamientos cortos y máscaras, sin animaciones letra por letra.
- Progreso de la línea de ruta sincronizado con el desplazamiento.
- Expansión suave de los paneles de rutas principales.
- Transición cromática al entrar y salir de la sección de Cádiz.
- Microinteracciones rápidas en enlaces e iconos.

No se utilizarán cursor personalizado ni sistemas de desplazamiento suavizado que sustituyan el comportamiento nativo. GSAP se reservará para secuencias, ScrollTrigger y el dibujo de la línea; las interacciones sencillas se resolverán con CSS.

La página mantendrá todo su sentido y jerarquía sin animación. Se diseñará una variante completa para `prefers-reduced-motion`.

### Planes con niños

- **Título:** Planes con niños
- **Texto:** Ideas reales para compartir tiempo, descubrir lugares y evitar planes que solo funcionan en las fotos.
- **Acción provisional:** Encontrar un plan
