import type { ArtworkInquiryConfig } from './artworkInquiry';

export interface DetailVideo {
  type: 'video';
  src: string;
  poster: string;
}

// details[] mixes image paths (string) and videos (DetailVideo)
export interface Painting {
  id: string;
  title: string;
  materials: string;
  size?: string;
  year: number;
  images: string[];
  thoughts?: string;
  thoughtsEs?: string;
  details?: Array<string | DetailVideo>;
  inquiry?: ArtworkInquiryConfig;
}

export interface Collection {
  id: string;
  name: string;
  period: string;
  description: string;
  descriptionEs?: string;
  paintings: Painting[];
}

export const COLLABORATION_TYPES = ['book-cover', 'album-art', 'editorial'] as const;
export type CollaborationType = typeof COLLABORATION_TYPES[number];
export type CollaborationText = { en: string; es: string };

export interface CollaborationImage {
  src: string;
  width: number;
  height: number;
  alt: CollaborationText;
}

export interface Collaboration {
  id: string;
  title: CollaborationText;
  type: CollaborationType;
  description: CollaborationText;
  images: CollaborationImage[];
  credits?: { name: string; role: CollaborationText }[];
  publication?: string;
  excerpt?: CollaborationText;
  painting?: { collectionId: string; paintingId: string };
  externalUrl?: string;
  year?: number;
}

export interface ArtPortfolioData {
  collections: Collection[];
  earlyFirstPaintings: Collection[];
  collaborations: Collaboration[];
  selectedWorks: Array<{ image: string; id: string; collectionId: string; paintingId: string }>;
  about: {
    bio: string[];
    bioEs?: string[];
    instagram1Url: string;
    instagram1Handle: string;
    instagram2Url: string;
    instagram2Handle: string;
    photoSrc?: string;
  };
}

