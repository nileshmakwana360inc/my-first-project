export type Chapter = {
  id: string
  /** Small welcome / intro line above the title. */
  welcome: string
  title: string
  description: string
  /** Full-bleed still used as the media backdrop (and as the film poster). */
  backgroundImage: string
  backgroundAlt: string
  /** The film's playhead follows the scroll position. */
  video?: {
    src: string
    poster: string
  }
}

/** Only the welcome banner is pinned and film-scrubbed. */
export const chapters: Chapter[] = [
  {
    id: 'arrival',
    welcome: 'Welcome to Aurelia Estates',
    title: 'A home is a story you step into.',
    description:
      'Scroll to move through the film. The playhead follows your wheel — forwards and backwards — and the words fade as the scene unfolds.',
    backgroundImage: '/media/home-tour-poster.jpg',
    backgroundAlt: 'Exterior of a contemporary home at dusk',
    video: {
      src: '/media/home-tour-scrub.mp4',
      poster: '/media/home-tour-poster.jpg',
    },
  },
]
