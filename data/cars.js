const autos = [
{
id: "ford-mustang-fastback-1967",
title: "Ford Mustang Fastback 1967",
brand: "Ford",
year: 1967,
image: "/images/ford1965.png",
excerpt: "Muscle car icónico con diseño agresivo y espíritu americano.",
content: "El Mustang Fastback de 1967 es uno de los muscle cars más influyentes de la historia. Disponible en múltiples variantes de motor, desde V8 de media cilindrada hasta configuraciones de alto rendimiento, destacó por su equilibrio entre estética deportiva y capacidad de modificación. Su línea agresiva, parrilla prominente y silueta fastback lo hicieron protagonista en carreras, cine y cultura popular; hoy es especialmente valorado por coleccionistas y restorers por la abundancia de piezas y posibilidades de restauración."
},
{
id: "chevrolet-camaro-ss-1969",
title: "Chevrolet Camaro SS 1969",
brand: "Chevrolet",
year: 1969,
image: "/images/camaro69.jpg",
excerpt: "Rival directo del Mustang, reconocido por su carácter de pista y estética musculosa.",
content: "El Camaro SS 1969 representa la madurez del diseño Camaro de primera generación: líneas robustas, amplia parrilla y opciones de motores V8 potentes. Fue desarrollado para competir en pista y calle, con chasis y suspensiones pensadas para manejo deportivo. Las versiones bien conservadas o restauradas de este año son apreciadas por su combinación de rendimiento y apariencia clásica, siendo piezas deseadas por entusiastas de los muscle cars americanos."
},
{
id: "dodge-charger-rt-1970",
title: "Dodge Charger R/T 1970",
brand: "Dodge",
year: 1970,
image: "/images/charger70.jpg",
excerpt: "Muscle car imponente con motor HEMI, mitificado por su presencia en la cultura pop.",
content: "El Charger R/T 1970 es sinónimo de potencia estadounidense: carrocería ancha, frontal distintivo y la opción de motores HEMI de gran cilindrada. Su rendimiento en línea recta y su carácter intimidante lo hicieron estrella en competencias de drag y en numerosas apariciones cinematográficas y televisivas. Conserva gran demanda entre coleccionistas por su imagen dramática y la sensación visceral de conducir un auténtico muscle car clásico."
},
{
id: "volkswagen-beetle-1969",
title: "Volkswagen Sedán (Beetle) 1969",
brand: "Volkswagen",
year: 1969,
image: "/images/vocho69.jpg",
excerpt: "El popular 'Vocho': simplicidad, fiabilidad y un diseño universalmente reconocido.",
content: "El Volkswagen Beetle de 1969 encarna la filosofía del automóvil asequible y duradero: mecánica sencilla, motor trasero refrigerado por aire y facilidad de mantenimiento. Su diseño redondeado y funcional le permitió convertirse en un fenómeno global, usado tanto en zonas urbanas como rurales. Además de su valor histórico, muchos Beetles son restaurados o modificados (resto-mod) manteniendo el encanto original con mejoras modernas en frenos y suspensión."
},
{
id: "chevrolet-chevelle-ss-1970",
title: "Chevrolet Chevelle SS 1970",
brand: "Chevrolet",
year: 1970,
image: "/images/chevelle70.jpg",
excerpt: "Muscle car de alto rendimiento con motores V8 de gran cilindrada y presencia dominante.",
content: "El Chevelle SS 1970 ofreció algunas de las opciones de motor más potentes de la era muscle, incluida la legendaria versión 454. Su combinación de bastidor robusto, tracción trasera y estética agresiva lo convirtió en favorito para la personalización y la competición en aceleración. Hoy, las unidades bien conservadas del Chevelle SS son altamente valoradas en subastas y ferias de autos clásicos por su rareza y potencia original."
},
{
id: "porsche-911-carrera-1973",
title: "Porsche 911 Carrera 1973",
brand: "Porsche",
year: 1973,
image: "/images/911_73.jpg",
excerpt: "Deportivo europeo atemporal: manejo preciso, motor bóxer trasero y estilo icónico.",
content: "El 911 Carrera de 1973 representa la evolución de la saga 911 con mejoras en comportamiento y fiabilidad. Conserva la arquitectura de motor trasero bóxer que le otorga una firma dinámica única y una sensación de conducción pura. Muy apreciado tanto en su uso en carretera como en pista, este 911 de principios de los 70 se ha convertido en un clásico de culto entre entusiastas y coleccionistas por su compromiso entre simplicidad técnica y experiencia de conducción."
},
{
id: "nissan-skyline-2000-gt-r-1971",
title: "Nissan Skyline 2000 GT-R (Hakosuka) 1971",
brand: "Nissan",
year: 1971,
image: "/images/skyline71.jpg",
excerpt: "El inicio de la leyenda GT-R: éxito en competición y pilar del rendimiento japonés.",
content: "Conocido por los aficionados como 'Hakosuka', el Skyline 2000 GT-R de principios de los 70 marcó el nacimiento de la saga GT-R. Equipado con motores potentes y chasis orientado a la competición, dominó muchas categorías en Japón y sentó las bases de la reputación de Nissan en rendimiento. Su combinación de carácter racing y estética clásica lo ha convertido en un objeto de culto entre coleccionistas del automovilismo nipón."
},
{
id: "mercedes-300sl-gullwing-1954",
title: "Mercedes-Benz 300SL Gullwing 1954",
brand: "Mercedes-Benz",
year: 1954,
image: "/images/300sl.jpg",
excerpt: "Elegancia e innovación: puertas 'alas de gaviota' y motor con inyección directa.",
content: "El 300SL Gullwing es una de las piezas más reconocidas del diseño automotriz del siglo XX. Introdujo inyección directa en un motor de alto rendimiento y su carrocería tipo coupé con puertas 'gullwing' le otorgó una silueta inolvidable. Raro y deseado, combina historia de competición, ingeniería avanzada para su época y una estética que sigue inspirando a diseñadores y coleccionistas."
},
{
id: "ford-model-t-1925",
title: "Ford Model T 1925",
brand: "Ford",
year: 1925,
image: "/images/modelt.jpg",
excerpt: "El auto que democratizó la movilidad: producción en masa y gran impacto social.",
content: "El Model T transformó la industria del automóvil al hacer viable la producción en masa y poner un auto asequible en manos del público general. Su diseño sencillo, piezas intercambiables y facilidad de reparación marcaron el punto de partida para la motorización masiva del siglo XX. Históricamente esencial, hoy el Model T se valora tanto por su importancia tecnológica como por su papel en cambios sociales y económicos."
},
{
id: "ferrari-250-gto-1962",
title: "Ferrari 250 GTO 1962",
brand: "Ferrari",
year: 1962,
image: "/images/250gto.jpg",
excerpt: "Un clásico legendario: diseño aerodinámico, V12 y un palmarés en competición.",
content: "El 250 GTO es, para muchos, la cúspide del GT clásico: motor V12 afinado para competencia, carrocería aerodinámica y un historial deportivo brillante. Producido en series extremadamente limitadas, combina prestaciones, belleza y exclusividad, lo que lo convierte en uno de los automóviles más caros y buscados en subastas. Su legado en Ferrari y en la historia del automovilismo es indiscutible."
},
{
id: "cadillac-eldorado-1959",
title: "Cadillac Eldorado 1959",
brand: "Cadillac",
year: 1959,
image: "/images/eldorado59.jpg",
excerpt: "Lujo americano en su máxima expresión: enormes aletas, interiores lujosos y presencia.",
content: "El Eldorado de 1959 simboliza el apogeo del diseño automotriz estadounidense de los años 50: aletas traseras prominentes, cromados generosos y una cabina espaciosa con acabados de alto nivel. Era un símbolo de estatus y lujo, pensado para ofrecer confort y despliegue visual. Hoy representa la era dorada del diseño automotriz norteamericano y es una pieza codiciada en colecciones de autos clásicos americanos."
},
{
id: "toyota-land-cruiser-fj40-1978",
title: "Toyota Land Cruiser FJ40 1978",
brand: "Toyota",
year: 1978,
image: "/images/fj40.jpg",
excerpt: "Legendario 4x4: fiabilidad extrema y capaz en los terrenos más duros.",
content: "El FJ40 consolidó la reputación de Toyota en vehículos todoterreno: construcción robusta, mecánica simple y facilidad para ser reparado incluso en condiciones remotas. Fue utilizado tanto en labores agrícolas y militares como en expediciones off-road, ganándose la confianza de usuarios alrededor del mundo. Hoy es un clásico muy valorado por su carácter utilitario y su capacidad para ser restaurado o adaptado para aventura moderna."
}
];

export default autos;
