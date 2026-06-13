# Prompts para las fotografias de portada

Prompts preparados para sustituir los placeholders de `src/data/escenas.ts`.
Las proporciones indicadas corresponden al uso actual de cada imagen en la
portada. Conviene generar las fotografias con resolucion suficiente para
permitir el recorte responsive.

## Direccion comun

Todas las imagenes deben pertenecer a la misma serie fotografica:

- Fotografia de viaje documental y editorial, natural y creible.
- Luz natural calida, sin dominante naranja intensa.
- Contraste moderado, sombras ligeramente abiertas y altas luces suaves.
- Azules atlanticos profundos, verdes algo apagados y tonos arena.
- Textura realista y grano de pelicula muy sutil.
- Escenas vividas, sin acabado de catalogo turistico ni publicidad de vehiculos.
- Sin ninos identificables. Cuando haya indicios de vida familiar, mostrarlos
  mediante objetos, huellas o figuras lejanas de espaldas.
- Sin texto, marcas de agua, logotipos legibles ni marcos decorativos.

### Negativo comun

Cuando la herramienta admita un prompt negativo, usar:

> HDR agresivo, sobresaturacion, dominante naranja intensa, teal and orange,
> iluminacion artificial de estudio, estetica de banco de imagenes, pose
> publicitaria, lujo ostentoso, render 3D, ilustracion, aspecto plastico,
> nitidez excesiva, desenfoque artificial extremo, lente ojo de pez, multitudes,
> ninos reconocibles, texto, letras, logotipos, marcas de agua, marcos Polaroid.

## 1. Hero (`hero`)

**Proporcion recomendada:** 16:9, con composicion segura para recorte panoramico
y movil.

> Fotografia panoramica documental de la costa atlantica de Cadiz durante la
> hora dorada, una autocaravana real estacionada en una zona natural junto a
> dunas y mar, integrada en el paisaje y ocupando una parte pequena del
> encuadre, escena de llegada o pausa al final del dia, no conduciendo. Mucho
> cielo limpio y espacio negativo en la mitad izquierda para colocar un gran
> titular; autocaravana situada en el tercio derecho, sin personas. Vegetacion
> costera movida suavemente por el viento, horizonte amplio, sensacion de viaje
> vivido y tranquilo. Fotografia editorial natural, luz calida contenida,
> contraste moderado, sombras abiertas, azul atlantico profundo, tonos arena y
> grano de pelicula apenas perceptible. Sin aspecto de anuncio de
> autocaravanas. Mantener los elementos importantes alejados de los bordes para
> permitir recortes responsive.

## 2. Viajar en autocaravana (`ruta-autocaravana`)

**Proporcion recomendada:** 4:5, con sujeto centrado y margen para recortes
verticales y horizontales.

> Fotografia editorial de una carretera secundaria tranquila en el interior de
> Andalucia al final de la tarde, una autocaravana real avanzando o detenida en
> la distancia, pequena e integrada entre campos, olivos y lomas suaves. La
> carretera crea una linea de fuga clara hacia el paisaje. Encuadre amplio,
> sereno y autentico, sin trafico, sin personas visibles y sin protagonismo
> comercial del vehiculo. Reservar la zona inferior para una capa oscura y
> texto blanco; mantener la autocaravana y el horizonte en la mitad central
> para admitir distintos recortes. Luz dorada contenida, verdes salina
> apagados, cielo calido, contraste moderado, sombras abiertas y grano muy
> sutil, fotografia de reportaje de viajes premium pero cercana.

## 3. Planes con ninos (`ruta-ninos`)

**Proporcion recomendada:** 4:5, preparada para recorte variable.

> Fotografia documental de una playa amplia y tranquila de Cadiz en una tarde
> luminosa, una cometa coral volando sobre la orilla y pequenos objetos de juego
> en primer plano, como un cubo y una pala usados, con huellas en la arena que
> sugieren una jornada familiar. No mostrar rostros ni ninos identificables; si
> aparece alguna figura, debe ser diminuta, lejana y de espaldas. Mar calmado,
> mucho aire, composicion espontanea pero cuidada, sin pose perfecta. Dejar la
> franja inferior visualmente sencilla para superponer titulo y texto.
> Fotografia editorial natural, tonos arena, azul atlantico profundo, coral
> discreto, contraste moderado, sombras abiertas y grano de pelicula muy sutil.

## 4. Disney y viajes especiales (`ruta-disney`)

**Proporcion recomendada:** 4:5.

> Fotografia editorial atmosferica del castillo de Disneyland Paris visto a
> cierta distancia durante la hora azul, justo despues del atardecer. El
> castillo aparece como una silueta elegante con algunas luces calidas
> encendidas, cielo azul profundo con el ultimo resplandor rosado del dia y
> ambiente de anticipacion antes de una aventura especial. Sin personajes,
> disfraces, multitudes ni fuegos artificiales; evitar la imagen promocional
> obvia del parque. Composicion vertical con el castillo en el tercio superior y
> una zona inferior oscura y poco detallada para alojar texto blanco.
> Tratamiento fotografico realista, contraste moderado, luces controladas,
> sombras abiertas y grano fino.