const data: ArtPortfolioData = {
  about: {
    bio: [
      "Camilalonart is a Colombian multidisciplinary artist and engineer whose work is rooted in storytelling through everyday moments. She is drawn to what often goes unnoticed: shifting light, subtle gestures, and fleeting instants that quietly hold emotion and meaning. Her practice is focused on painting, working across different materials, from oil paint and watercolors to chalk.",
      "As an artist who moved to Canada, she carries a deep appreciation for this place while holding onto fragments of where she comes from. That in-between space informs how she observes, remembers, and creates. One of the themes she explores in her work is migration and the inner journey of self-discovery, reflecting on identity, belonging, and transformation",
      "With a background in engineering, she brings a quiet sense of structure into her intuitive process, exploring the space where the logical and the emotional coexist.",
      "For her, making art is also a practice of presence, a way of slowing down and noticing the small details that turn ordinary moments into something quietly meaningful."
    ],
    bioEs: [
      "Camilalonart es una artista e ingeniera colombiana multidisciplinaria cuyo trabajo tiene sus raíces en contar historias a través de los momentos cotidianos. Se siente atraída por lo que suele pasar desapercibido: la luz cambiante, los gestos sutiles y los instantes fugaces que guardan emoción y significado en silencio. Su práctica se centra en la pintura, trabajando con distintos materiales, desde óleo y acuarelas hasta tiza.",
      "Como artista que emigró a Canadá, lleva consigo una profunda apreciación por este lugar sin dejar de sostener fragmentos de donde viene. Ese espacio intermedio define cómo observa, recuerda y crea. Uno de los temas que explora en su obra es la migración y el viaje interior de autodescubrimiento, reflexionando sobre la identidad, la pertenencia y la transformación.",
      "Con una formación en ingeniería, aporta un sentido silencioso de estructura a su proceso intuitivo, explorando el espacio donde lo lógico y lo emocional coexisten.",
      "Para ella, hacer arte es también una práctica de presencia: una manera de desacelerar y notar los pequeños detalles que convierten los momentos ordinarios en algo quietamente significativo."
    ],
    instagram1Url: "https://www.instagram.com/camilalonart",
    instagram1Handle: "@camilalonart",
    instagram2Url: "https://www.instagram.com/camilonart",
    instagram2Handle: "@camilonart",
    photoSrc: "/images/aboutTheArtist/TraditionalArt1.webp",
  },

  collections: [
    {
      id: "carrying-home",
      name: "Carrying Home",
      period: "2024",
      description: "A meditation on displacement and belonging. These works explore the space between leaving and arriving, between home and journey.",
      descriptionEs: "Una meditación sobre el desplazamiento y el sentido de pertenencia. Estas obras exploran el espacio entre partir y llegar, entre el hogar y el camino.",
      paintings: [
        {
          id: "carrying-home-01",
          title: "Carrying Home",
          materials: "Mixed media on paper",
          size: "Variable",
          year: 2026,
          images: [
            "/images/art/traditionalArt/Carrying Home/CarryingHome.webp",
          ],
          details: [
            "/images/art/traditionalArt/Carrying Home/Details/CarryingHome_Detalles2.webp",
            "/images/art/traditionalArt/Carrying Home/Details/CarryingHome_Detalles1.webp",
            "/images/art/traditionalArt/Carrying Home/Details/CarryingHome_Detalles3.webp",
          ],
        },
        {
          id: "carrying-home-02",
          title: "In Transit",
          materials: "Oil painting, oil pastels and acrylic on canvas",
          size: "18 x 24 in",
          year: 2025,
          images: ["/images/art/traditionalArt/Carrying Home/InTransit.webp"],
          details: [
            "/images/art/traditionalArt/Carrying Home/Details/InTransit_Detalles1.webp",
            "/images/art/traditionalArt/Carrying Home/Details/InTransit_Detalles2.webp",
            "/images/art/traditionalArt/Carrying Home/Details/InTransit_Detalles3.webp",
            "/images/art/traditionalArt/Carrying Home/Details/InTransit_Detalles4.webp",
            "/images/art/traditionalArt/Carrying Home/Details/InTransit_Detalles0.webp"
          ],
          thoughts: "Un homenaje a quienes viven lejos de donde nacieron… a quienes un día se fueron y tuvieron que aprender a ser de nuevo."
        },
        {
          id: "carrying-home-03",
          title: "Moving",
          materials: "Oil painting, oil pastels and acrylic on canvas",
          size: "24 x 18 in",
          year: 2026,
          images: ["/images/art/traditionalArt/Carrying Home/Moving.webp"],
          details: [
            "/images/art/traditionalArt/Carrying Home/Details/Moving_Detalles1.webp",
            "/images/art/traditionalArt/Carrying Home/Details/Moving_Detalles2.webp",
          ],
          thoughts: "Siempre en transición, siempre en cambio, siempre moviendonos."
        },
        {
          id: "carrying-home-04",
          title: "Together",
          materials: "Oil painting, oil pastels and acrylic on canvas",
          size: "18 x 24 in",
          year: 2025,
          images: ["/images/art/traditionalArt/Carrying Home/We.webp"],
          details: [
            "/images/art/traditionalArt/Carrying Home/Details/We_Detalles1.webp",
          ],
          thoughts: "No nacimos con alas propias… el vuelo nos lo tejieron en la piel quienes vinieron antes. Traigo el pulso de mi tierra, del trabajo, de familias que enfrentaron tiempos duros y aun así siempre siguieron, caminaron con honestidad, con la dignidad de quien avanza sin hacer daño. Mientras pintaba pensaba en ellos… pensaba también en todos los que (por elección o por urgencia) han vuelto a empezar. En quienes se han reconstruido desde cero: a veces en nuevas tierras, o a veces convirtiéndose en una persona distinta incluso sin moverse del lugar de siempre. Al mismo tiempo pensaba en algo más grande… en la idea de que cada uno de nosotros es un universo complejo y distinto… y aun así, en el fondo, todos somos iguales.. Somos humanos, somos animales, somos finitos. Vamos por la vida creando historias, cargando dolores y alegrías… mundos enteros que casi nunca se ven. Hay tanto por contar, tanto por recordar, tanto que con el tiempo se pierde sin que nadie lo note… Pensaba que todos esos rostros desconocidos que caminan a mi lado en la calle son universos enteros, tan complejos como el mío… es increíble como no alcanzamos a dimensionar toda la realidad que cada uno de nosotros guarda… Millones de desconocidos llenos de sueños que intentan abrirse camino, duelos silenciosos que nadie más conoce, pequeñas victorias que sostienen lo imposible. Tantas historias, tantas voces que merecen ser vistas, escuchadas, recordadas. y al final, por más distintos que parezcamos, todos somos lo mismo… animales finitos, humanos, buscando un poco de sentido mientras seguimos avanzando. Y es en esa multitud silenciosa, en esos pasos que avanzan sin mirarse, donde se intuye algo que todos compartimos: la certeza de que no caminamos solos, que somos parte de algo más grande, de algo que sigue vivo cada vez que alguien decide intentarlo una vez más y seguir"
        },
        {
          id: "carrying-home-05",
          title: "Holding Departure",
          materials: "Oil painting, oil pastels and acrylic on canvas",
          size: "18 x 24 in",
          year: 2025,
          images: ["/images/art/traditionalArt/Carrying Home/HoldingDeparture.webp"],
          details: [
            "/images/art/traditionalArt/Carrying Home/Details/HoldingDeparture_Detalles1.webp",
            "/images/art/traditionalArt/Carrying Home/Details/HoldingDeparture_Detalles2.webp",
            "/images/art/traditionalArt/Carrying Home/Details/HoldingDeparture_Detalles3.webp"
          ],
          thoughts: "Aprender a habitarse mientras todo alrededor cambia… Caminar hacia adelante acompañada por las mujeres que fui…  Dejando fragmentos en cada frontera invisible."
        },
      ],
    },
    {
      id: "dear-inner-child",
      name: "Dear Inner Child",
      period: "2023",
      description: "A remembrance of the person we were before the world taught us how to be.",
      descriptionEs: "Un recuerdo de la persona que éramos antes de que el mundo nos enseñara cómo ser.",
      paintings: [
        {
          id: "dear-inner-child-01",
          title: "Adventurous",
          materials: "Watercolor on paper",
          size: "11.81 x 11.81 in",
          year: 2018,
          images: ["/images/art/traditionalArt/Dear Inner Child/Adventurous.webp"],
          details: [
            { type: 'video', src: "/images/art/traditionalArt/Dear Inner Child/Detalles/Adventurous_Process_opt.mp4", poster: "/images/art/traditionalArt/Dear Inner Child/Detalles/Adventurous_Process_poster.webp" },
          ],
        },
        {
          id: "dear-inner-child-02",
          title: "Curious",
          materials: "Watercolor on paper",
          size: "11.81 x 11.81 in",
          year: 2018,
          images: ["/images/art/traditionalArt/Dear Inner Child/Curious.webp"],
        },
        {
          id: "dear-inner-child-03",
          title: "Creative",
          materials: "Watercolor on paper",
          size: "11.81 x 11.81 in",
          year: 2018,
          images: ["/images/art/traditionalArt/Dear Inner Child/Creative.webp"],
        },
        {
          id: "dear-inner-child-04",
          title: "Kind",
          materials: "Watercolor on paper",
          size: "11.81 x 11.81 in",
          year: 2018,
          images: ["/images/art/traditionalArt/Dear Inner Child/Kind.webp"],
        },
        {
          id: "dear-inner-child-05",
          title: "Loyal",
          materials: "Watercolor on paper",
          size: "11.81 x 11.81 in",
          year: 2018,
          images: ["/images/art/traditionalArt/Dear Inner Child/Loyal.webp"],
        },
      ],
    },
    {
      id: "magic",
      name: "Magic",
      period: "2023–2024",
      description: "Finding wonder in ordinary spaces.",
      descriptionEs: "Encontrando maravilla en los espacios cotidianos.",
      paintings: [
        {
          id: "magic-01",
          title: "Luthier",
          materials: "Oil on canvas",
          size: "8.27 x 11.69 in",
          year: 2023,
          images: ["/images/art/traditionalArt/Magic/Luthier.webp"],
          details: [
            "/images/art/traditionalArt/Magic/Detalles/Luthier_Proceso1.webp",
          ],
          thoughts: "The craft of making something whole from broken pieces. A portrait of creation itself.",
          thoughtsEs: "El arte de hacer algo completo a partir de piezas rotas. Un retrato de la creación misma.",
        },
        {
          id: "magic-02",
          title: "Winter Dance",
          materials: "Digital art",
          size: "",
          year: 2022,
          images: ["/images/art/traditionalArt/Magic/WinterDance.webp"],
        },
        {
          id: "magic-03",
          title: "Drawing in a Tub",
          materials: "Mixed media",
          size: "11.81 x 11.81 in",
          year: 2021,
          images: ["/images/art/traditionalArt/Magic/DrawningInATub.webp"],
        },
        {
          id: "magic-04",
          title: "Connection",
          materials: "Digital art",
          size: "",
          year: 2022,
          images: ["/images/art/traditionalArt/Magic/Connection.webp"],
        },
        {
          id: "magic-05",
          title: "First Times",
          materials: "Watercolor",
          size: "11.69 x 8.27 in",
          year: 2021,
          images: ["/images/art/traditionalArt/Magic/FirstTimes.webp"],
        },
        {
          id: "magic-06",
          title: "Viaje a Canada",
          materials: "Digital art",
          size: "",
          year: 2022,
          images: ["/images/art/traditionalArt/StartOver/Viaje a Canada Dibujo.webp"],
          details: [
            "/images/art/traditionalArt/StartOver/Viaje a Canada Dibujo Detalle.webp",
            "/images/art/traditionalArt/StartOver/Viaje a Canada Part 1.webp",
            "/images/art/traditionalArt/StartOver/Viaje a Canada Part 2.webp",
            "/images/art/traditionalArt/StartOver/Viaje a Canada Part 6.webp",
          ],
        }
      ],
    },
    {
      id: "the-essential-is-invisible",
      name: "The Essential is Invisible (Red)",
      period: "2022–2023",
      description: "A suite of works exploring emotional intensity, complexity, and the hidden depths beneath surface appearances. The red doodles are the stories we carry within, the feelings that shape us but often go unseen.",
      descriptionEs: "Una serie de obras que exploran la intensidad emocional, la complejidad y las profundidades ocultas bajo las apariencias. Los garabatos rojos son las historias que llevamos dentro, los sentimientos que nos forman pero que a menudo no se ven.",
      paintings: [
        {
          id: "essential-01",
          title: "First Love",
          materials: "Watercolor, pencil and collage",
          size: "13 x 11 in",
          year: 2017,
          images: ["/images/art/traditionalArt/The essential is invisible (Red)/FirstLove.webp"],
          details: [
            { type: 'video', src: "/images/art/traditionalArt/The essential is invisible (Red)/Detalles/FirstLove_Detalles1_opt.mp4", poster: "/images/art/traditionalArt/The essential is invisible (Red)/Detalles/FirstLove_Detalles1_poster.webp" },
            { type: 'video', src: "/images/art/traditionalArt/The essential is invisible (Red)/Detalles/FirstLove_Detalles2_opt.mp4", poster: "/images/art/traditionalArt/The essential is invisible (Red)/Detalles/FirstLove_Detalles2_poster.webp" },
          ],
        },
        {
          id: "essential-02",
          title: "Crush",
          materials: "Watercolor, pencil and collage",
          size: "11 x 13 in",
          year: 2017,
          images: ["/images/art/traditionalArt/The essential is invisible (Red)/Crush.webp"],
        },
        {
          id: "essential-03",
          title: "I Want You",
          materials: "Watercolor, pencil and collage",
          size: "13 x 11 in",
          year: 2017,
          images: ["/images/art/traditionalArt/The essential is invisible (Red)/IWantYou.webp"],
        },
        {
          id: "essential-04",
          title: "The First One I Actually Liked",
          materials: "Watercolor, pencil and collage",
          size: "13 x 11 in",
          year: 2017,
          images: ["/images/art/traditionalArt/The essential is invisible (Red)/TheFirstOneIActuallyLiked.webp"],
          details: [
            { type: 'video', src: "/images/art/traditionalArt/The essential is invisible (Red)/Detalles/TheFirstOneIActuallyLiked_Detalles1_opt.mp4", poster: "/images/art/traditionalArt/The essential is invisible (Red)/Detalles/TheFirstOneIActuallyLiked_Detalles1_poster.webp" },
            { type: 'video', src: "/images/art/traditionalArt/The essential is invisible (Red)/Detalles/TheFirstOneIActuallyLiked_Detalles2_opt.mp4", poster: "/images/art/traditionalArt/The essential is invisible (Red)/Detalles/TheFirstOneIActuallyLiked_Detalles2_poster.webp" },
          ],
        },
        {
          id: "essential-05",
          title: "Enough",
          materials: "Watercolor, pencil and collage",
          size: "13 x 11 in",
          year: 2017,
          images: ["/images/art/traditionalArt/The essential is invisible (Red)/Enough.webp"],
          details: [
            { type: 'video', src: "/images/art/traditionalArt/The essential is invisible (Red)/Detalles/Enough_Detalles1_opt.mp4", poster: "/images/art/traditionalArt/The essential is invisible (Red)/Detalles/Enough_Detalles1_poster.webp" },
            { type: 'video', src: "/images/art/traditionalArt/The essential is invisible (Red)/Detalles/Enough_Detalles2_opt.mp4", poster: "/images/art/traditionalArt/The essential is invisible (Red)/Detalles/Enough_Detalles2_poster.webp" },
          ],
        },
        {
          id: "essential-06",
          title: "Cautious",
          materials: "Watercolor, pencil and collage",
          size: "13 x 11 in",
          year: 2017,
          images: ["/images/art/traditionalArt/The essential is invisible (Red)/Cautious.webp"],
        },
        {
          id: "essential-07",
          title: "Little Prince",
          materials: "Watercolor, pencil and collage",
          size: "11 x 13 in",
          year: 2017,
          images: ["/images/art/traditionalArt/The essential is invisible (Red)/LittlePrince.webp"],
          details: [
            { type: 'video', src: "/images/art/traditionalArt/The essential is invisible (Red)/Detalles/LittlePrince_Detalles1_opt.mp4", poster: "/images/art/traditionalArt/The essential is invisible (Red)/Detalles/LittlePrince_Detalles1_poster.webp" },
            { type: 'video', src: "/images/art/traditionalArt/The essential is invisible (Red)/Detalles/LittlePrince_Detalles2_opt.mp4", poster: "/images/art/traditionalArt/The essential is invisible (Red)/Detalles/LittlePrince_Detalles2_poster.webp" },
            { type: 'video', src: "/images/art/traditionalArt/The essential is invisible (Red)/Detalles/LittlePrince_Detalles3_opt.mp4", poster: "/images/art/traditionalArt/The essential is invisible (Red)/Detalles/LittlePrince_Detalles3_poster.webp" },
          ],
        },
        {
          id: "essential-08",
          title: "It Didn't Turn Out As Expected",
          materials: "Watercolor, pencil and collage",
          size: "13 x 11 in",
          year: 2017,
          images: ["/images/art/traditionalArt/The essential is invisible (Red)/ItDidntTurnOutAsExpected.webp"],
        },
        {
          id: "essential-09",
          title: "Engineering is Beautiful",
          materials: "Mixed media on paper",
          size: "11 x 13 in",
          year: 2017,
          images: ["/images/art/traditionalArt/The essential is invisible (Red)/EngineeringIsBeautiful.webp"],
          details: [
            { type: 'video', src: "/images/art/traditionalArt/The essential is invisible (Red)/Detalles/EngineeringIsBeautiful_Detalles1_opt.mp4", poster: "/images/art/traditionalArt/The essential is invisible (Red)/Detalles/EngineeringIsBeautiful_Detalles1_poster.webp" },
          ],
        },
        {
          id: "essential-10",
          title: "Carlos Veracierta",
          materials: "Oil on canvas",
          size: "11 × 11 in",
          year: 2017,
          images: ["/images/art/traditionalArt/The essential is invisible (Red)/CarlosVeracierta.webp"],
        },
        {
          id: "essential-11",
          title: "Blue",
          materials: "Watercolor, pencil and collage",
          size: "13 x 11 in",
          year: 2017,
          images: ["/images/art/traditionalArt/The essential is invisible (Red)/Blue.webp"],
        },
        {
          id: "essential-12",
          title: "Calculus Notebook",
          materials: "Watercolor, pencil and collage",
          size: "13 x 11 in",
          year: 2017,
          images: ["/images/art/traditionalArt/The essential is invisible (Red)/CalculusNotebook.webp"],
        },
        {
          id: "essential-13",
          title: "Camila",
          materials: "Watercolor, pencil and collage",
          size: "13 x 11 in",
          year: 2017,
          images: ["/images/art/traditionalArt/The essential is invisible (Red)/Camila.webp"],
        },
        {
          id: "essential-14",
          title: "Girasol",
          materials: "Watercolor, pencil and collage",
          size: "13 x 11 in",
          year: 2017,
          images: ["/images/art/traditionalArt/The essential is invisible (Red)/Girasol.webp"],
        },
      ],
    },
    {
      id: "siempre-vuelvo",
      name: "Siempre vuelvo a esta versión de mi",
      period: "2023",
      description: "Paintings made when I was 17, feeling on top of the world, feeling everything was fine, and finding excitment in everything. Naive and romantic Camila, I always come back to you, to the way you see the world, to the way you feel. These paintings are a love letter to that version of myself, and a reminder that we carry all our versions within us.",
      descriptionEs: "Pinturas hechas cuando tenía 17 años, sintiéndome en la cima del mundo, sintiéndome que todo estaba bien y encontrando emoción en todo. Camila ingenua y romántica, siempre vuelvo a ti, a la forma en que ves el mundo, a la forma en que sientes. Estas pinturas son una carta de amor a esa versión de mí misma, y un recordatorio de que llevamos todas nuestras versiones dentro de nosotros.",
      paintings: [
        {
          id: "siempre-01",
          title: "Calculus",
          materials: "Pen, ink and watercolor on paper",
          size: "8.27 × 11.69 in",
          year: 2016,
          images: ["/images/art/traditionalArt/Siempre vuelvo a esta version de mi/Calculus.webp"],
        },
        {
          id: "siempre-02",
          title: "Camouflage",
          materials: "Pen, ink and watercolor on paper",
          size: "11 x 13 in",
          year: 2016,
          images: ["/images/art/traditionalArt/Siempre vuelvo a esta version de mi/Camouflage.webp"],
          details: [
            "/images/art/traditionalArt/Siempre vuelvo a esta version de mi/Detalles/Camouflage_Details1.webp",
            { type: 'video', src: "/images/art/traditionalArt/Siempre vuelvo a esta version de mi/Detalles/Camouflage_Details2_opt.mp4", poster: "/images/art/traditionalArt/Siempre vuelvo a esta version de mi/Detalles/Camouflage_Details2_poster.webp" },
          ],
        },
        {
          id: "siempre-03",
          title: "Domesticated",
          materials: "Pen, ink and watercolor on paper",
          size: "8.27 × 11.69 in",
          year: 2016,
          images: [
            "/images/art/traditionalArt/Siempre vuelvo a esta version de mi/Domesticated.webp",
            "/images/art/traditionalArt/Siempre vuelvo a esta version de mi/Domesticado.webp",
          ],
        },
        {
          id: "siempre-04",
          title: "Engineering Epistemology",
          materials: "Pen on paper",
          size: "8.27 × 11.69 in",
          year: 2016,
          images: ["/images/art/traditionalArt/Siempre vuelvo a esta version de mi/EngineeringEpistemology.webp"],
        },
        {
          id: "siempre-05",
          title: "Take Me Back to 2016",
          materials: "Pen, ink and watercolor on paper",
          size: "8.27 × 11.69 in",
          year: 2016,
          images: ["/images/art/traditionalArt/Siempre vuelvo a esta version de mi/TakeMeBackTo2016.webp"],
          thoughts: "A nostalgic invocation. What would we tell that version of ourselves? What do we wish we had known?",
          thoughtsEs: "Una invocación nostálgica. ¿Qué le diríamos a esa versión de nosotros mismos? ¿Qué desearíamos haber sabido?",
        },
        {
          id: "siempre-06",
          title: "Tragic Politics",
          materials: "Pen, ink and watercolor on paper",
          size: "11 x 13 in",
          year: 2016,
          images: ["/images/art/traditionalArt/Siempre vuelvo a esta version de mi/TragicPolitics.webp"],
          details: [
            "/images/art/traditionalArt/Siempre vuelvo a esta version de mi/Detalles/TragicPolitics_Details1.webp",
            "/images/art/traditionalArt/Siempre vuelvo a esta version de mi/Detalles/TragicPolitics_Details2.webp",
            { type: 'video', src: "/images/art/traditionalArt/Siempre vuelvo a esta version de mi/Detalles/TragicPolitics_Details3_opt.mp4", poster: "/images/art/traditionalArt/Siempre vuelvo a esta version de mi/Detalles/TragicPolitics_Details3_poster.webp" },
            { type: 'video', src: "/images/art/traditionalArt/Siempre vuelvo a esta version de mi/Detalles/TragicPolitics_Details4_opt.mp4", poster: "/images/art/traditionalArt/Siempre vuelvo a esta version de mi/Detalles/TragicPolitics_Details4_poster.webp" },
            "/images/art/traditionalArt/Siempre vuelvo a esta version de mi/Detalles/TragicPolitics_Details5.webp"
          ],
        },
      ],
    },
    {
      id: "in-your-eyes",
      name: "In Your Eyes",
      period: "2023",
      description: "They say the eyes are the window to the soul. These paintings explore the stories we carry in our gaze, the way we see ourselves and others, and the emotions that flicker behind our eyes.",
      descriptionEs: "Dicen que los ojos son la ventana del alma. Estas pinturas exploran las historias que llevamos en la mirada, la forma en que nos vemos a nosotros mismos y a los demás, y las emociones que parpadean detrás de los ojos.",
      paintings: [
        {
          id: "in-your-eyes-01",
          title: "My Family",
          materials: "Digital art",
          size: "",
          year: 2022,
          images: ["/images/art/traditionalArt/In Your Eyes/MyFamily.webp"],
        },
        {
          id: "in-your-eyes-02",
          title: "Discovering Myself",
          materials: "Digital art",
          size: "",
          year: 2022,
          images: ["/images/art/traditionalArt/In Your Eyes/DiscoveringMyself.webp"],
        },
        {
          id: "in-your-eyes-03",
          title: "Navigate",
          materials: "Digital art",
          size: "",
          year: 2022,
          images: [
            "/images/art/traditionalArt/In Your Eyes/Navigate.webp",
            "/images/art/traditionalArt/In Your Eyes/NavigateCloseup.webp",
          ],
          thoughts: "A large-scale figure study with intimate detail. The closeup reveals what the distance conceals.",
          thoughtsEs: "Un estudio de figura a gran escala con detalles íntimos. El primer plano revela lo que la distancia oculta.",
        },
        {
          id: "in-your-eyes-04",
          title: "Starry Eye",
          materials: "Digital art",
          size: "",
          year: 2019,
          images: ["/images/art/traditionalArt/In Your Eyes/StarryEye.webp"],
        },
      ],
    },
    {
      id: "yellow",
      name: "Yellow",
      period: "2015",
      description: "I love yellow. These works are studies I did as a teen, and I always come back to the way I experienced art back then. Drawing thousands of art pieces, obsessed with the process of making.",
      descriptionEs: "Amo el amarillo. Estas obras son estudios que hice de adolescente, y siempre regreso a la forma en que experimentaba el arte entonces. Dibujando miles de piezas, obsesionada con el proceso de crear.",
      paintings: [
        {
          id: "yellow-01",
          title: "Contigo",
          materials: "Pastels on yellow paper",
          size: "8.27 × 11.69 in",
          year: 2016,
          images: ["/images/art/traditionalArt/Yellow/Contigo.webp"],
        },
        {
          id: "yellow-02",
          title: "Don't Go",
          materials: "Pastels and watercolor on yellow paper",
          size: "8.27 × 11.69 in",
          year: 2016,
          images: ["/images/art/traditionalArt/Yellow/DontGo.webp"],
        },
        {
          id: "yellow-03",
          title: "Escultura",
          materials: "Pastels on yellow paper",
          size: "8.27 × 11.69 in",
          year: 2016,
          images: ["/images/art/traditionalArt/Yellow/Escultura.webp"],
          details: [
            { type: 'video', src: "/images/art/traditionalArt/Yellow/Detalles/Escultura_Detalles1_opt.mp4", poster: "/images/art/traditionalArt/Yellow/Detalles/Escultura_Detalles1_poster.webp" },
            { type: 'video', src: "/images/art/traditionalArt/Yellow/Detalles/Escultura_Detalles2_opt.mp4", poster: "/images/art/traditionalArt/Yellow/Detalles/Escultura_Detalles2_poster.webp" },
          ],
        },
        {
          id: "yellow-04",
          title: "Fractal",
          materials: "Pastels on yellow paper",
          size: "8.27 × 11.69 in",
          year: 2016,
          images: ["/images/art/traditionalArt/Yellow/Fractal.webp"],
        },
        {
          id: "yellow-05",
          title: "Sweet Dreams",
          materials: "Pastels on yellow paper",
          size: "8.27 × 11.69 in",
          year: 2016,
          images: ["/images/art/traditionalArt/Yellow/SweetDreams.webp"],
        },
        {
          id: "yellow-06",
          title: "Abrazarme",
          materials: "Pastels on yellow paper",
          size: "8.27 × 11.69 in",
          year: 2016,
          images: ["/images/art/traditionalArt/Yellow/Abrazarme.webp"],
          details: [
            "/images/art/traditionalArt/Yellow/Detalles/Abrazarme_Detalles1.webp",
            { type: 'video', src: "/images/art/traditionalArt/Yellow/Detalles/Abrazarme_Detalles2_opt.mp4", poster: "/images/art/traditionalArt/Yellow/Detalles/Abrazarme_Detalles2_poster.webp" },
            { type: 'video', src: "/images/art/traditionalArt/Yellow/Detalles/Abrazarme_Detalles3_opt.mp4", poster: "/images/art/traditionalArt/Yellow/Detalles/Abrazarme_Detalles3_poster.webp" },
          ],
        },
        {
          id: "yellow-07",
          title: "Quiet",
          materials: "Pastels on yellow paper",
          size: "8.27 × 11.69 in",
          year: 2016,
          images: ["/images/art/traditionalArt/Yellow/Quiet.webp"],
        },
      ],
    },
    {
      id: "perspective",
      name: "Perspective",
      period: "2022–2023",
      description: "Geometry and not taking it too seriously. An exploration of perspective as a way to play with space, form, and the way we see the world.",
      descriptionEs: "Geometría sin tomársela demasiado en serio. Una exploración de la perspectiva como forma de jugar con el espacio, la forma y la manera en que vemos el mundo.",
      paintings: [
        {
          id: "perspective-01",
          title: "Why Not",
          materials: "Digital art",
          size: "",
          year: 2023,
          images: ["/images/art/traditionalArt/Perspective/WhyNot.webp"],
        },
        {
          id: "perspective-02",
          title: "Not as Naive",
          materials: "Digital art",
          size: "",
          year: 2022,
          images: ["/images/art/traditionalArt/Perspective/NotAsNaive.webp"],
          details: [
            "/images/art/traditionalArt/Perspective/Detalles/NotAsNaive_Proceso1.webp",
            { type: 'video', src: "/images/art/traditionalArt/Perspective/Detalles/NotAsNaive_Proceso2_opt.mp4", poster: "/images/art/traditionalArt/Perspective/Detalles/NotAsNaive_Proceso2_poster.webp" },
          ],
        },
        {
          id: "perspective-03",
          title: "First Attempt",
          materials: "Digital art",
          size: "",
          year: 2022,
          images: ["/images/art/traditionalArt/Perspective/FirstAttempt.webp"],
        },
        {
          id: "perspective-04",
          title: "Don't Take it Too Seriously",
          materials: "Digital art",
          size: "",
          year: 2022,
          images: ["/images/art/traditionalArt/Perspective/DontTakeItTooSeriously.webp"],
        },
      ],
    },
    {
      id: "pandemic-lockdown",
      name: "Pandemic Lockdown",
      period: "2020",
      description: "Works created during isolation. A documentation of interior life, and the way confinement can sharpen perception.",
      descriptionEs: "Obras creadas durante el aislamiento. Una documentación de la vida interior y de cómo el confinamiento puede agudizar la percepción.",
      paintings: [
        {
          id: "pandemic-01",
          title: "Cuarentena",
          materials: "Digital art",
          size: "",
          year: 2020,
          images: ["/images/art/traditionalArt/Pandemic Lockdown/Cuarentena.webp"],
        },
        {
          id: "pandemic-02",
          title: "A través de mi Ventana",
          materials: "Color pencil on paper",
          size: "8.27 × 11.69 in",
          year: 2020,
          images: ["/images/art/traditionalArt/Pandemic Lockdown/AtravesDeMiVentana.webp"],
        },
        {
          id: "pandemic-03",
          title: "En un Rincón de mi Mente",
          materials: "Watercolor on paper",
          size: "8.27 × 11.69 in",
          year: 2020,
          images: ["/images/art/traditionalArt/Pandemic Lockdown/EnUnRinconDeMiMente.webp"],
          details: [
            "/images/art/traditionalArt/Pandemic Lockdown/Detalles/EnUnRinconDeMiMente_Proceso.webp",
          ],
        },
        {
          id: "pandemic-04",
          title: "Pandemic",
          materials: "Color pencil on paper",
          size: "8.27 × 11.69 in",
          year: 2020,
          images: ["/images/art/traditionalArt/Pandemic Lockdown/Pandemic.webp"],
          details: [
            "/images/art/traditionalArt/Pandemic Lockdown/Detalles/Pandemic_Proceso1.webp",
            "/images/art/traditionalArt/Pandemic Lockdown/Detalles/Pandemic_Proceso2.webp",
            "/images/art/traditionalArt/Pandemic Lockdown/Detalles/Pandemic_Proceso3.webp",
          ],
        },
      ],
    },
    {
      id: "mis-raices",
      name: "Mis Raíces",
      period: "2021–2022",
      description: "A return to origins. Works celebrating family, landscape, coffee, and the birds that inhabit the mountains of Colombia.",
      descriptionEs: "Un regreso a los orígenes. Obras que celebran la familia, el paisaje, el café y los pájaros que habitan las montañas de Colombia.",
      paintings: [
        {
          id: "mis-raices-01",
          title: "Aves del Quindío",
          materials: "Watercolor and oil pastel on paper",
          size: "20 × 28 in",
          year: 2025,
          images: ["/images/art/traditionalArt/Mis Raices/AvesDelQuindio.webp"],
          details: [
            "/images/art/traditionalArt/Mis Raices/Detalles/AvesDelQuindio_Detalles1.webp",
            "/images/art/traditionalArt/Mis Raices/Detalles/AvesDelQuindio_Detalles2.webp",
            "/images/art/traditionalArt/Mis Raices/Detalles/AvesDelQuindio_Detalles3.webp",
            "/images/art/traditionalArt/Mis Raices/Detalles/AvesDelQuindio_Detalles4.webp",
            "/images/art/traditionalArt/Mis Raices/Detalles/AvesDelQuindio_Detalles5.webp",
            "/images/art/traditionalArt/Mis Raices/Detalles/AvesDelQuindio_Detalles6.webp",
          ],
        },
        {
          id: "mis-raices-02",
          title: "Colombia",
          materials: "Mixed media",
          size: "",
          year: 2022,
          images: ["/images/art/traditionalArt/Mis Raices/Colombia.webp"],
          details: [
            "/images/art/traditionalArt/Mis Raices/Detalles/Colombia_Detalles1.webp",
            "/images/art/traditionalArt/Mis Raices/Detalles/Colombia_Detalles2.webp",
          ],
        },
        {
          id: "mis-raices-03",
          title: "Paola",
          materials: "Digital art",
          size: "",
          year: 2022,
          images: ["/images/art/traditionalArt/Mis Raices/Paola.webp"],
          details: [
            "/images/art/traditionalArt/Mis Raices/Detalles/Paola-Detalles1.webp",
            "/images/art/traditionalArt/Mis Raices/Detalles/Paola-Detalles2.webp",
            "/images/art/traditionalArt/Mis Raices/Detalles/Paola-Detalles3.webp",
            "/images/art/traditionalArt/Mis Raices/Detalles/Paola-Detalles4.webp",
            "/images/art/traditionalArt/Mis Raices/Detalles/Paola-Detalles5.webp",
            "/images/art/traditionalArt/Mis Raices/Detalles/Paola-Detalles6.webp",
            "/images/art/traditionalArt/Mis Raices/Detalles/Paola-Detalles7.webp",
            "/images/art/traditionalArt/Mis Raices/Detalles/Paola-Detalles8.webp",
          ],
          thoughts: "A portrait of family, of the women who shaped me, of the landscape they carry within.",
          thoughtsEs: "Un retrato de familia, de las mujeres que me formaron, del paisaje que llevan dentro.",
        },
        {
          id: "mis-raices-guacamaya",
          title: "Guacamaya",
          materials: "Color pencil",
          size: "11.7x8.26in",
          year: 2025,
          images: ["/images/art/traditionalArt/Mis Raices/Guacamaya.webp"],
          details: [
            "/images/art/traditionalArt/Mis Raices/Detalles/Guacamaya_Detalles1.webp",
            "/images/art/traditionalArt/Mis Raices/Detalles/Guacamaya_Detalles2.webp",
          ],
        },
      ],
    },
    {
      id: "blanco-y-negro",
      name: "Blanco y Negro",
      period: "2021",
      description: "Studies in contrast and simplicity. Black and white as a way to strip down to essence, to find form in its purest state.",
      descriptionEs: "Estudios en contraste y simplicidad. El blanco y negro como forma de reducir a lo esencial, de encontrar la forma en su estado más puro.",
      paintings: [
        {
          id: "blanco-negro-01",
          title: "Volver",
          materials: "Charcoal on paper",
          size: "8.27 × 11.69 in",
          year: 2021,
          images: ["/images/art/traditionalArt/Blanco y Negro/Volver.webp"],
        },
        {
          id: "blanco-negro-02",
          title: "Jane G.",
          materials: "Color pencil on paper",
          size: "8.27 × 11.69 in",
          year: 2024,
          images: ["/images/art/traditionalArt/Blanco y Negro/JaneG.webp"],
        },
        {
          id: "blanco-negro-03",
          title: "Intento de Puntillismo",
          materials: "Graphite and ink",
          size: "8.27 × 11.69 in",
          year: 2019,
          images: ["/images/art/traditionalArt/Blanco y Negro/IntentoDePuntillismo1.webp"],
        },
        {
          id: "blanco-negro-04",
          title: "Pecas",
          materials: "Graphite and ink",
          size: "8.27 × 11.69 in",
          year: 2021,
          images: ["/images/art/traditionalArt/Blanco y Negro/Pecas.webp"],
        },
        {
          id: "blanco-negro-05",
          title: "Precio",
          materials: "Graphite and ink",
          size: "8.27 × 11.69 in",
          year: 2016,
          images: ["/images/art/traditionalArt/Blanco y Negro/Precio.webp"],
        }
      ],
    },
    {
      id: "red-doodles",
      name: "Red Doodles",
      period: "2021",
      description: "Spontaneous marks and studies. Sketchbook pages that celebrate the joy of line and color without the weight of intention.",
      descriptionEs: "Trazos espontáneos y estudios. Páginas de cuaderno que celebran la alegría del trazo y el color sin el peso de la intención.",
      paintings: [
        {
          id: "red-doodles-01",
          title: "AWS Notes 1",
          materials: "Digital",
          size: "",
          year: 2021,
          images: ["/images/art/traditionalArt/Red Doodles/AWSnotes1.webp"],
        },
        {
          id: "red-doodles-02",
          title: "AWS Notes 2",
          materials: "Digital",
          size: "",
          year: 2021,
          images: ["/images/art/traditionalArt/Red Doodles/AWSnotes2.webp"],
        },
        {
          id: "red-doodles-03",
          title: "AWS Notes 3",
          materials: "Digital",
          size: "",
          year: 2021,
          images: ["/images/art/traditionalArt/Red Doodles/AWSnotes3.webp"],
        },
      ],
    },
    {
      id: "dibujitos-para-will",
      name: "Dibujitos Para Will",
      period: "2023",
      description: "A small series of drawings made with love for Will.",
      descriptionEs: "Una pequeña serie de dibujitos hechos con cariño para Will.",
      paintings: [
        {
          id: "dibujitos-para-will-01",
          title: "Dibujo 1",
          materials: "Mixed media",
          year: 2023,
          images: ["/images/art/traditionalArt/DibujitosParaWill/DibujitoParaWill_1.webp"],
        },
        {
          id: "dibujitos-para-will-02",
          title: "Dibujo 2",
          materials: "Mixed media",
          year: 2023,
          images: ["/images/art/traditionalArt/DibujitosParaWill/DibujitoParaWill_2.webp"],
        },
        {
          id: "dibujitos-para-will-03",
          title: "Dibujo 3",
          materials: "Mixed media",
          year: 2023,
          images: ["/images/art/traditionalArt/DibujitosParaWill/DibujitoParaWill_3.webp"],
        },
        {
          id: "dibujitos-para-will-04",
          title: "Dibujo 4",
          materials: "Mixed media",
          year: 2023,
          images: ["/images/art/traditionalArt/DibujitosParaWill/DibujitoParaWill_4.webp"],
        },
        {
          id: "dibujitos-para-will-05",
          title: "Dibujo 5",
          materials: "Mixed media",
          year: 2023,
          images: ["/images/art/traditionalArt/DibujitosParaWill/DibujitoParaWill_5.webp"],
        },
      ],
    },
    {
      id: "fuego-interior",
      name: "Fuego Interior",
      period: "2024",
      description: "",
      paintings: [
        {
          id: "fuego-interior-01",
          title: "Fuego Interior",
          materials: "Oil painting, oil pastels and acrylic on canvas",
          size: "18 x 24 in",
          year: 2025,
          images: ["/images/art/traditionalArt/Fuego Interior/FuegoInterior.webp"],
          details: [
            "/images/art/traditionalArt/Fuego Interior/Detalles/FuegoInterior_detalles5.webp",
            "/images/art/traditionalArt/Fuego Interior/Detalles/FuegoInterior_detalles1.webp",
            "/images/art/traditionalArt/Fuego Interior/Detalles/FuegoInterior_detalles2.webp",
            "/images/art/traditionalArt/Fuego Interior/Detalles/FuegoInterior_detalles3.webp",
            "/images/art/traditionalArt/Fuego Interior/Detalles/FuegoInterior_detalles4.webp",
          ],
        },
        {
          id: "fuego-interior-02",
          title: "The Inner Tide",
          materials: "Oil painting, oil pastels and acrylic on canvas",
          size: "18 x 24 in",
          year: 2025,
          images: ["/images/art/traditionalArt/Fuego Interior/TheInnerTide.webp"],
        },
      ],
    },
    {
      id: "colorful",
      name: "Colorful",
      period: "2024–2025",
      description: "Vibrant works in marker exploring bold color and expressive line.",
      descriptionEs: "Obras vibrantes en marcador que exploran el color intenso y la línea expresiva.",
      paintings: [
        {
          id: "colorful-nana",
          title: "Nana",
          materials: "Markers",
          size: "16.5x11.7in",
          year: 2025,
          images: ["/images/art/traditionalArt/Colorful/Nana.webp"],
          details: [
            "/images/art/traditionalArt/Colorful/Detalles/Nana_Detalles0.webp",
            "/images/art/traditionalArt/Colorful/Detalles/Nana_Detalles1.webp",
            "/images/art/traditionalArt/Colorful/Detalles/Nana_Detalles2.webp",
            "/images/art/traditionalArt/Colorful/Detalles/Nana_Detalles3.webp",
          ],
        },
        {
          id: "colorful-parapipe",
          title: "Para Pipe",
          materials: "Markers",
          size: "16.5x11.7in",
          year: 2024,
          images: ["/images/art/traditionalArt/Colorful/ParaPipe.webp"],
          details: [
            "/images/art/traditionalArt/Colorful/Detalles/ParaPipe_Detalles2.webp",
            "/images/art/traditionalArt/Colorful/Detalles/ParaPipe_Detalles3.webp",
            "/images/art/traditionalArt/Colorful/Detalles/ParaPipe_Detalles4.webp",
            "/images/art/traditionalArt/Colorful/Detalles/ParaPipe_Detalles1.webp"
          ],
        },
      ],
    },
    {
      id: "otros",
      name: "Otros",
      period: "2023–2025",
      description: "A collection of works that don't fit neatly into a single series: experiments, gifts, and quiet observations.",
      descriptionEs: "Una colección de obras que no encajan en una sola serie: experimentos, regalos y observaciones tranquilas.",
      paintings: [
        {
          id: "otros-azul",
          title: "Azul",
          materials: "Mixed media",
          size: "11.7x8.26in",
          year: 2025,
          images: ["/images/art/traditionalArt/Otros/Detalles/Azul_Proceso4.webp"],
          thoughts: "The image shown documents Azul in progress, not the finished work.",
          thoughtsEs: "La imagen muestra Azul en proceso, no la obra terminada.",
          details: [
            "/images/art/traditionalArt/Otros/Detalles/Azul_Proceso1.webp",
            "/images/art/traditionalArt/Otros/Detalles/Azul_Proceso2.webp",
            "/images/art/traditionalArt/Otros/Detalles/Azul_Proceso3.webp",
            "/images/art/traditionalArt/Otros/Detalles/Azul_Proceso4.webp",
          ],
        },
        {
          id: "otros-menta",
          title: "Menta",
          materials: "Pencil, Watercolor",
          size: "11.7x8.26in",
          year: 2023,
          images: ["/images/art/traditionalArt/Otros/Menta.webp"],
          details: [],
        },
        {
          id: "otros-paginaaleatoriademicuaderno",
          title: "Pagina Aleatoria De Mi Cuaderno",
          materials: "Pencil",
          size: "11.7x8.26in",
          year: 2025,
          images: ["/images/art/traditionalArt/Otros/PaginaAleatoriaDeMiCuaderno.webp"],
          details: [],
        },
        {
          id: "otros-rojo",
          title: "Rojo",
          materials: "Pencil, watercolor",
          size: "16.5x11.7in",
          year: 2025,
          images: ["/images/art/traditionalArt/Otros/Rojo.webp"],
          details: [
            { type: 'video', src: "/images/art/traditionalArt/Otros/Detalles/Rojo_Proceso1_opt.mp4", poster: "/images/art/traditionalArt/Otros/Detalles/Rojo_Proceso1_poster.webp" },
            { type: 'video', src: "/images/art/traditionalArt/Otros/Detalles/Rojo_Proceso2_opt.mp4", poster: "/images/art/traditionalArt/Otros/Detalles/Rojo_Proceso2_poster.webp" },
          ],
        },
        {
          id: "otros-vpl",
          title: "V P L",
          materials: "Ink",
          size: "11.7x8.26in",
          year: 2025,
          images: ["/images/art/traditionalArt/Otros/VPL.webp"],
          details: [],
        },
        {
          id: "otros-vancouverparaken",
          title: "Vancouver Para Ken",
          materials: "Watercolor",
          size: "11.7x8.26in",
          year: 2025,
          images: ["/images/art/traditionalArt/Otros/VancouverParaKen.webp"],
          details: [],
        },
        {
          id: "otros-universidadsimonbolivarparaandres",
          title: "Universidad Simon Bolivar Para Andres",
          materials: "Mixed media",
          size: "",
          year: 2025,
          images: ["/images/art/traditionalArt/Otros/UniversidadSimonBolivarParaAndres.webp"],
          details: [
            "/images/art/traditionalArt/Otros/Detalles/UniversidadSimonBolivarParaAndres_Proceso1.webp",
            "/images/art/traditionalArt/Otros/Detalles/UniversidadSimonBolivarParaAndres_Proceso2.webp",
          ],
        },
      ],
    },
  ],

  earlyFirstPaintings: [
    {
      "id": "acuarelapapelamarillo",
      "name": "AcuarelaPapelAmarillo",
      "period": "2016",
      "description": "Something",
      "descriptionEs": "Algo",
      "paintings": [
        {
          "id": "acuarelapapelamarillo-01",
          "title": "Colibri",
          "materials": "Ink Watercolor",
          "size": "11.7x8.3in",
          "year": 2016,
          "images": [
            "/images/art/oldArt/AcuarelaPapelAmarillo/Colibri_11.7x8.3in_Jul2016_InkWatercolor.webp"
          ]
        },
        {
          "id": "acuarelapapelamarillo-02",
          "title": "DePerfil",
          "materials": "Pastels Yellow Paper Watercolor",
          "size": "11.7x8.3in",
          "year": 2016,
          "images": [
            "/images/art/oldArt/AcuarelaPapelAmarillo/DePerfil_11.7x8.3in_May2016_PastelsYellowPaperWatercolor.webp"
          ]
        },
        {
          "id": "acuarelapapelamarillo-03",
          "title": "EresUnUniversoEntero",
          "materials": "Collage Pastels Yellow Paper",
          "size": "8.3x11.7in",
          "year": 2017,
          "images": [
            "/images/art/oldArt/AcuarelaPapelAmarillo/EresUnUniversoEntero_8.3x11.7in_March2017_CollagePastelsYellowPaper.webp"
          ]
        },
        {
          "id": "acuarelapapelamarillo-04",
          "title": "Iguana",
          "materials": "Ink Watercolor",
          "size": "11.7x8.3in",
          "year": 2016,
          "images": [
            "/images/art/oldArt/AcuarelaPapelAmarillo/Iguana_11.7x8.3in_Jul2016_InkWatercolor.webp"
          ]
        },
        {
          "id": "acuarelapapelamarillo-05",
          "title": "Incompletos",
          "materials": "Pastels Yellow Paper Watercolor",
          "size": "11.7x8.3in",
          "year": 2016,
          "images": [
            "/images/art/oldArt/AcuarelaPapelAmarillo/Incompletos_11.7x8.3in_May2016_PastelsYellowPaperWatercolor.webp"
          ]
        },
        {
          "id": "acuarelapapelamarillo-06",
          "title": "Lineas",
          "materials": "Pastels Yellow Paper",
          "size": "11.7x8.3in",
          "year": 2017,
          "images": [
            "/images/art/oldArt/AcuarelaPapelAmarillo/Lineas_11.7x8.3in_Jan2017_PastelsYellowPaper.webp"
          ]
        },
        {
          "id": "acuarelapapelamarillo-07",
          "title": "Mujer",
          "materials": "Pastels Watercolor Yellow Paper",
          "size": "11.7x8.3in",
          "year": 2016,
          "images": [
            "/images/art/oldArt/AcuarelaPapelAmarillo/Mujer_11.7x8.3in_Sept2016_PastelsWatercolorYellowPaper.webp"
          ]
        },
        {
          "id": "acuarelapapelamarillo-08",
          "title": "Ojitos",
          "materials": "Pastel Watercolor Yellow Paper",
          "size": "11.7x8.3in",
          "year": 2016,
          "images": [
            "/images/art/oldArt/AcuarelaPapelAmarillo/Ojitos_11.7x8.3in_May2016_PastelWatercolorYellowPaper.webp"
          ]
        },
        {
          "id": "acuarelapapelamarillo-09",
          "title": "PaLante",
          "materials": "Ink Watercolor",
          "size": "11.7x8.3in",
          "year": 2016,
          "images": [
            "/images/art/oldArt/AcuarelaPapelAmarillo/PaLante_11.7x8.3in_Jul2016_InkWatercolor.webp"
          ]
        },
        {
          "id": "acuarelapapelamarillo-10",
          "title": "Picks",
          "materials": "Pastel Watercolor Yellow Paper",
          "size": "11.7x8.3in",
          "year": 2016,
          "images": [
            "/images/art/oldArt/AcuarelaPapelAmarillo/Picks_11.7x8.3in_Oct2016_PastelWatercolorYellowPaper.webp"
          ]
        },
        {
          "id": "acuarelapapelamarillo-11",
          "title": "Plumas",
          "materials": "Pastels Yellow Paper Watercolor",
          "size": "11.7x8.3in",
          "year": 2016,
          "images": [
            "/images/art/oldArt/AcuarelaPapelAmarillo/Plumas_11.7x8.3in_May2016_PastelsYellowPaperWatercolor.webp"
          ]
        },
        {
          "id": "acuarelapapelamarillo-12",
          "title": "RachelParaJeraldine",
          "materials": "Pastels Yellow Paper Watercolor Pen.webp",
          "size": "11.7x8.3in",
          "year": 2016,
          "images": [
            "/images/art/oldArt/AcuarelaPapelAmarillo/RachelParaJeraldine_11.7x8.3in_May2016_PastelsYellowPaperWatercolorPen.webp.webp"
          ]
        },
        {
          "id": "acuarelapapelamarillo-13",
          "title": "RachelParaJeraldine",
          "materials": "Yellow Paper Watercolor Pen",
          "size": "11.7x8.3in",
          "year": 2016,
          "images": [
            "/images/art/oldArt/AcuarelaPapelAmarillo/RachelParaJeraldine_11.7x8.3in_May2016_YellowPaperWatercolorPen.webp"
          ]
        },
        {
          "id": "acuarelapapelamarillo-14",
          "title": "RostroFlores",
          "materials": "Pen Watercolor Pastels Yellow Paper",
          "size": "11.7x8.3in",
          "year": 2017,
          "images": [
            "/images/art/oldArt/AcuarelaPapelAmarillo/RostroFlores_11.7x8.3in_Jan2017_PenWatercolorPastelsYellowPaper .webp"
          ]
        },
        {
          "id": "acuarelapapelamarillo-15",
          "title": "RostroOrigami",
          "materials": "Pastels Yellow Paper",
          "size": "11.7x8.3in",
          "year": 2017,
          "images": [
            "/images/art/oldArt/AcuarelaPapelAmarillo/RostroOrigami_11.7x8.3in_Jan2017_PastelsYellowPaper.webp"
          ]
        },
        {
          "id": "acuarelapapelamarillo-16",
          "title": "SerMujer",
          "materials": "Oil",
          "size": "1.7x8.3in",
          "year": 2016,
          "images": [
            "/images/art/oldArt/AcuarelaPapelAmarillo/SerMujer_1.7x8.3in_Sept2016_Oil.webp"
          ]
        },
        {
          "id": "acuarelapapelamarillo-17",
          "title": "SerenaBW",
          "materials": "Pastels Yellow Paper Watercolor",
          "size": "11.7x8.3in",
          "year": 2016,
          "images": [
            "/images/art/oldArt/AcuarelaPapelAmarillo/SerenaBW_11.7x8.3in_May2016_PastelsYellowPaperWatercolor.webp"
          ]
        },
        {
          "id": "acuarelapapelamarillo-18",
          "title": "Serena",
          "materials": "Pastels Yellow Paper",
          "size": "11.7x8.3in",
          "year": 2016,
          "images": [
            "/images/art/oldArt/AcuarelaPapelAmarillo/Serena_11.7x8.3in_May2016_PastelsYellowPaper.webp"
          ]
        },
        {
          "id": "acuarelapapelamarillo-19",
          "title": "UnCuerpoMas",
          "materials": "Ink Watercolor Yellow Paper",
          "size": "11.7x8.3in",
          "year": 2016,
          "images": [
            "/images/art/oldArt/AcuarelaPapelAmarillo/UnCuerpoMas_11.7x8.3in_Jul2016_InkWatercolorYellowPaper.webp"
          ]
        }
      ]
    },
    {
      "id": "color",
      "name": "Color",
      "period": "2015",
      "description": "Something",
      "descriptionEs": "Algo",
      "paintings": [
        {
          "id": "color-01",
          "title": "Chaplin",
          "materials": "Oil",
          "size": "11.7x8.3in",
          "year": 2015,
          "images": [
            "/images/art/oldArt/Color/Chaplin_11.7x8.3in_July2015_Oil.webp"
          ]
        },
        {
          "id": "color-02",
          "title": "MedioRostro1",
          "materials": "Oil",
          "size": "13.8x9.8in",
          "year": 2015,
          "images": [
            "/images/art/oldArt/Color/MedioRostro1_13.8x9.8in_Jul2015_Oil.webp"
          ]
        },
        {
          "id": "color-03",
          "title": "MedioRostro2",
          "materials": "Oil",
          "size": "13.8x9.8in",
          "year": 2015,
          "images": [
            "/images/art/oldArt/Color/MedioRostro2_13.8x9.8in_Aug2015_Oil.webp"
          ]
        },
        {
          "id": "color-04",
          "title": "Opuestos",
          "materials": "Oil",
          "size": "13.8x9.8in",
          "year": 2015,
          "images": [
            "/images/art/oldArt/Color/Opuestos_13.8x9.8in_Aug2015_Oil.webp"
          ]
        },
        {
          "id": "color-05",
          "title": "RostroAcuarela1",
          "materials": "Watercolor",
          "size": "13.8x9.8in",
          "year": 2015,
          "images": [
            "/images/art/oldArt/Color/RostroAcuarela1_13.8x9.8in_July2015_Watercolor.webp"
          ]
        },
        {
          "id": "color-06",
          "title": "RostroAcuarela2",
          "materials": "Watercolor",
          "size": "13.8x9.8in",
          "year": 2015,
          "images": [
            "/images/art/oldArt/Color/RostroAcuarela2_13.8x9.8in_July2015_Watercolor.webp"
          ]
        },
        {
          "id": "color-07",
          "title": "RostroConOjos",
          "materials": "Oil",
          "size": "13.8x9.8in",
          "year": 2015,
          "images": [
            "/images/art/oldArt/Color/RostroConOjos_13.8x9.8in_Jul2015_Oil.webp"
          ]
        },
        {
          "id": "color-08",
          "title": "Rostro",
          "materials": "Oil",
          "size": "13.8x9.8in",
          "year": 2015,
          "images": [
            "/images/art/oldArt/Color/Rostro_13.8x9.8in_Jul2015_Oil.webp"
          ]
        }
      ]
    },
    {
      "id": "cuerpos",
      "name": "Cuerpos",
      "period": "2016",
      "description": "Something",
      "descriptionEs": "Algo",
      "paintings": [
        {
          "id": "cuerpos-01",
          "title": "Ballet",
          "materials": "Pencil.webp",
          "size": "13.8x9.8in",
          "year": 2016,
          "images": [
            "/images/art/oldArt/Cuerpos/Ballet_13.8x9.8in_Dec2016_Pencil.webp.webp"
          ]
        },
        {
          "id": "cuerpos-02",
          "title": "Neblina",
          "materials": "Pencil.webp",
          "size": "13.8x9.8in",
          "year": 2016,
          "images": [
            "/images/art/oldArt/Cuerpos/Neblina_13.8x9.8in_Dec2016_Pencil.webp.webp"
          ]
        },
        {
          "id": "cuerpos-03",
          "title": "Nublada",
          "materials": "Pencil",
          "size": "13.8x9.8in",
          "year": 2016,
          "images": [
            "/images/art/oldArt/Cuerpos/Nublada_13.8x9.8in_Dec2016_Pencil.webp"
          ]
        }
      ]
    },
    {
      "id": "fortaleza",
      "name": "Fortaleza",
      "period": "2016",
      "description": "Something",
      "descriptionEs": "Algo",
      "paintings": [
        {
          "id": "fortaleza-01",
          "title": "Cansada",
          "materials": "Pastels Oil",
          "size": "14x10in",
          "year": 2016,
          "images": [
            "/images/art/oldArt/Fortaleza/Cansada_14x10in_Dec2016_PastelsOil.webp"
          ]
        },
        {
          "id": "fortaleza-02",
          "title": "Fuerte",
          "materials": "Pastels Oil",
          "size": "14x10in",
          "year": 2016,
          "images": [
            "/images/art/oldArt/Fortaleza/Fuerte_14x10in_Dec2016_PastelsOil.webp"
          ]
        },
        {
          "id": "fortaleza-03",
          "title": "No",
          "materials": "Pastels Oil",
          "size": "14x10in",
          "year": 2016,
          "images": [
            "/images/art/oldArt/Fortaleza/No_14x10in_Dec2016_PastelsOil.webp"
          ]
        }
      ]
    },
    {
      "id": "journal",
      "name": "Journal",
      "period": "2016",
      "description": "Something",
      "descriptionEs": "Algo",
      "paintings": [
        {
          "id": "journal-01",
          "title": "Anatomia",
          "materials": "Pastels Oil.webp",
          "size": "7x5in",
          "year": 2016,
          "images": [
            "/images/art/oldArt/Journal/Anatomia_7x5in_Dec2016_PastelsOil.webp.webp"
          ]
        },
        {
          "id": "journal-02",
          "title": "CuerposDeMiDiario",
          "materials": "Pastels Oil.webp",
          "size": "7x5in",
          "year": 2016,
          "images": [
            "/images/art/oldArt/Journal/CuerposDeMiDiario_7x5in_Dec2016_PastelsOil.webp.webp"
          ]
        },
        {
          "id": "journal-03",
          "title": "DiarioPaginaAleatoria",
          "materials": "Pastels Oil.webp",
          "size": "7x5in",
          "year": 2016,
          "images": [
            "/images/art/oldArt/Journal/DiarioPaginaAleatoria_7x5in_Dec2016_PastelsOil.webp.webp"
          ]
        },
        {
          "id": "journal-04",
          "title": "Ojo1",
          "materials": "Pastels",
          "size": "7x5in",
          "year": 2016,
          "images": [
            "/images/art/oldArt/Journal/Ojo1_7x5in_FEb2016_Pastels.webp"
          ]
        },
        {
          "id": "journal-05",
          "title": "Ojo2",
          "materials": "Pastels",
          "size": "7x5in",
          "year": 2016,
          "images": [
            "/images/art/oldArt/Journal/Ojo2_7x5in_FEb2016_Pastels.webp"
          ]
        }
      ]
    },
    {
      "id": "mascotas",
      "name": "Mascotas",
      "period": "2017",
      "description": "Something",
      "descriptionEs": "Algo",
      "paintings": [
        {
          "id": "mascotas-01",
          "title": "Arturo",
          "materials": "Watercolor.webp",
          "size": "11.7x8.3in",
          "year": 2017,
          "images": [
            "/images/art/oldArt/Mascotas/Arturo_11.7x8.3in_Nov2017_Watercolor.webp.webp"
          ]
        },
        {
          "id": "mascotas-02",
          "title": "Gatito",
          "materials": "Fabric Color Ink Watercolor",
          "size": "14x8.3in",
          "year": 2017,
          "images": [
            "/images/art/oldArt/Mascotas/Gatito_14x8.3in_Jun2017_FabricColorInkWatercolor.webp"
          ]
        },
        {
          "id": "mascotas-03",
          "title": "Thor",
          "materials": "Watercolor Color",
          "size": "11.7x8.3in",
          "year": 2017,
          "images": [
            "/images/art/oldArt/Mascotas/Thor_11.7x8.3in_Aug2017_WatercolorColor.webp"
          ]
        }
      ]
    },
    {
      "id": "oleosadolescente",
      "name": "OleosAdolescente",
      "period": "2026",
      "description": "Something",
      "descriptionEs": "Algo",
      "paintings": [
        {
          "id": "oleosadolescente-01",
          "title": "AbstractVsRealist",
          "materials": "Oil",
          "size": "24x18in",
          "year": 2026,
          "images": [
            "/images/art/oldArt/OleosAdolescente/AbstractVsRealist_24x18in_Jul2026_Oil.webp"
          ]
        },
        {
          "id": "oleosadolescente-02",
          "title": "BuqueEscuelaGloria",
          "materials": "Oil",
          "size": "30x40in",
          "year": 2015,
          "images": [
            "/images/art/oldArt/OleosAdolescente/BuqueEscuelaGloria_30x40in_Oct2015_Oil.webp"
          ]
        },
        {
          "id": "oleosadolescente-03",
          "title": "Caos",
          "materials": "Oil",
          "size": "18x24in",
          "year": 2015,
          "images": [
            "/images/art/oldArt/OleosAdolescente/Caos_18x24in_Nov2015_Oil.webp"
          ]
        },
        {
          "id": "oleosadolescente-04",
          "title": "DiaDelAmorYAmistad",
          "materials": "Oil",
          "size": "24x18in",
          "year": 2016,
          "images": [
            "/images/art/oldArt/OleosAdolescente/DiaDelAmorYAmistad_24x18in_Feb2016_Oil.webp"
          ]
        },
        {
          "id": "oleosadolescente-05",
          "title": "Einstein",
          "materials": "Oil",
          "size": "18x24in",
          "year": 2016,
          "images": [
            "/images/art/oldArt/OleosAdolescente/Einstein_18x24in_Jan2016_Oil.webp"
          ]
        },
        {
          "id": "oleosadolescente-06",
          "title": "EllaSeBañaEnIlusionesParaLimpiarLasImpurezas",
          "materials": "Oil",
          "size": "18x24in",
          "year": 2016,
          "images": [
            "/images/art/oldArt/OleosAdolescente/EllaSeBañaEnIlusionesParaLimpiarLasImpurezas_18x24in_Aug2016_Oil.webp"
          ]
        },
        {
          "id": "oleosadolescente-07",
          "title": "Explorandome",
          "materials": "Oil",
          "size": "24x18in",
          "year": 2016,
          "images": [
            "/images/art/oldArt/OleosAdolescente/Explorandome_24x18in_May2016_Oil.webp"
          ]
        },
        {
          "id": "oleosadolescente-08",
          "title": "Hombre",
          "materials": "Oil",
          "size": "40x17in",
          "year": 2016,
          "images": [
            "/images/art/oldArt/OleosAdolescente/Hombre_40x17in_Feb2016_Oil.webp"
          ]
        },
        {
          "id": "oleosadolescente-09",
          "title": "Ignorancia",
          "materials": "Oil",
          "size": "18x24in",
          "year": 2016,
          "images": [
            "/images/art/oldArt/OleosAdolescente/Ignorancia_18x24in_Aug2016_Oil.webp"
          ]
        },
        {
          "id": "oleosadolescente-10",
          "title": "Infancia",
          "materials": "Oil",
          "size": "18x24in",
          "year": 2016,
          "images": [
            "/images/art/oldArt/OleosAdolescente/Infancia_18x24in_Jan2016_Oil.webp"
          ]
        },
        {
          "id": "oleosadolescente-11",
          "title": "Masquerade",
          "materials": "Oil",
          "size": "24x18in",
          "year": 2015,
          "images": [
            "/images/art/oldArt/OleosAdolescente/Masquerade_24x18in_Nov2015_Oil.webp"
          ]
        },
        {
          "id": "oleosadolescente-12",
          "title": "Melting",
          "materials": "Oil",
          "size": "24x18in",
          "year": 2016,
          "images": [
            "/images/art/oldArt/OleosAdolescente/Melting_24x18in_Feb2016_Oil.webp"
          ]
        },
        {
          "id": "oleosadolescente-13",
          "title": "Mujer",
          "materials": "Oil",
          "size": "40x17in",
          "year": 2016,
          "images": [
            "/images/art/oldArt/OleosAdolescente/Mujer_40x17in_Jan2016_Oil.webp"
          ]
        },
        {
          "id": "oleosadolescente-14",
          "title": "PintarConCuchillos",
          "materials": "Oil.",
          "size": "24x18in",
          "year": 2016,
          "images": [
            "/images/art/oldArt/OleosAdolescente/PintarConCuchillos_24x18in_Oct2016_Oil..webp"
          ]
        },
        {
          "id": "oleosadolescente-15",
          "title": "Placer",
          "materials": "Oil.",
          "size": "24x18in",
          "year": 2016,
          "images": [
            "/images/art/oldArt/OleosAdolescente/Placer_24x18in_May2016_Oil..webp"
          ]
        },
        {
          "id": "oleosadolescente-16",
          "title": "QuieroSerTuTango",
          "materials": "Oil",
          "size": "24x18in",
          "year": 2015,
          "images": [
            "/images/art/oldArt/OleosAdolescente/QuieroSerTuTango_24x18in_Sept2015_Oil.webp"
          ]
        },
        {
          "id": "oleosadolescente-18",
          "title": "SofiYCami",
          "materials": "Oil",
          "size": "18x24in",
          "year": 2016,
          "images": [
            "/images/art/oldArt/OleosAdolescente/SofiYCami_18x24in_Jan2016_Oil.webp"
          ]
        },
        {
          "id": "oleosadolescente-19",
          "title": "SomosSoloUno",
          "materials": "Oil",
          "size": "40x17in",
          "year": 2016,
          "images": [
            "/images/art/oldArt/OleosAdolescente/SomosSoloUno_40x17in_March2016_Oil.webp"
          ]
        },
        {
          "id": "oleosadolescente-20",
          "title": "Tiempo",
          "materials": "Oil",
          "size": "40x17in",
          "year": 2016,
          "images": [
            "/images/art/oldArt/OleosAdolescente/Tiempo_40x17in_March2016_Oil.webp"
          ]
        }
      ]
    },
    {
      "id": "otros-early-work",
      "name": "Otros",
      "period": "2017",
      "description": "Something",
      "descriptionEs": "Algo",
      "paintings": [
        {
          "id": "otros-01",
          "title": "Abstraccion",
          "materials": "Pen Paper",
          "size": "10×12in",
          "year": 2017,
          "images": [
            "/images/art/oldArt/Otros/Abstraccion_10×12in_Jul2017_PenPaper.webp"
          ]
        },
        {
          "id": "otros-02",
          "title": "Azar",
          "materials": "Color Pencil",
          "size": "8×10in",
          "year": 2017,
          "images": [
            "/images/art/oldArt/Otros/Azar_8×10in_Oct2017_ColorPencil.webp"
          ]
        },
        {
          "id": "otros-03",
          "title": "EresUnUniversoEntero",
          "materials": "",
          "size": "12x16in",
          "year": 2016,
          "images": [
            "/images/art/oldArt/Otros/EresUnUniversoEntero_12x16in_April2016ColorPencil.webp"
          ]
        },
        {
          "id": "otros-04",
          "title": "Garabatos",
          "materials": "Pen Watercolor",
          "size": "12×8in",
          "year": 2014,
          "images": [
            "/images/art/oldArt/Otros/Garabatos_12×8in_2014_PenWatercolor.webp"
          ]
        },
        {
          "id": "otros-05",
          "title": "Impresionismo",
          "materials": "Oil Pastels",
          "size": "12×10in",
          "year": 2017,
          "images": [
            "/images/art/oldArt/Otros/Impresionismo_12×10in_Nov2017_OilPastels.webp"
          ]
        },
        {
          "id": "otros-06",
          "title": "Labios",
          "materials": "Color Pencilwebp",
          "size": "8×10in",
          "year": 2015,
          "images": [
            "/images/art/oldArt/Otros/Labios_8×10in_Jul2015_ColorPencilwebp.webp"
          ]
        },
        {
          "id": "otros-07",
          "title": "Rostro",
          "materials": "Watercolor",
          "size": "11.7x8.3in",
          "year": 2016,
          "images": [
            "/images/art/oldArt/Otros/Rostro_11.7x8.3in_Sept2016_Watercolor.webp"
          ]
        },
        {
          "id": "otros-08",
          "title": "Sabiduria",
          "materials": "Watercolor",
          "size": "10×12in",
          "year": 2017,
          "images": [
            "/images/art/oldArt/Otros/Sabiduria_10×12in_Nov2017_Watercolor.webp"
          ]
        },
        {
          "id": "otros-09",
          "title": "UnBesito",
          "materials": "Watercolor",
          "size": "10×12in",
          "year": 2016,
          "images": [
            "/images/art/oldArt/Otros/UnBesito_10×12in_Dec2016_Watercolor.webp"
          ]
        }
      ]
    },
    {
      "id": "partituras",
      "name": "Partituras",
      "period": "2016",
      "description": "Something",
      "descriptionEs": "Algo",
      "paintings": [
        {
          "id": "partituras-01",
          "title": "Mozart",
          "materials": "Watercolor",
          "size": "11.7x8.3in",
          "year": 2016,
          "images": [
            "/images/art/oldArt/Partituras/Mozart_11.7x8.3in_Nov2016_Watercolor.webp"
          ]
        },
        {
          "id": "partituras-02",
          "title": "SonataIX",
          "materials": "Watercolor Pen",
          "size": "1.7x8.3in",
          "year": 2016,
          "images": [
            "/images/art/oldArt/Partituras/SonataIX_1.7x8.3in_Nov2016_WatercolorPen.webp"
          ]
        },
        {
          "id": "partituras-03",
          "title": "SonataK282",
          "materials": "Watercolor Pen.",
          "size": "1.7x8.3in",
          "year": 2016,
          "images": [
            "/images/art/oldArt/Partituras/SonataK282_1.7x8.3in_Nov2016_WatercolorPen..webp"
          ]
        },
        {
          "id": "partituras-04",
          "title": "SonataN28",
          "materials": "Watercolor Pen.",
          "size": "1.7x8.3in",
          "year": 2016,
          "images": [
            "/images/art/oldArt/Partituras/SonataN28_1.7x8.3in_Nov2016_WatercolorPen..webp"
          ]
        }
      ]
    },
    {
      "id": "primerosdibujos",
      "name": "PrimerosDibujos",
      "period": "2014",
      "description": "Something",
      "descriptionEs": "Algo",
      "paintings": [
        {
          "id": "primerosdibujos-01",
          "title": "AlejandraCardozo",
          "materials": "Pencil",
          "size": "8.5×11in",
          "year": 2014,
          "images": [
            "/images/art/oldArt/PrimerosDibujos/AlejandraCardozo_8.5×11in_2014_Pencil.webp"
          ]
        },
        {
          "id": "primerosdibujos-02",
          "title": "AlgunaCelebridad",
          "materials": "Color Pencil",
          "size": "8.5×11in",
          "year": 2013,
          "images": [
            "/images/art/oldArt/PrimerosDibujos/AlgunaCelebridad_8.5×11in_2013_ColorPencil.webp"
          ]
        },
        {
          "id": "primerosdibujos-03",
          "title": "Anime2",
          "materials": "Color Pencil",
          "size": "8.5×11in",
          "year": 2012,
          "images": [
            "/images/art/oldArt/PrimerosDibujos/Anime2_8.5×11in_2012_ColorPencil.webp"
          ]
        },
        {
          "id": "primerosdibujos-04",
          "title": "Anime3",
          "materials": "Color Pencil",
          "size": "8.5×11in",
          "year": 2012,
          "images": [
            "/images/art/oldArt/PrimerosDibujos/Anime3_8.5×11in_2012_ColorPencil.webp"
          ]
        },
        {
          "id": "primerosdibujos-05",
          "title": "Anime4",
          "materials": "Color Pencil",
          "size": "8.5×11in",
          "year": 2012,
          "images": [
            "/images/art/oldArt/PrimerosDibujos/Anime4_8.5×11in_2012_ColorPencil.webp"
          ]
        },
        {
          "id": "primerosdibujos-06",
          "title": "AnimeCirco",
          "materials": "Color Pencil",
          "size": "8.5×11in",
          "year": 2012,
          "images": [
            "/images/art/oldArt/PrimerosDibujos/AnimeCirco_8.5×11in_2012_ColorPencil.webp"
          ]
        },
        {
          "id": "primerosdibujos-07",
          "title": "Anime",
          "materials": "Color Pencil",
          "size": "8.5×11in",
          "year": 2012,
          "images": [
            "/images/art/oldArt/PrimerosDibujos/Anime_8.5×11in_2012_ColorPencil.webp"
          ]
        },
        {
          "id": "primerosdibujos-08",
          "title": "Circo",
          "materials": "Color Pencil",
          "size": "8.5×11in",
          "year": 2012,
          "images": [
            "/images/art/oldArt/PrimerosDibujos/Circo_8.5×11in_2012_ColorPencil.webp"
          ]
        },
        {
          "id": "primerosdibujos-09",
          "title": "DanielaArredondo",
          "materials": "Pencil",
          "size": "8.5×11in",
          "year": 2014,
          "images": [
            "/images/art/oldArt/PrimerosDibujos/DanielaArredondo_8.5×11in_2014_Pencil.webp"
          ]
        },
        {
          "id": "primerosdibujos-10",
          "title": "Dragon",
          "materials": "Color Pencil",
          "size": "8.5×11in",
          "year": 2012,
          "images": [
            "/images/art/oldArt/PrimerosDibujos/Dragon_8.5×11in_2012_ColorPencil.webp"
          ]
        },
        {
          "id": "primerosdibujos-11",
          "title": "Eagle",
          "materials": "Color Pencil",
          "size": "8.5×11in",
          "year": 2012,
          "images": [
            "/images/art/oldArt/PrimerosDibujos/Eagle_8.5×11in_2012_ColorPencil.webp"
          ]
        },
        {
          "id": "primerosdibujos-12",
          "title": "Gato",
          "materials": "Color Pencil",
          "size": "8.5×11in",
          "year": 2012,
          "images": [
            "/images/art/oldArt/PrimerosDibujos/Gato_8.5×11in_2012_ColorPencil.webp"
          ]
        },
        {
          "id": "primerosdibujos-13",
          "title": "IntentoDeDemiLovato",
          "materials": "Color Pencil",
          "size": "8.5×11in",
          "year": 2013,
          "images": [
            "/images/art/oldArt/PrimerosDibujos/IntentoDeDemiLovato_8.5×11in_2013_ColorPencil.webp"
          ]
        },
        {
          "id": "primerosdibujos-14",
          "title": "Joaquin",
          "materials": "Color Pencil",
          "size": "8.5×11in",
          "year": 2013,
          "images": [
            "/images/art/oldArt/PrimerosDibujos/Joaquin_8.5×11in_2013_ColorPencil.webp"
          ]
        },
        {
          "id": "primerosdibujos-15",
          "title": "Juanita",
          "materials": "Color Pencil",
          "size": "8.5×11in",
          "year": 2013,
          "images": [
            "/images/art/oldArt/PrimerosDibujos/Juanita_8.5×11in_2013_ColorPencil.webp"
          ]
        },
        {
          "id": "primerosdibujos-16",
          "title": "Juliana",
          "materials": "Pencil",
          "size": "8.5×11in",
          "year": 2014,
          "images": [
            "/images/art/oldArt/PrimerosDibujos/Juliana_8.5×11in_2014_Pencil.webp"
          ]
        },
        {
          "id": "primerosdibujos-17",
          "title": "Majo",
          "materials": "Color Pencil",
          "size": "8.5×11in",
          "year": 2013,
          "images": [
            "/images/art/oldArt/PrimerosDibujos/Majo_8.5×11in_2013_ColorPencil.webp"
          ]
        },
        {
          "id": "primerosdibujos-18",
          "title": "Malefica",
          "materials": "Pencil",
          "size": "8.5×11in",
          "year": 2014,
          "images": [
            "/images/art/oldArt/PrimerosDibujos/Malefica_8.5×11in_2014_Pencil.webp"
          ]
        },
        {
          "id": "primerosdibujos-19",
          "title": "Manga2",
          "materials": "Color Pencil",
          "size": "8.5×11in",
          "year": 2012,
          "images": [
            "/images/art/oldArt/PrimerosDibujos/Manga2_8.5×11in_2012_ColorPencil.webp"
          ]
        },
        {
          "id": "primerosdibujos-20",
          "title": "Manga",
          "materials": "Color Pencil",
          "size": "8.5×11in",
          "year": 2012,
          "images": [
            "/images/art/oldArt/PrimerosDibujos/Manga_8.5×11in_2012_ColorPencil.webp"
          ]
        },
        {
          "id": "primerosdibujos-21",
          "title": "NicolasCardozo",
          "materials": "Pencil",
          "size": "8.5×11in",
          "year": 2014,
          "images": [
            "/images/art/oldArt/PrimerosDibujos/NicolasCardozo_8.5×11in_2014_Pencil.webp"
          ]
        },
        {
          "id": "primerosdibujos-22",
          "title": "Ojo2",
          "materials": "Color Pencil",
          "size": "8.5×11in",
          "year": 2012,
          "images": [
            "/images/art/oldArt/PrimerosDibujos/Ojo2_8.5×11in_2012_ColorPencil.webp"
          ]
        },
        {
          "id": "primerosdibujos-23",
          "title": "Ojo3",
          "materials": "Color Pencil",
          "size": "8.5×11in",
          "year": 2012,
          "images": [
            "/images/art/oldArt/PrimerosDibujos/Ojo3_8.5×11in_2012_ColorPencil.webp"
          ]
        },
        {
          "id": "primerosdibujos-24",
          "title": "Ojo",
          "materials": "Color Pencil",
          "size": "8.5×11in",
          "year": 2012,
          "images": [
            "/images/art/oldArt/PrimerosDibujos/Ojo_8.5×11in_2012_ColorPencil.webp"
          ]
        },
        {
          "id": "primerosdibujos-25",
          "title": "Ojos8.5×11in",
          "materials": "",
          "size": "2012",
          "year": 0,
          "images": [
            "/images/art/oldArt/PrimerosDibujos/Ojos8.5×11in_2012_Pencil.webp"
          ]
        },
        {
          "id": "primerosdibujos-26",
          "title": "Ojos",
          "materials": "Color Pencil",
          "size": "8.5×11in",
          "year": 2012,
          "images": [
            "/images/art/oldArt/PrimerosDibujos/Ojos_8.5×11in_2012_ColorPencil.webp"
          ]
        },
        {
          "id": "primerosdibujos-27",
          "title": "Papa",
          "materials": "Color Pencil",
          "size": "8.5×11in",
          "year": 2012,
          "images": [
            "/images/art/oldArt/PrimerosDibujos/Papa_8.5×11in_2012_ColorPencil.webp"
          ]
        },
        {
          "id": "primerosdibujos-28",
          "title": "Perrito",
          "materials": "Pencil",
          "size": "8.5×11in",
          "year": 2012,
          "images": [
            "/images/art/oldArt/PrimerosDibujos/Perrito_8.5×11in_2012_Pencil.webp"
          ]
        },
        {
          "id": "primerosdibujos-29",
          "title": "Piwi",
          "materials": "Color Pencil",
          "size": "8.5×11in",
          "year": 2012,
          "images": [
            "/images/art/oldArt/PrimerosDibujos/Piwi_8.5×11in_2012_ColorPencil.webp"
          ]
        },
        {
          "id": "primerosdibujos-30",
          "title": "RafaellaChavez",
          "materials": "Pencil",
          "size": "8.5×11in",
          "year": 2014,
          "images": [
            "/images/art/oldArt/PrimerosDibujos/RafaellaChavez_8.5×11in_2014_Pencil.webp"
          ]
        },
        {
          "id": "primerosdibujos-31",
          "title": "Retrato2",
          "materials": "Color Pencil",
          "size": "8.5×11in",
          "year": 2013,
          "images": [
            "/images/art/oldArt/PrimerosDibujos/Retrato2_8.5×11in_2013_ColorPencil.webp"
          ]
        },
        {
          "id": "primerosdibujos-32",
          "title": "Rostro18.5×11in",
          "materials": "",
          "size": "2013",
          "year": 0,
          "images": [
            "/images/art/oldArt/PrimerosDibujos/Rostro18.5×11in_2013_Pencil.webp"
          ]
        },
        {
          "id": "primerosdibujos-33",
          "title": "Rostro2",
          "materials": "Color Pencil",
          "size": "8.5×11in",
          "year": 2012,
          "images": [
            "/images/art/oldArt/PrimerosDibujos/Rostro2_8.5×11in_2012_ColorPencil.webp"
          ]
        },
        {
          "id": "primerosdibujos-34",
          "title": "SebasRK",
          "materials": "Pencil",
          "size": "8.5×11in",
          "year": 2014,
          "images": [
            "/images/art/oldArt/PrimerosDibujos/SebasRK_8.5×11in_2014_Pencil.webp"
          ]
        },
        {
          "id": "primerosdibujos-35",
          "title": "SebastianGaldamez",
          "materials": "Pencil",
          "size": "8.5×11in",
          "year": 2014,
          "images": [
            "/images/art/oldArt/PrimerosDibujos/SebastianGaldamez_8.5×11in_2014_Pencil.webp"
          ]
        },
        {
          "id": "primerosdibujos-36",
          "title": "SebastianGutierrez",
          "materials": "Pencil",
          "size": "8.5×11in",
          "year": 2014,
          "images": [
            "/images/art/oldArt/PrimerosDibujos/SebastianGutierrez_8.5×11in_2014_Pencil.webp"
          ]
        },
        {
          "id": "primerosdibujos-37",
          "title": "Tyler",
          "materials": "Pencil",
          "size": "8.5×11in",
          "year": 2013,
          "images": [
            "/images/art/oldArt/PrimerosDibujos/Tyler_8.5×11in_2013_Pencil.webp"
          ]
        },
        {
          "id": "primerosdibujos-38",
          "title": "ValeSuarez",
          "materials": "Pencil",
          "size": "8.5×11in",
          "year": 2014,
          "images": [
            "/images/art/oldArt/PrimerosDibujos/ValeSuarez_8.5×11in_2014_Pencil.webp"
          ]
        },
        {
          "id": "primerosdibujos-39",
          "title": "ValeriaMartin",
          "materials": "Pencil",
          "size": "8.5×11in",
          "year": 2014,
          "images": [
            "/images/art/oldArt/PrimerosDibujos/ValeriaMartin_8.5×11in_2014_Pencil.webp"
          ]
        },
        {
          "id": "primerosdibujos-40",
          "title": "Valeria",
          "materials": "Color Pencil",
          "size": "8.5×11in",
          "year": 2013,
          "images": [
            "/images/art/oldArt/PrimerosDibujos/Valeria_8.5×11in_2013_ColorPencil.webp"
          ]
        }
      ]
    },
    {
      "id": "primerosretratos",
      "name": "PrimerosRetratos",
      "period": "2016",
      "description": "Something",
      "descriptionEs": "Algo",
      "paintings": [
        {
          "id": "primerosretratos-01",
          "title": "AbuelitaLucre",
          "materials": "Color Pencil",
          "size": "8.5×11in",
          "year": 2016,
          "images": [
            "/images/art/oldArt/PrimerosRetratos/AbuelitaLucre_8.5×11in_2016_ColorPencil.webp"
          ]
        },
        {
          "id": "primerosretratos-02",
          "title": "AbuelitoLuis",
          "materials": "Color Pencil",
          "size": "8.5×11in",
          "year": 2016,
          "images": [
            "/images/art/oldArt/PrimerosRetratos/AbuelitoLuis_8.5×11in_2016_ColorPencil.webp"
          ]
        },
        {
          "id": "primerosretratos-03",
          "title": "AbueloJairo",
          "materials": "Color Pencil",
          "size": "8.5×11in",
          "year": 2016,
          "images": [
            "/images/art/oldArt/PrimerosRetratos/AbueloJairo_8.5×11in_2016_ColorPencil.webp"
          ]
        },
        {
          "id": "primerosretratos-04",
          "title": "ArianaGrande",
          "materials": "Color Pencil",
          "size": "8.5×11in",
          "year": 2014,
          "images": [
            "/images/art/oldArt/PrimerosRetratos/ArianaGrande_8.5×11in_2014_ColorPencil.webp"
          ]
        },
        {
          "id": "primerosretratos-05",
          "title": "Cara",
          "materials": "Color Pencil",
          "size": "8.5×11in",
          "year": 2015,
          "images": [
            "/images/art/oldArt/PrimerosRetratos/Cara_8.5×11in_2015_ColorPencil.webp"
          ]
        },
        {
          "id": "primerosretratos-06",
          "title": "DanielaArredondo",
          "materials": "Color Pencil",
          "size": "8.5×11in",
          "year": 2016,
          "images": [
            "/images/art/oldArt/PrimerosRetratos/DanielaArredondo_8.5×11in_2016_ColorPencil.webp"
          ]
        },
        {
          "id": "primerosretratos-07",
          "title": "ElSombrerero",
          "materials": "Color Pencil",
          "size": "8.5×11in",
          "year": 2016,
          "images": [
            "/images/art/oldArt/PrimerosRetratos/ElSombrerero_8.5×11in_2016_ColorPencil.webp"
          ]
        },
        {
          "id": "primerosretratos-08",
          "title": "JuanitaGuerra",
          "materials": "Color Pencil",
          "size": "8.5×11in",
          "year": 2016,
          "images": [
            "/images/art/oldArt/PrimerosRetratos/JuanitaGuerra_8.5×11in_2016_ColorPencil.webp"
          ]
        },
        {
          "id": "primerosretratos-09",
          "title": "Julieta",
          "materials": "Color Pencil",
          "size": "8.5×11in",
          "year": 2016,
          "images": [
            "/images/art/oldArt/PrimerosRetratos/Julieta_8.5×11in_2016_ColorPencil.webp"
          ]
        },
        {
          "id": "primerosretratos-10",
          "title": "MajorVargas",
          "materials": "Color Pencil",
          "size": "8.5×11in",
          "year": 2014,
          "images": [
            "/images/art/oldArt/PrimerosRetratos/MajorVargas_8.5×11in_2014_ColorPencil.webp"
          ]
        },
        {
          "id": "primerosretratos-11",
          "title": "MariaAngelica",
          "materials": "Color Pencil",
          "size": "8.5×11in",
          "year": 2016,
          "images": [
            "/images/art/oldArt/PrimerosRetratos/MariaAngelica_8.5×11in_2016_ColorPencil.webp"
          ]
        },
        {
          "id": "primerosretratos-12",
          "title": "MarioRuiz",
          "materials": "Color Pencil",
          "size": "8.5×11in",
          "year": 2016,
          "images": [
            "/images/art/oldArt/PrimerosRetratos/MarioRuiz_8.5×11in_2016_ColorPencil.webp"
          ]
        },
        {
          "id": "primerosretratos-13",
          "title": "MickeMoreno",
          "materials": "Color Pencil",
          "size": "8.5×11in",
          "year": 2016,
          "images": [
            "/images/art/oldArt/PrimerosRetratos/MickeMoreno_8.5×11in_2016_ColorPencil.webp"
          ]
        },
        {
          "id": "primerosretratos-14",
          "title": "Primer Autoretrato",
          "materials": "Color Pencil",
          "size": "8.5×11in",
          "year": 2014,
          "images": [
            "/images/art/oldArt/PrimerosRetratos/Primer Autoretrato_8.5×11in_2014_ColorPencil.webp"
          ]
        },
        {
          "id": "primerosretratos-15",
          "title": "SebastianSuarez",
          "materials": "Color Pencil",
          "size": "8.5×11in",
          "year": 2016,
          "images": [
            "/images/art/oldArt/PrimerosRetratos/SebastianSuarez_8.5×11in_2016_ColorPencil.webp"
          ]
        },
        {
          "id": "primerosretratos-16",
          "title": "SofiLondono",
          "materials": "Color Pencil",
          "size": "8.5×11in",
          "year": 2016,
          "images": [
            "/images/art/oldArt/PrimerosRetratos/SofiLondono_8.5×11in_2016_ColorPencil.webp"
          ]
        },
        {
          "id": "primerosretratos-17",
          "title": "ValentinaSuarez",
          "materials": "Color Pencil",
          "size": "8.5×11in",
          "year": 2016,
          "images": [
            "/images/art/oldArt/PrimerosRetratos/ValentinaSuarez_8.5×11in_2016_ColorPencil.webp"
          ]
        },
        {
          "id": "primerosretratos-18",
          "title": "ValeriaPerez",
          "materials": "Color Pencil",
          "size": "8.5×11in",
          "year": 2016,
          "images": [
            "/images/art/oldArt/PrimerosRetratos/ValeriaPerez_8.5×11in_2016_ColorPencil.webp"
          ]
        }
      ]
    },
    {
      "id": "recuerdosdelau",
      "name": "RecuerdosDeLaU",
      "period": "0",
      "description": "Something",
      "descriptionEs": "Algo",
      "paintings": [
        {
          "id": "recuerdosdelau-01",
          "title": "Universidad",
          "materials": "",
          "year": 0,
          "images": [
            "/images/art/oldArt/RecuerdosDeLaU/Universidad.webp"
          ]
        }
      ]
    },
    {
      "id": "retratos",
      "name": "Retratos",
      "period": "2017",
      "description": "Something",
      "descriptionEs": "Algo",
      "paintings": [
        {
          "id": "retratos-01",
          "title": "AngelicaSalazar",
          "materials": "Pencil Watercolor Ink Pen",
          "size": "9.8x13.8in",
          "year": 2017,
          "images": [
            "/images/art/oldArt/Retratos/AngelicaSalazar_9.8x13.8in_2017_PencilWatercolorInkPen.webp"
          ]
        },
        {
          "id": "retratos-02",
          "title": "AntonioEhrlich",
          "materials": "Pencil Watercolor Ink Pen",
          "size": "9.8x13.8in",
          "year": 2017,
          "images": [
            "/images/art/oldArt/Retratos/AntonioEhrlich_9.8x13.8in_2017_PencilWatercolorInkPen.webp"
          ]
        },
        {
          "id": "retratos-03",
          "title": "Ciencia",
          "materials": "Pencil Watercolor Ink Pen",
          "size": "9.8x13.8in",
          "year": 2017,
          "images": [
            "/images/art/oldArt/Retratos/Ciencia_9.8x13.8in_2017_PencilWatercolorInkPen.webp"
          ]
        },
        {
          "id": "retratos-04",
          "title": "GabrielaMoreno",
          "materials": "Pencil Watercolor Ink Pen",
          "size": "9.8x13.8in",
          "year": 2017,
          "images": [
            "/images/art/oldArt/Retratos/GabrielaMoreno_9.8x13.8in_2017_PencilWatercolorInkPen.webp"
          ]
        },
        {
          "id": "retratos-05",
          "title": "Gatito",
          "materials": "Pencil Watercolor Ink Pen",
          "size": "9.8x13.8in",
          "year": 2017,
          "images": [
            "/images/art/oldArt/Retratos/Gatito_9.8x13.8in_2017_PencilWatercolorInkPen.webp"
          ]
        },
        {
          "id": "retratos-06",
          "title": "JuanCamiloVega",
          "materials": "Pencil Watercolor Ink Pen",
          "size": "9.8x13.8in",
          "year": 2017,
          "images": [
            "/images/art/oldArt/Retratos/JuanCamiloVega_9.8x13.8in_2017_PencilWatercolorInkPen.webp"
          ]
        },
        {
          "id": "retratos-07",
          "title": "Laura Negron",
          "materials": "Pencil Watercolor Ink Pen",
          "size": "9.8x13.8in",
          "year": 2017,
          "images": [
            "/images/art/oldArt/Retratos/Laura Negron_9.8x13.8in_2017_PencilWatercolorInkPen.webp"
          ]
        },
        {
          "id": "retratos-08",
          "title": "LoQuePintabaMientrasMurioArturito",
          "materials": "Pencil Watercolor Ink Pen",
          "size": "9.8x13.8in",
          "year": 2017,
          "images": [
            "/images/art/oldArt/Retratos/LoQuePintabaMientrasMurioArturito_9.8x13.8in_2017_PencilWatercolorInkPen.webp"
          ]
        },
        {
          "id": "retratos-09",
          "title": "MajoVargas",
          "materials": "Pencil Watercolor Ink Pen",
          "size": "9.8x13.8in",
          "year": 2017,
          "images": [
            "/images/art/oldArt/Retratos/MajoVargas_9.8x13.8in_2017_PencilWatercolorInkPen.webp"
          ]
        },
        {
          "id": "retratos-10",
          "title": "ManuelaNieto",
          "materials": "Pencil Watercolor Ink Pen",
          "size": "9.8x13.8in",
          "year": 2017,
          "images": [
            "/images/art/oldArt/Retratos/ManuelaNieto_9.8x13.8in_2017_PencilWatercolorInkPen.webp"
          ]
        },
        {
          "id": "retratos-11",
          "title": "MariaJoseVargas",
          "materials": "Pencil Watercolor Ink Pen",
          "size": "9.8x13.8in",
          "year": 2017,
          "images": [
            "/images/art/oldArt/Retratos/MariaJoseVargas_9.8x13.8in_2017_PencilWatercolorInkPen.webp"
          ]
        },
        {
          "id": "retratos-12",
          "title": "Origami",
          "materials": "Pencil Watercolor Ink Pen",
          "size": "9.8x13.8in",
          "year": 2017,
          "images": [
            "/images/art/oldArt/Retratos/Origami_9.8x13.8in_2017_PencilWatercolorInkPen.webp"
          ]
        },
        {
          "id": "retratos-13",
          "title": "PabloCastano",
          "materials": "Pencil Watercolor Ink Pen",
          "size": "9.8x13.8in",
          "year": 2017,
          "images": [
            "/images/art/oldArt/Retratos/PabloCastano_9.8x13.8in_2017_PencilWatercolorInkPen.webp"
          ]
        },
        {
          "id": "retratos-14",
          "title": "Pajarito",
          "materials": "Pencil Watercolor Ink Pen",
          "size": "9.8x13.8in",
          "year": 2017,
          "images": [
            "/images/art/oldArt/Retratos/Pajarito_9.8x13.8in_2017_PencilWatercolorInkPen.webp"
          ]
        },
        {
          "id": "retratos-15",
          "title": "Plastica",
          "materials": "Pencil Watercolor Ink Pen",
          "size": "9.8x13.8in",
          "year": 2017,
          "images": [
            "/images/art/oldArt/Retratos/Plastica_9.8x13.8in_2017_PencilWatercolorInkPen.webp"
          ]
        },
        {
          "id": "retratos-16",
          "title": "Retrato",
          "materials": "Pencil Watercolor Ink Pen",
          "size": "9.8x13.8in",
          "year": 2017,
          "images": [
            "/images/art/oldArt/Retratos/Retrato_9.8x13.8in_2017_PencilWatercolorInkPen.webp"
          ]
        },
        {
          "id": "retratos-17",
          "title": "SebastianOsorio",
          "materials": "Pencil Watercolor Ink Pen",
          "size": "9.8x13.8in",
          "year": 2017,
          "images": [
            "/images/art/oldArt/Retratos/SebastianOsorio_9.8x13.8in_2017_PencilWatercolorInkPen.webp"
          ]
        },
        {
          "id": "retratos-18",
          "title": "Sushi",
          "materials": "Pencil Watercolor Ink Pen",
          "size": "9.8x13.8in",
          "year": 2017,
          "images": [
            "/images/art/oldArt/Retratos/Sushi_9.8x13.8in_2017_PencilWatercolorInkPen.webp"
          ]
        },
        {
          "id": "retratos-19",
          "title": "YannGoudet",
          "materials": "Pencil Watercolor Ink Pen",
          "size": "9.8x13.8in",
          "year": 2017,
          "images": [
            "/images/art/oldArt/Retratos/YannGoudet_9.8x13.8in_2017_PencilWatercolorInkPen.webp"
          ]
        }
      ]
    },
    {
      "id": "retratoscongarabatos",
      "name": "RetratosConGarabatos",
      "period": "2017",
      "description": "Something",
      "descriptionEs": "Algo",
      "paintings": [
        {
          "id": "retratoscongarabatos-01",
          "title": "FabioTrillos",
          "materials": "Pencil Pen",
          "size": "9.8x13.8in",
          "year": 2017,
          "images": [
            "/images/art/oldArt/RetratosConGarabatos/FabioTrillos_9.8x13.8in_2017_PencilPen.webp"
          ]
        },
        {
          "id": "retratoscongarabatos-02",
          "title": "MajoVargas",
          "materials": "Pencil Pen",
          "size": "9.8x13.8in",
          "year": 2017,
          "images": [
            "/images/art/oldArt/RetratosConGarabatos/MajoVargas_9.8x13.8in_2017_PencilPen.webp"
          ]
        },
        {
          "id": "retratoscongarabatos-03",
          "title": "MickeMoreno",
          "materials": "Pencil Pen",
          "size": "9.8x13.8in",
          "year": 2017,
          "images": [
            "/images/art/oldArt/RetratosConGarabatos/MickeMoreno_9.8x13.8in_2017_PencilPen.webp"
          ]
        },
        {
          "id": "retratoscongarabatos-04",
          "title": "SebastianPenaloza",
          "materials": "Pencil Pen",
          "size": "9.8x13.8in",
          "year": 2017,
          "images": [
            "/images/art/oldArt/RetratosConGarabatos/SebastianPenaloza_9.8x13.8in_2017_PencilPen.webp"
          ]
        },
        {
          "id": "retratoscongarabatos-05",
          "title": "ValentinaPerez",
          "materials": "Pencil Pen",
          "size": "9.8x13.8in",
          "year": 2017,
          "images": [
            "/images/art/oldArt/RetratosConGarabatos/ValentinaPerez_9.8x13.8in_2017_PencilPen.webp"
          ]
        },
        {
          "id": "retratoscongarabatos-06",
          "title": "ValeriaPerez",
          "materials": "Pencil Pen",
          "size": "9.8x13.8in",
          "year": 2017,
          "images": [
            "/images/art/oldArt/RetratosConGarabatos/ValeriaPerez_9.8x13.8in_2017_PencilPen.webp"
          ]
        }
      ]
    },
    {
      "id": "rostrosdeacuarela",
      "name": "RostrosDeAcuarela",
      "period": "2016",
      "description": "Something",
      "descriptionEs": "Algo",
      "paintings": [
        {
          "id": "rostrosdeacuarela-01",
          "title": "Rostro1",
          "materials": "Watercolor",
          "size": "16.5x11.7in",
          "year": 2016,
          "images": [
            "/images/art/oldArt/RostrosDeAcuarela/Rostro1_16.5x11.7in_Aug2016_Watercolor.webp"
          ]
        },
        {
          "id": "rostrosdeacuarela-02",
          "title": "Rostro2",
          "materials": "Watercolor",
          "size": "16.5x11.7in",
          "year": 2016,
          "images": [
            "/images/art/oldArt/RostrosDeAcuarela/Rostro2_16.5x11.7in_Aug2016_Watercolor.webp"
          ]
        },
        {
          "id": "rostrosdeacuarela-03",
          "title": "Rostro3",
          "materials": "Watercolor",
          "size": "16.5x11.7in",
          "year": 2016,
          "images": [
            "/images/art/oldArt/RostrosDeAcuarela/Rostro3_16.5x11.7in_Aug2016_Watercolor.webp"
          ]
        },
        {
          "id": "rostrosdeacuarela-04",
          "title": "Rostro4",
          "materials": "Watercolor",
          "size": "16.5x11.7in",
          "year": 2016,
          "images": [
            "/images/art/oldArt/RostrosDeAcuarela/Rostro4_16.5x11.7in_Aug2016_Watercolor.webp"
          ]
        },
        {
          "id": "rostrosdeacuarela-05",
          "title": "Rostro5",
          "materials": "Watercolor",
          "size": "16.5x11.7in",
          "year": 2016,
          "images": [
            "/images/art/oldArt/RostrosDeAcuarela/Rostro5_16.5x11.7in_Aug2016_Watercolor.webp"
          ]
        },
        {
          "id": "rostrosdeacuarela-06",
          "title": "Rostro6",
          "materials": "Watercolor",
          "size": "16.5x11.7in",
          "year": 2016,
          "images": [
            "/images/art/oldArt/RostrosDeAcuarela/Rostro6_16.5x11.7in_Aug2016_Watercolor.webp"
          ]
        },
        {
          "id": "rostrosdeacuarela-07",
          "title": "Rostro7",
          "materials": "Watercolor",
          "size": "16.5x11.7in",
          "year": 2016,
          "images": [
            "/images/art/oldArt/RostrosDeAcuarela/Rostro7_16.5x11.7in_Aug2016_Watercolor.webp"
          ]
        }
      ]
    }
  ],
  collaborations: [
    {
      id: "book-cover-carrying-home",
      type: "book-cover",
      title: {
        en: "Book cover collaboration direction",
        es: "Dirección de colaboración para portada de libro"
      },
      description: {
        en: "A book-cover direction based on the painting \"Holding Departure\" from Carrying Home, prepared as a collaboration-ready concept.",
        es: "Una dirección para portada de libro basada en la pintura \"Holding Departure\" de Carrying Home, preparada como concepto listo para colaborar."
      },
      excerpt: {
        en: "Visual route: migration, memory and new beginnings.",
        es: "Ruta visual: migración, memoria y nuevos comienzos."
      },
      painting: {
        collectionId: "carrying-home",
        paintingId: "carrying-home-05"
      },
      images: []
    },
    {
      id: "album-art-fuego-interior",
      type: "album-art",
      title: {
        en: "Music cover collaboration direction",
        es: "Dirección de colaboración para portada musical"
      },
      description: {
        en: "A song-cover direction based on \"The Inner Tide\" from Fuego Interior, designed to translate rhythm and emotion into a visual identity.",
        es: "Una dirección para portada de canción basada en \"The Inner Tide\" de Fuego Interior, diseñada para traducir ritmo y emoción en identidad visual."
      },
      excerpt: {
        en: "Visual route: inner movement, pulse and layered texture.",
        es: "Ruta visual: movimiento interno, pulso y textura en capas."
      },
      painting: {
        collectionId: "fuego-interior",
        paintingId: "fuego-interior-02"
      },
      images: []
    },
    {
      id: "editorial-perspective",
      type: "editorial",
      title: {
        en: "Magazine and writing collaboration direction",
        es: "Dirección de colaboración para revista y escritos"
      },
      description: {
        en: "An editorial direction based on \"Why not?\" from Perspective, intended for magazine features and reflective writing anchored in the painting.",
        es: "Una dirección editorial basada en \"Why not?\" de Perspective, pensada para publicaciones en revista y escritos reflexivos anclados en la pintura."
      },
      excerpt: {
        en: "Visual route: contrast, question and contemporary reflection.",
        es: "Ruta visual: contraste, pregunta y reflexión contemporánea."
      },
      painting: {
        collectionId: "perspective",
        paintingId: "perspective-01"
      },
      images: []
    }
  ],

  selectedWorks: [
    { image: "/images/art/traditionalArt/Carrying Home/CarryingHome.webp", id: "sh-1", collectionId: "carrying-home", paintingId: "carrying-home-01" },
    { image: "/images/art/traditionalArt/Carrying Home/InTransit.webp", id: "sh-2", collectionId: "carrying-home", paintingId: "carrying-home-02" },
    { image: "/images/art/traditionalArt/Carrying Home/Moving.webp", id: "sh-3", collectionId: "carrying-home", paintingId: "carrying-home-03" },
    { image: "/images/art/traditionalArt/Carrying Home/We.webp", id: "sh-4", collectionId: "carrying-home", paintingId: "carrying-home-04" },
    { image: "/images/art/traditionalArt/Carrying Home/HoldingDeparture.webp", id: "sh-5", collectionId: "carrying-home", paintingId: "carrying-home-05" },
    { image: "/images/art/traditionalArt/Perspective/WhyNot.webp", id: "sh-16", collectionId: "perspective", paintingId: "perspective-01" },
    { image: "/images/art/traditionalArt/The essential is invisible (Red)/TheFirstOneIActuallyLiked.webp", id: "sh-12", collectionId: "the-essential-is-invisible", paintingId: "essential-04" },
    { image: "/images/art/traditionalArt/The essential is invisible (Red)/LittlePrince.webp", id: "sh-14", collectionId: "the-essential-is-invisible", paintingId: "essential-07" },
    { image: "/images/art/traditionalArt/The essential is invisible (Red)/CarlosVeracierta.webp", id: "sh-13", collectionId: "the-essential-is-invisible", paintingId: "essential-10" },
    { image: "/images/art/traditionalArt/Fuego Interior/FuegoInterior.webp", id: "sh-13", collectionId: "fuego-interior", paintingId: "fuego-interior-01" },
    { image: "/images/art/traditionalArt/Fuego Interior/TheInnerTide.webp", id: "sh-14", collectionId: "fuego-interior", paintingId: "fuego-interior-02" },
    { image: "/images/art/traditionalArt/Yellow/DontGo.webp", id: "sh-17", collectionId: "yellow", paintingId: "yellow-02" },
    { image: "/images/art/traditionalArt/Siempre vuelvo a esta version de mi/TragicPolitics.webp", id: "sh-10", collectionId: "siempre-vuelvo", paintingId: "siempre-06" },
    { image: "/images/art/traditionalArt/Siempre vuelvo a esta version de mi/EngineeringEpistemology.webp", id: "sh-15", collectionId: "siempre-vuelvo", paintingId: "siempre-04" },
    { image: "/images/art/traditionalArt/Siempre vuelvo a esta version de mi/TakeMeBackTo2016.webp", id: "sh-11", collectionId: "siempre-vuelvo", paintingId: "siempre-05" },
    { image: "/images/art/traditionalArt/Dear Inner Child/Creative.webp", id: "sh-18", collectionId: "dear-inner-child", paintingId: "dear-inner-child-03" },
    { image: "/images/art/traditionalArt/Dear Inner Child/Loyal.webp", id: "sh-19", collectionId: "dear-inner-child", paintingId: "dear-inner-child-05" },
    { image: "/images/art/traditionalArt/Dear Inner Child/Adventurous.webp", id: "sh-20", collectionId: "dear-inner-child", paintingId: "dear-inner-child-01" },
    { image: "/images/art/traditionalArt/Pandemic Lockdown/Pandemic.webp", id: "sh-8", collectionId: "pandemic-lockdown", paintingId: "pandemic-04" },
    { image: "/images/art/traditionalArt/Pandemic Lockdown/AtravesDeMiVentana.webp", id: "sh-7", collectionId: "pandemic-lockdown", paintingId: "pandemic-02" },
    { image: "/images/art/traditionalArt/StartOver/Viaje a Canada Dibujo.webp", id: "sh-9", collectionId: "magic", paintingId: "magic-06" },
  ]
};

