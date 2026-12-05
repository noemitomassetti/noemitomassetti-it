import type { Language } from "./i18n/types";

/** Original NoeTom blog cover artwork. Six approved digital-workspace images
 * plus eleven topic-specific reframed compositions. All stored locally;
 * no stock imagery, third-party CDN or external hotlinking.
 * The same visual accompanies all four language versions of each article.
 */
const PHOTOS: Record<number, {photo: string; alt: Record<Language,string>}> = {
  17: { photo: "/blog/covers/articolo-17.webp", alt: { it: "Calendario da tavolo e sveglia che richiamano scadenze, promemoria e follow-up", en: "Desk calendar and alarm clock representing deadlines, reminders and professional follow-ups", fr: "Calendrier de bureau et réveil évoquant les échéances, rappels et relances professionnelles", es: "Calendario de mesa y despertador que representan plazos, recordatorios y seguimientos profesionales" } },
  11: { photo: "/blog/covers/articolo-11.webp", alt: { it: "Computer e smartphone che mostrano un sito web adattato a desktop e dispositivi mobili", en: "Laptop and smartphone displaying the same website adapted to desktop and mobile layouts", fr: "Ordinateur et smartphone présentant le même site web adapté aux deux formats", es: "Ordenador y teléfono que muestran un sitio web adaptado a escritorio y móvil" } },
  1: { photo: "/blog/covers/articolo-01.webp", alt: { it: "Tablet con calendario settimanale e appuntamenti suddivisi per fasce orarie su una scrivania", en: "Tablet showing a weekly calendar with colour-coded appointment blocks on a desk", fr: "Tablette affichant un agenda hebdomadaire avec des rendez-vous classés par couleur sur un bureau", es: "Tableta con calendario semanal y citas organizadas por colores sobre un escritorio" } },
  2: { photo: "/blog/covers/articolo-02.webp", alt: { it: "Cubi di legno con simboli di attività, responsabilità, pianificazione e risultati", en: "Wooden cubes with symbols for tasks, responsibilities, planning and completed goals", fr: "Cubes en bois illustrant les tâches, les responsabilités, la planification et les résultats", es: "Cubos de madera con símbolos de tareas, responsabilidades, planificación y resultados" } },
  3: { photo: "/blog/covers/articolo-03.webp", alt: { it: "Computer, tablet e smartphone con strumenti digitali per attività, calendario e riunioni", en: "Laptop, tablet and phone showing digital task boards, calendars and meeting tools", fr: "Ordinateur, tablette et smartphone affichant des outils de tâches, d’agenda et de réunion", es: "Ordenador, tableta y móvil con herramientas digitales de tareas, agenda y reuniones" } },
  4: { photo: "/blog/covers/articolo-04.webp", alt: { it: "Monitor con casella email organizzata e indicatori di priorità dei messaggi", en: "Desktop monitor showing an organised email inbox with message-priority indicators", fr: "Écran affichant une boîte de réception organisée et des indicateurs de priorité des messages", es: "Pantalla con bandeja de correo organizada e indicadores de prioridad de los mensajes" } },
  5: { photo: "/blog/covers/articolo-05.webp", alt: { it: "Due monitor con bozze di comunicazioni affiancate nelle versioni italiana e inglese", en: "Two monitors displaying parallel drafts of communications for Italian and English audiences", fr: "Deux écrans présentant côte à côte des projets de messages en italien et en anglais", es: "Dos monitores con borradores paralelos de mensajes en italiano y en inglés" } },
  6: { photo: "/blog/covers/articolo-06.webp", alt: { it: "Computer con piattaforma per corso online e video didattico, cuffie e materiali digitali", en: "Laptop showing an online course platform and lesson video, with headphones and digital materials", fr: "Ordinateur présentant une plateforme de cours en ligne et une vidéo, avec casque et supports numériques", es: "Ordenador con plataforma de curso en línea y vídeo didáctico, auriculares y materiales digitales" } },
  7: { photo: "/blog/covers/articolo-07.webp", alt: { it: "Calendario di lavoro, valigia e cappello pronti per il periodo di ferie", en: "Work calendar beside a suitcase and hat prepared for an upcoming holiday", fr: "Agenda professionnel près d’une valise et d’un chapeau préparés pour les congés", es: "Calendario de trabajo junto a una maleta y un sombrero preparados para las vacaciones" } },
  8: { photo: "/blog/covers/articolo-08.webp", alt: { it: "Cuffie professionali con microfono per gestire le richieste di assistenza clienti", en: "Professional headset with microphone for managing customer support enquiries", fr: "Casque professionnel avec microphone destiné au traitement des demandes de service client", es: "Auriculares profesionales con micrófono para atender solicitudes de clientes" } },
  9: { photo: "/blog/covers/articolo-09.webp", alt: { it: "Calendario con due puntine e una freccia che indica lo spostamento di un appuntamento", en: "Calendar with two pins and an arrow illustrating an appointment being rescheduled", fr: "Calendrier avec deux repères et une flèche illustrant le déplacement d’un rendez-vous", es: "Calendario con dos marcadores y una flecha que representa el cambio de una cita" } },
  10: { photo: "/blog/covers/articolo-10.webp", alt: { it: "Monitor con calendario settimanale organizzato in blocchi di lavoro e appuntamenti", en: "Monitor displaying a weekly timetable divided into work sessions and appointments", fr: "Écran affichant un planning hebdomadaire réparti entre travail concentré et rendez-vous", es: "Pantalla con planificación semanal dividida en bloques de trabajo y citas" } },
  12: { photo: "/blog/covers/articolo-12.webp", alt: { it: "Computer con pannello di ricerca online e schermata di valutazione delle fonti", en: "Computer showing an online research dashboard and source-evaluation tools", fr: "Ordinateur affichant un tableau de recherche en ligne et des outils de vérification des sources", es: "Ordenador con panel de investigación en línea y herramientas de verificación de fuentes" } },
  13: { photo: "/blog/covers/articolo-13.webp", alt: { it: "Blocchi di legno in sequenza che rappresentano le fasi di una procedura e la verifica finale", en: "Wooden blocks arranged as a process sequence ending in a verification check", fr: "Blocs en bois disposés en séquence pour représenter une procédure et sa vérification finale", es: "Bloques de madera en secuencia que representan un procedimiento y su comprobación final" } },
  14: { photo: "/blog/covers/articolo-14.webp", alt: { it: "Lucchetto davanti a un computer come simbolo di accessi controllati e documenti protetti", en: "Padlock in front of a laptop representing controlled access and protected digital documents", fr: "Cadenas devant un ordinateur symbolisant les accès contrôlés et la protection des documents", es: "Candado delante de un ordenador que representa accesos controlados y documentos protegidos" } },
  15: { photo: "/blog/covers/articolo-15.webp", alt: { it: "Due simboli di messaggi affiancati per rappresentare lo scambio di comunicazioni con i clienti", en: "Two message symbols illustrating an exchange of written communications with customers", fr: "Deux symboles de messages illustrant les échanges écrits avec la clientèle", es: "Dos símbolos de mensajes que representan el intercambio de comunicaciones con los clientes" } },
  16: { photo: "/blog/covers/articolo-16.webp", alt: { it: "Calcolatrice accanto a un foglio di calcolo per controllare dati di ordini, listini e preventivi", en: "Calculator beside a spreadsheet for checking orders, price lists and quotation figures", fr: "Calculatrice près d’un tableau chiffré pour contrôler commandes, tarifs et devis", es: "Calculadora junto a una hoja de cálculo para revisar pedidos, tarifas y presupuestos" } },
};

export const BLOG_IMAGE_IDS = Object.keys(PHOTOS).map(Number);

export function getBlogVisual(articleId: number, language: Language) {
  const visual = PHOTOS[articleId];
  if (!visual) throw new Error(`Missing editorial photo for article ${articleId}`);
  const rawUrl = visual.photo;
  return {
    src: rawUrl,
    alt: visual.alt[language],
    source: rawUrl,
    credit: "NoeTom",
    license: "Original NoeTom visual",
  };
}