## 5. Aparcar en la Bahia de Cadiz (`aparcar-bahia`)

**Proporcion recomendada:** 16:10.

> Fotografia panoramica documental de una explanada sencilla junto a la Bahia de
> Cadiz al final de la tarde, una autocaravana real correctamente aparcada en el
> tercio derecho y varios veleros pequenos sobre el agua al fondo. La
> autocaravana forma parte del lugar y no domina la imagen. Horizonte abierto,
> reflejos suaves, posible silueta urbana lejana de la bahia, sensacion practica
> y honesta de haber encontrado un lugar donde parar. Sin personas visibles,
> sin camping de lujo y sin estetica publicitaria. Composicion limpia con aire
> alrededor del vehiculo y elementos importantes dentro de la zona central para
> admitir un parallax leve. Luz dorada contenida, azul atlantico, arena apagada,
> contraste moderado y grano muy sutil.

## 6. Playas comodas para ir con ninos (`playas-ninos`)

**Proporcion recomendada:** 16:10.

> Fotografia editorial de una playa gaditana ancha, accesible y tranquila en una
> manana o tarde de luz suave. En primer plano, una sombrilla coral discreta, un
> cubo y una pala sobre arena real con algunas huellas; al fondo, orilla poco
> profunda y mar calmado. La escena debe comunicar comodidad y espacio, no una
> playa paradisiaca irreal. Sin rostros ni ninos identificables; como maximo,
> figuras familiares muy lejanas y de espaldas. Encuadre horizontal con
> profundidad, aire y zonas sencillas, valido para recorte 16:10. Colores
> naturales, azules profundos, arena calida, verdes apagados, sombras abiertas,
> contraste moderado y grano fino casi imperceptible.

## 7. Comer en Disneyland Paris (`comer-disney`)

**Proporcion recomendada:** 16:10.

> Fotografia editorial de detalle de una mesa de desayuno sencilla en
> Disneyland Paris, vista en angulo de tres cuartos: una taza de cafe, una pieza
> de bolleria, una bandeja y un pequeno cuaderno de viaje o mapa plegado sin
> texto legible. Al fondo, a traves de una ventana o terraza, arquitectura y
> luces del parque suavemente desenfocadas, reconocibles solo por el ambiente.
> Sensacion real de organizar una comida durante el viaje, no bodegon de
> restaurante de lujo. Sin personas, personajes, logotipos ni productos de
> marca legibles. Luz natural calida, profundidad de campo moderada, tonos
> crema, arena, azul y coral discreto, contraste suave, textura realista y grano
> muy sutil.

## 8. Area de Campillos (`area-campillos`)

**Proporcion recomendada:** 16:10.

> Fotografia documental de un area de autocaravanas sencilla junto a una laguna
> de Campillos, Malaga, durante la ultima hora de la tarde. Una autocaravana
> aparcada de forma natural en un lateral, olivos y vegetacion mediterranea
> alrededor, agua tranquila al fondo y, si resulta verosimil, algunas aves
> acuaticas pequenas y lejanas. La imagen debe transmitir una parada real,
> silenciosa y funcional, no un resort ni un camping de lujo. Sin personas
> identificables, sin mobiliario perfectamente colocado y sin pose comercial.
> Encuadre horizontal amplio, vehiculo en el tercio derecho, reflejos suaves,
> verdes apagados, azul grisaceo, luz dorada contenida, sombras abiertas y grano
> fino.

## 9. La Caleta (`cadiz-caleta`)

**Proporcion recomendada:** 4:3, con margen lateral para recorte 16:9 en movil.

> Fotografia editorial de La Caleta, Cadiz, en una hora tranquila cercana al
> atardecer: pequenas barcas varadas o flotando cerca de la orilla, arena
> humeda, agua azul profunda y la silueta urbana historica al fondo. Priorizar
> una mirada local y cotidiana, sin multitudes y sin el acabado de postal
> turistica. Composicion en capas con una barca en primer termino, mar en el
> centro y ciudad en la distancia; mantener el motivo principal en la franja
> central para permitir recorte 4:3 y 16:9. Luz calida contenida, contraste
> moderado, sombras abiertas, colores naturales y grano muy sutil.

## 10. Pueblo blanco (`cadiz-pueblo`)

**Proporcion recomendada:** 4:3.

> Fotografia paisajistica editorial de un pueblo blanco de la provincia de
> Cadiz asentado sobre una ladera, visto desde una carretera secundaria o entre
> olivos. Casas encaladas compactas, campanario discreto, vegetacion
> mediterranea y colinas suaves, sin identificar un monumento como reclamo
> turistico. Ambiente sereno de ruta, sin personas ni trafico, composicion
> natural con el pueblo en el tercio medio y suficiente paisaje alrededor.
> Luz suave de ultima hora, blancos con detalle y sin quemar, verdes salina
> apagados, cielo calido, contraste moderado y grano fino.

## 11. Salinas de Cadiz (`cadiz-salinas`)