// ─── Material translations ────────────────────────────────────────────────────
const MATERIALS_ES: Record<string, string> = {
  "Color pencil": "Lápiz de color",
  "Color Pencil": "Lápiz de color",
  "Color Pencilwebp": "Lápiz de color",
  "Markers": "Marcadores",
  "Pencil, Watercolor": "Lápiz y acuarela",
  "Pencil, watercolor": "Lápiz y acuarela",
  "Pencil": "Lápiz",
  "Pencil.webp": "Lápiz",
  "Ink": "Tinta",
  "Ink Watercolor": "Tinta y acuarela",
  "Pastels Yellow Paper Watercolor": "Pastel y acuarela sobre papel amarillo",
  "Collage Pastels Yellow Paper": "Collage y pastel sobre papel amarillo",
  "Pastels Yellow Paper": "Pastel sobre papel amarillo",
  "Pastels Watercolor Yellow Paper": "Pastel y acuarela sobre papel amarillo",
  "Pastel Watercolor Yellow Paper": "Pastel y acuarela sobre papel amarillo",
  "Pastels Yellow Paper Watercolor Pen.webp": "Pastel, acuarela y pluma sobre papel amarillo",
  "Yellow Paper Watercolor Pen": "Acuarela y pluma sobre papel amarillo",
  "Pen Watercolor Pastels Yellow Paper": "Pluma, acuarela y pastel sobre papel amarillo",
  "Oil": "Óleo",
  "Oil.": "Óleo",
  "Ink Watercolor Yellow Paper": "Tinta y acuarela sobre papel amarillo",
  "Pastels Oil": "Pastel al óleo",
  "Pastels Oil.webp": "Pastel al óleo",
  "Oil Pastels": "Pastel al óleo",
  "Pastels": "Pastel",
  "Watercolor.webp": "Acuarela",
  "Fabric Color Ink Watercolor": "Color para tela, tinta y acuarela",
  "Watercolor Color": "Acuarela a color",
  "Pen Paper": "Pluma sobre papel",
  "Pen Watercolor": "Pluma y acuarela",
  "Watercolor Pen": "Acuarela y pluma",
  "Watercolor Pen.": "Acuarela y pluma",
  "Pencil Watercolor Ink Pen": "Lápiz, acuarela, tinta y pluma",
  "Pencil Pen": "Lápiz y pluma",
  "Mixed media on paper": "Técnica mixta sobre papel",
  "Oil painting, oil pastels and acrylic on canvas": "Óleo, pasteles al óleo y acrílico sobre lienzo",
  "Watercolor on paper": "Acuarela sobre papel",
  "Oil on canvas": "Óleo sobre lienzo",
  "Digital art": "Arte digital",
  "Mixed media": "Técnica mixta",
  "Watercolor": "Acuarela",
  "Pen, ink and watercolor on paper": "Pluma, tinta y acuarela sobre papel",
  "Pen on paper": "Pluma sobre papel",
  "Watercolor, pencil and collage": "Acuarela, lápiz y collage",
  "Pastels on yellow paper": "Pasteles sobre papel amarillo",
  "Pastels and watercolor on yellow paper": "Pasteles y acuarela sobre papel amarillo",
  "Color pencil on paper": "Lápiz de color sobre papel",
  "Watercolor and oil pastel on paper": "Acuarela y pastel al óleo sobre papel",
  "Charcoal on paper": "Carboncillo sobre papel",
  "Graphite and ink": "Grafito y tinta",
  "Digital": "Digital",
  "Variable": "Variable",
};

