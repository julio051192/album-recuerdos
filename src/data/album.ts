export interface AlbumPhoto {
  id: string;
  imageUrl: string;
  date: string;
  title: string;
  dedication: string;
  chapter: string;
  rotation?: string;
}

export interface LoveCoupon {
  id: string;
  title: string;
  description: string;
  emoji: string;
}

export const ALBUM_CONFIG = {
  // 1. Títulos y portada
  coupleTitle: 'Para Ti 💜',
  subtitle: 'Cada foto guarda tu sonrisa y un momento que atesoro en el corazón',
  coverPhoto: '/fotos/foto12.jpg',
  coverButtonText: 'Abrir nuestro álbum',

  // 2. Fecha de inicio para el contador en vivo (Formato: YYYY-MM-DDTHH:mm:ss)
  startDate: '2024-02-14T18:00:00',

  // 3. Canción de fondo (coloca tu archivo en public/musica.mp3)
  songTitle: 'Nuestra Canción Especial',
  songSubtitle: 'Toca para escuchar mientras lees',
  songUrl: '/musica.mp3',

  // 4. Las 12 fotos organizadas por capítulos
  photos: [
    {
      id: '1',
      chapter: 'Tu Sonrisa',
      date: 'Recuerdo #1',
      title: 'Esa mirada que lo dice todo',
      dedication: 'No importa cómo haya estado el día, ver tu sonrisa siempre lo mejora todo.',
      imageUrl: '/fotos/foto1.jpg',
      rotation: '-rotate-2',
    },
    {
      id: '2',
      chapter: 'Tu Sonrisa',
      date: 'Recuerdo #2',
      title: 'Tan natural, tan tú',
      dedication: 'Me encanta lo auténtica que eres en cada gesto y en cada fotografía.',
      imageUrl: '/fotos/foto2.jpg',
      rotation: 'rotate-2',
    },
    {
      id: '3',
      chapter: 'Momentos',
      date: 'Recuerdo #3',
      title: 'Con tu gorrita favorita',
      dedication: 'Hasta en los días más sencillos tienes una luz única que no se compara con nada.',
      imageUrl: '/fotos/foto3.jpg',
      rotation: '-rotate-1',
    },
    {
      id: '4',
      chapter: 'Momentos',
      date: 'Recuerdo #4',
      title: 'Tus ojitos tras los lentes',
      dedication: 'Esos ojos que siempre quiero seguir mirando con la misma ilusión de la primera vez.',
      imageUrl: '/fotos/foto4.jpg',
      rotation: 'rotate-2',
    },
    {
      id: '5',
      chapter: 'Momentos',
      date: 'Recuerdo #5',
      title: 'Elegancia y dulzura',
      dedication: 'Cada detalle tuyo me enamora un poquito más.',
      imageUrl: '/fotos/foto5.jpg',
      rotation: '-rotate-2',
    },
    {
      id: '6',
      chapter: 'Días Juntos',
      date: 'Recuerdo #6',
      title: 'Un instante cotidiano',
      dedication: 'Contigo hasta los momentos más tranquilos en casa se sienten especiales.',
      imageUrl: '/fotos/foto6.jpg',
      rotation: 'rotate-1',
    },
    {
      id: '7',
      chapter: 'Tu Luz',
      date: 'Recuerdo #7',
      title: 'Brillando con luz propia',
      dedication: 'Ese brillo en tu mirada y esa sonrisa que no cambiaría por nada del mundo.',
      imageUrl: '/fotos/foto7.jpg',
      rotation: '-rotate-2',
    },
    {
      id: '8',
      chapter: 'Tu Luz',
      date: 'Recuerdo #8',
      title: 'Simplemente hermosa',
      dedication: 'Cada foto tuya es mi fondo de pantalla favorito.',
      imageUrl: '/fotos/foto8.jpg',
      rotation: 'rotate-2',
    },
    {
      id: '9',
      chapter: 'Días Juntos',
      date: 'Recuerdo #9',
      title: 'Mirada serena',
      dedication: 'Gracias por traer tanta paz y alegría a mi vida.',
      imageUrl: '/fotos/foto9.jpg',
      rotation: '-rotate-1',
    },
    {
      id: '10',
      chapter: 'Tu Luz',
      date: 'Recuerdo #10',
      title: 'Tu foto especial',
      dedication: 'Una de esas fotos que guardo con muchísimo cariño porque refleja tu esencia.',
      imageUrl: '/fotos/foto10.jpg',
      rotation: 'rotate-2',
    },
    {
      id: '11',
      chapter: 'Salidas',
      date: 'Recuerdo #11',
      title: 'Tarde frente al mar',
      dedication: 'Por muchísimas más salidas, almuerzos, paseos y recuerdos increíbles juntos.',
      imageUrl: '/fotos/foto11.jpg',
      rotation: '-rotate-2',
    },
    {
      id: '12',
      chapter: 'Hoy y Siempre',
      date: 'Recuerdo #12',
      title: 'Con tu toque morado 💜',
      dedication: 'Este guiño y este álbum en tu color favorito son para recordarte lo mucho que te quiero.',
      imageUrl: '/fotos/foto12.jpg',
      rotation: 'rotate-1',
    },
    {
      id: '13',
      chapter: 'Hoy y Siempre',
      date: 'Recuerdo #13',
      title: 'Tu mirada tan dulce',
      dedication: 'Cada foto tuya tiene algo especial que me hace sonreír apenas la veo.',
      imageUrl: '/fotos/foto15.jpg',
      rotation: '-rotate-2',
    },
  ] as AlbumPhoto[],

  // Sección especial aparte: Película favorita vista juntos por Teams
  favoriteMovie: {
    badge: 'Recuerdo Especial por Teams 🎬',
    title: 'Tu Película Favorita',
    movieName: 'Hacia el bosque de las luciérnagas (Hotarubi no Mori e)',
    dedication:
      'Tu película favorita, que también vi contigo por Teams. Aunque estemos a distancia, compartir esa historia juntos hizo que cada escena se sintiera cerquita y se quedara para siempre en mi corazón.',
    photos: [
      {
        id: 'movie-1',
        chapter: 'Nuestra Película',
        date: 'Noche de Teams ✨',
        title: 'Hacia el bosque de las luciérnagas',
        dedication: 'Viéndola juntos por Teams, disfrutando cada instante contigo.',
        imageUrl: '/fotos/foto13.jpg',
      },
      {
        id: 'movie-2',
        chapter: 'Nuestra Película',
        date: 'Hotarubi no Mori e 💜',
        title: 'Ese abrazo inolvidable',
        dedication: 'Por muchísimas más noches de películas y llamadas por Teams juntos.',
        imageUrl: '/fotos/foto14.jpg',
      },
    ] as AlbumPhoto[],
  },

  // Lugares pendientes (Checklist / Boleto interactivo)
  bucketList: [
    {
      id: 'place-1',
      title: 'Parque de la Pera',
      description: 'Pendiente para caminar sin prisa y tomar mil fotos.',
      imageUrl: '/fotos/parque-pera.jpg',
    },
    {
      id: 'place-2',
      title: 'Lomas Amarillas',
      description: 'Pendiente para escaparnos de la rutina y disfrutar la vista.',
      imageUrl: '/fotos/loma-amarilla.jpg',
    },
    {
      id: 'place-3',
      title: 'Lugar Secreto ???',
      description: 'Próxima aventura en incógnita hasta que subamos nuestra foto juntos 💜',
      imageUrl: '',
    },
  ],

  // 5. Carta final desplegable
  finalLetterTitle: 'Para ti, con todo mi corazón 💜',
  finalLetterBody:
    'Gracias por cada risa, por cada foto que me regalas y por hacer que los días comunes se sientan extraordinarios.\n\nHice este pequeño álbum en tonos morados para recordarte lo especial que eres para mí.\n\nTe quiero muchísimo, hoy y siempre.',
  finalSignature: 'Con todo mi amor ✨',

  // 6. Cupones sorpresa canjeables
  coupons: [
    {
      id: 'c1',
      emoji: '🍽️',
      title: 'Vale por una Cena Especial',
      description: 'Tú eliges el lugar y tu plato favorito, yo invito.',
    },
    {
      id: 'c2',
      emoji: '🎬',
      title: 'Noche de Películas & Dulces',
      description: 'Maratón sin interrupciones con todos tus snacks.',
    },
    {
      id: 'c3',
      emoji: '💜',
      title: 'Abrazo Infinito Sin Caducidad',
      description: 'Válido en cualquier momento, lugar y hora del día.',
    },
  ] as LoveCoupon[],
};
