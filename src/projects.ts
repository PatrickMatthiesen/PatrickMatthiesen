export const github = 'https://github.com/PatrickMatthiesen'

export const featured = [
  {
    id: 'cellbridge',
    name: 'CellBridge',
    logo: '/gallery/cellbridge-logo.png',
    href: `${github}/cellbridge`,
    description: 'Open files from your ASP.NET Core app in Word, Excel or PowerPoint. Changes save back to your server.',
  },
  {
    id: 'kabale',
    name: 'Kabale',
    logo: '/gallery/kabale.svg',
    href: 'https://patrickmatthiesen.github.io/kabale/',
    description: 'Play Klondike, Spider, FreeCell or Pyramid solitaire. Your browser saves each move so you can finish the deal later.',
  },
  {
    id: 'cantaro',
    name: 'Cantaro',
    logo: '/gallery/cantaro-192.png',
    href: `${github}/Cantaro`,
    description: 'Keep your watch history and playlists on your own server.',
  },
] as const

export const moreProjects = [
  {
    name: 'Detour',
    description: 'I built Detour to plan a trip to Japan. Save places from ChatGPT and plan each day around trains and hotel bookings.',
  },
  {
    name: 'Gantry',
    description: 'Configure Linux and Windows machines over SSH with C#.',
  },
  {
    name: 'Blacklist-Butler',
    description: 'Import player names from Discord messages and manage the shared blacklist with /add and /remove.',
  },
  {
    name: 'oh-my-dot',
    description: 'Keep your shell and editor settings in Git and link them into place on a new computer.',
  },
  {
    name: 'Aspire.Hosting.Garage',
    description: 'Run Garage alongside your app in Aspire and define S3 buckets in C#.',
  },
]

export const cantaroImages = [
  {
    src: '/gallery/cantaro-real-3.png',
    title: 'Cowboy Bebop · 4 of 26 episodes watched',
    alt: 'Cantaro shows your progress in Cowboy Bebop, a list of episodes and a link to Crunchyroll.',
  },
  {
    src: '/gallery/cantaro-real-2.png',
    title: 'Playlist sync · Spotify and YouTube Music',
    alt: 'The Daft Punk playlist shows the last sync with each service and which tracks matched on both.',
  },
  {
    src: '/gallery/cantaro-real-1.png',
    title: 'Watch progress by series',
    alt: 'The Cantaro library shows ten series with cover art and the number of episodes watched for each one.',
  },
] as const