const MATERIALS_EN: Record<string, string> = {
  "Color Pencilwebp": "Color pencil",
  "Pencil.webp": "Pencil",
  "Pastels Yellow Paper Watercolor": "Pastels and watercolor on yellow paper",
  "Collage Pastels Yellow Paper": "Collage and pastels on yellow paper",
  "Pastels Yellow Paper": "Pastels on yellow paper",
  "Pastels Watercolor Yellow Paper": "Pastels and watercolor on yellow paper",
  "Pastel Watercolor Yellow Paper": "Pastel and watercolor on yellow paper",
  "Pastels Yellow Paper Watercolor Pen.webp": "Pastels, watercolor and pen on yellow paper",
  "Yellow Paper Watercolor Pen": "Watercolor and pen on yellow paper",
  "Pen Watercolor Pastels Yellow Paper": "Pen, watercolor and pastels on yellow paper",
  "Ink Watercolor Yellow Paper": "Ink and watercolor on yellow paper",
  "Pastels Oil": "Oil pastels",
  "Pastels Oil.webp": "Oil pastels",
  "Watercolor.webp": "Watercolor",
  "Oil.": "Oil",
  "Fabric Color Ink Watercolor": "Fabric color, ink and watercolor",
  "Watercolor Color": "Color watercolor",
  "Pen Paper": "Pen on paper",
  "Pen Watercolor": "Pen and watercolor",
  "Watercolor Pen": "Watercolor and pen",
  "Watercolor Pen.": "Watercolor and pen",
  "Ink Watercolor": "Ink and watercolor",
  "Pencil Watercolor Ink Pen": "Pencil, watercolor, ink and pen",
  "Pencil Pen": "Pencil and pen",
};