**Proporcion recomendada:** 4:3, con composicion central apta para recorte
cuadrado.

> Fotografia editorial de las salinas de la Bahia de Cadiz vistas desde una
> posicion ligeramente elevada, composicion grafica de bandas horizontales de
> agua azul verdosa, tierra rosada y caminos estrechos, con dos o tres montones
> de sal blanca como puntos de interes. Puede aparecer un ave limicola pequena y
> lejana, sin convertirla en fotografia de fauna. Imagen calmada, geometrica y
> real, sin colores artificialmente saturados. Situar los montones de sal cerca
> del centro para que funcionen tanto en 4:3 como en recorte cuadrado. Luz
> lateral suave, blancos con textura, verdes apagados, coral mineral discreto,
> contraste moderado y grano muy sutil.

## 12. Laura (`laura`)

**Proporcion recomendada:** 4:5.

**Importante:** usar una fotografia de referencia de Laura. Un generador sin
referencia inventara a otra persona y no debe utilizarse como retrato real del
proyecto.

> Retrato fotografico editorial y natural de la misma mujer de la imagen de
> referencia, Laura, en contexto de viaje junto al Atlantico. Plano de tres
> cuartos o de espaldas con un giro muy leve, gesto relajado y no posado,
> mirando el mar al final de la tarde; ropa cotidiana en azul profundo o tonos
> neutros y, opcionalmente, sombrero de fibra natural. Preservar fielmente su
> identidad, edad, rasgos y proporciones, sin embellecimiento artificial. No
> mostrar ninos ni otras personas. Composicion vertical 4:5 con cabeza y hombros
> dentro de la zona central, aire sobre la cabeza y fondo costero sencillo para
> admitir el recorte en arco. Luz natural calida y suave, piel realista,
> contraste moderado, sombras abiertas y grano muy sutil.

## 13. Ruta por los pueblos blancos (`parada-pueblos`)

**Proporcion recomendada:** 1:1.

> Fotografia cuadrada de viaje tomada desde una carretera de la sierra de Cadiz,
> con un pueblo blanco pequeno extendido sobre una ladera al fondo y una curva
> de la carretera conduciendo la mirada hacia el. Sin personas, sin primer
> plano de vehiculos y sin aspecto de postal promocional. Composicion simple y
> legible incluso como miniatura, pueblo situado cerca del centro, lomas verdes
> apagadas, luz suave de ultima hora, blancos con detalle, contraste moderado y
> grano fino.

## 14. Los Torunos (`parada-torunos`)

**Proporcion recomendada:** 1:1.

> Fotografia cuadrada editorial de una pasarela de madera en el parque de Los
> Torunos, sobre la marisma, al caer la tarde. La pasarela entra desde una
> esquina y crea una diagonal clara hacia el horizonte; agua tranquila,
> vegetacion de marisma y cielo amplio con luz dorada contenida. Puede haber dos
> bicicletas pequenas apoyadas a lo lejos o figuras diminutas de espaldas, pero
> ningun menor identificable. Imagen serena, cotidiana y reconocible como una
> tarde al aire libre, con formas claras para funcionar como miniatura. Azules
> profundos, verdes salina apagados, sombras abiertas y grano muy sutil.

## 15. Vejer (`parada-vejer`)

**Proporcion recomendada:** 1:1.

> Fotografia cuadrada editorial de un callejon encalado de Vejer de la Frontera
> durante la ultima hora de la tarde. Paredes blancas con textura, suelo de
> piedra, una buganvilla coral entrando desde un lateral y una puerta o arco
> azul profundo como punto focal. Calle vacia o con una unica figura adulta muy
> lejana y de espaldas. Evitar el encuadre de postal perfecta: debe sentirse
> como un hallazgo durante un paseo. Composicion centrada y legible en tamano
> pequeno, altas luces controladas, sombras abiertas, color natural y grano
> fino.

## 16. Colaboraciones (`colabora`)

**Proporcion recomendada:** 4:3.

> Fotografia cenital editorial de una mesa real donde se esta preparando una
> ruta: libreta abierta con trazos y notas no legibles, mapa plegado sin marcas
> reconocibles, lapiz azul, camara compacta y una taza parcialmente visible.
> Una linea coral dibujada a mano sobre el mapa conecta dos puntos, sugiriendo
> el encuentro entre proyecto y colaborador. Composicion cuidada pero no
> perfecta, objetos usados y luz natural lateral. Sin manos, personas,
> logotipos, texto legible ni estetica de oficina corporativa. Paleta de caliza,
> arena dorada, azul atlantico y coral discreto, contraste moderado, sombras
> suaves, textura realista y grano muy sutil.

## Control antes de publicar

1. Comprobar el encuadre en escritorio y movil con `object-fit: cover`.
2. Verificar que ningun rostro infantil sea reconocible.
3. Revisar matriculas, marcas, mapas y textos generados.
4. Confirmar que el hero conserva espacio legible en la mitad izquierda.
5. Confirmar la identidad de Laura contra la fotografia de referencia.
6. Aplicar el mismo revelado y nivel de grano a toda la serie.