// These statements were originally written in Spanish; retain the artist's text in ES.
const THOUGHTS_EN: Record<string, string> = {
  "carrying-home-02": "A tribute to those who live far from where they were born… to those who left one day and had to learn how to be themselves again.",
  "carrying-home-03": "Always in transition, always changing, always moving.",
  "carrying-home-04": "We were not born with wings of our own… those who came before us wove flight into our skin. I carry the pulse of my homeland, of work, of families who faced hard times and still kept going, who walked with honesty and the dignity of moving forward without harming others. As I painted, I thought of them… I also thought of everyone who, by choice or necessity, has started over. Of those who have rebuilt themselves from scratch: sometimes in new lands, sometimes by becoming a different person without even leaving the place they have always known. At the same time, I was thinking of something bigger… of the idea that each of us is a complex and different universe… and yet, deep down, we are all the same. We are human, we are animals, we are finite. We go through life creating stories, carrying sorrows and joys… entire worlds that are almost never seen. There is so much to tell, so much to remember, so much that is lost over time without anyone noticing… I thought about how all those unfamiliar faces walking beside me in the street are entire universes, as complex as my own… it is incredible how little we can grasp of all the reality each of us holds… Millions of strangers full of dreams, trying to find their way, silent griefs no one else knows, small victories that sustain the impossible. So many stories, so many voices that deserve to be seen, heard and remembered. And in the end, however different we may seem, we are all the same… finite animals, human beings searching for a little meaning as we keep moving forward. And it is in that silent crowd, in those footsteps moving onward without looking at each other, that we sense something we all share: the certainty that we do not walk alone, that we are part of something greater, something that stays alive every time someone decides to try once more and keep going.",
  "carrying-home-05": "Learning to feel at home within myself while everything around me changes… Walking forward accompanied by the women I have been… Leaving fragments at every invisible border.",
};

export function localizedMaterials(materials: string, locale: string): string {
  if (locale !== 'es') return MATERIALS_EN[materials] ?? materials;
  return MATERIALS_ES[materials] ?? materials;
}

export function localizedThoughts(painting: Painting, locale: string): string | undefined {
  if (locale === 'es') return painting.thoughtsEs ?? painting.thoughts;
  return THOUGHTS_EN[painting.id] ?? painting.thoughts;
}

export function localizedDescription(collection: Collection, locale: string): string {
  if (locale === 'es') return collection.descriptionEs ?? collection.description;
  return collection.description;
}

export function localizedBio(about: ArtPortfolioData['about'], locale: string): string[] {
  if (locale === 'es') return about.bioEs ?? about.bio;
  return about.bio;
}

// Collections order — modify this array to change display order
export const COLLECTIONS_ORDER = [
  'carrying-home',
  'fuego-interior',
  'the-essential-is-invisible',
  'dear-inner-child',
  'pandemic-lockdown',
  'magic',
  'siempre-vuelvo',
  'in-your-eyes',
  'perspective',
  'pandemic-lockdown',
  'mis-raices',
  'blanco-y-negro',
  'colorful',
  'otros',
  'red-doodles',
  'yellow',
  'dibujitos-para-will',
];

export const earlyFirstPaintings_COLLECTIONS_ORDER = [
  'Retratos',
  'RetratosConGarabatos',
  'Mascotas',
  'Partituras',
  'Fortaleza',
  'AcuarelaPapelAmarillo',
  'Color',
  'Cuerpos',
  'Otros',
  'RostrosDeAcuarela',
  'RecuerdosDeLaU',
  'OleosAdolescente',
  'PrimerosRetratos',
  'PrimerosDibujos'
];

// Old Paintings


export default data;
