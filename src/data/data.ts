/**
 * ====================================================================
 *  OUR STORY — EDITABLE CONTENT
 * ====================================================================
 *  This is the single source of truth for the entire website.
 *  Change only the values below and the whole site updates.
 *  No other file needs to be touched to personalize the story.
 * ====================================================================
 */

export interface TimelineEvent {
  date: string;
  title: string;
  description: string;
  icon: 'sparkles' | 'heart' | 'mapPin' | 'music' | 'cake' | 'gift' | 'star' | 'moon';
}

export interface GalleryImage {
  src: string;
  caption: string;
  span?: 'tall' | 'wide' | 'square';
}

export interface Memory {
  caption: string;
  photo: string;
}

export interface Reason {
  title: string;
  detail: string;
}

export const couple = {
  /** Full names shown on the lock screen and hero */
  nameOne: 'Adrian',
  nameTwo: 'Lila',
  /** Pet names used as quieter accents */
  nicknameOne: 'my love',
  nicknameTwo: 'darling',
  /** Four-digit passcode to unlock the experience */
  passcode: '0418',
  /** The day it all began — YYYY-MM-DD */
  startDate: '2021-04-18',
};

export const song = {
  title: 'La Vie en Rose',
  artist: 'Louis Armstrong',
  /** Path or URL to an .mp3 / .ogg file. Leave empty to disable audio. */
  file: '',
};

export const hero = {
  eyebrow: 'A love letter written in light',
  title: 'Of Light & Love',
  subtitle: 'The story of {one} & {two}, told the way it deserves to be.',
  /** Background image — a real, license-free Pexels URL */
  background:
    'https://images.pexels.com/photos/1024963/pexels-photo-1024963.jpeg?auto=compress&cs=tinysrgb&w=1920',
};

export const loveLetter = {
  greeting: 'My dearest {two},',
  body: [
    'There are stories the world tells in words, and then there are the ones the heart tells in light. Ours is the second kind.',
    'From the first breath of that April evening — your laugh spilling into the dusk, the sky learning the colour of your eyes — I knew I had begun keeping time differently. Not in hours, but in the moments you were near.',
    'You are the quiet in my mornings and the music in my nights. The reason the ordinary began to glow.',
    'If these pages are anything, let them be a small mirror for the enormous thing I feel — and a promise that I am only getting started loving you.',
  ],
  signature: 'Always yours,\n{one}',
};

export const timeline: TimelineEvent[] = [
  {
    date: 'April 18, 2021',
    title: 'The Evening We Began',
    description:
      'A rooftop, a borrowed guitar, and your laugh at a joke I no longer remember. I remember everything else.',
    icon: 'sparkles',
  },
  {
    date: 'June 02, 2021',
    title: 'The First Long Drive',
    description:
      'Nowhere to go and all night to get there. You fell asleep against the window and I drove an extra hour just to keep it that way.',
    icon: 'mapPin',
  },
  {
    date: 'September 14, 2021',
    title: 'The Song That Became Ours',
    description:
      'You hummed it under market lights and it never left. Now it plays in every room we share.',
    icon: 'music',
  },
  {
    date: 'December 24, 2021',
    title: 'A Winter Under One Coat',
    description:
      'Snow on the bridge, your cold hands in mine, and a kiss that tasted like cinnamon and forever.',
    icon: 'moon',
  },
  {
    date: 'March 08, 2022',
    title: 'The Little Place With the Yellow Door',
    description:
      'Our first home. Boxes everywhere, no furniture, and a picnic on the living-room floor. The happiest we had ever been.',
    icon: 'gift',
  },
  {
    date: 'April 18, 2023',
    title: 'Two Years of Us',
    description:
      'A table by the sea, the same song, and a promise made twice — because once was not enough for a thing this good.',
    icon: 'heart',
  },
  {
    date: 'Today',
    title: 'Still Writing',
    description:
      'Every day a new page. Every page a reason. The book is far from finished, and I hope it never is.',
    icon: 'star',
  },
];

export const gallery: GalleryImage[] = [
  {
    src: 'https://images.pexels.com/photos/1024963/pexels-photo-1024963.jpeg?auto=compress&cs=tinysrgb&w=1200',
    caption: 'The evening we began — April, by the sea.',
    span: 'wide',
  },
  {
    src: 'https://images.pexels.com/photos/4627327/pexels-photo-4627327.jpeg?auto=compress&cs=tinysrgb&w=900',
    caption: 'Golden hour, your hand in mine.',
    span: 'tall',
  },
  {
    src: 'https://images.pexels.com/photos/16235185/pexels-photo-16235185.jpeg?auto=compress&cs=tinysrgb&w=900',
    caption: 'A kiss against the setting sun.',
    span: 'square',
  },
  {
    src: 'https://images.pexels.com/photos/18821024/pexels-photo-18821024.jpeg?auto=compress&cs=tinysrgb&w=900',
    caption: 'The long walk home, neither of us in a hurry.',
    span: 'tall',
  },
  {
    src: 'https://images.pexels.com/photos/29564805/pexels-photo-29564805.jpeg?auto=compress&cs=tinysrgb&w=1200',
    caption: 'Low tide, our shadows, and the whole sky.',
    span: 'wide',
  },
  {
    src: 'https://images.pexels.com/photos/5193629/pexels-photo-5193629.jpeg?auto=compress&cs=tinysrgb&w=900',
    caption: 'The afternoon we did nothing at all — perfectly.',
    span: 'square',
  },
  {
    src: 'https://images.pexels.com/photos/27167667/pexels-photo-27167667.jpeg?auto=compress&cs=tinysrgb&w=900',
    caption: 'Your hand, reaching back for mine.',
    span: 'tall',
  },
  {
    src: 'https://images.pexels.com/photos/16251532/pexels-photo-16251532.jpeg?auto=compress&cs=tinysrgb&w=900',
    caption: 'City lights, and you — my favourite glow.',
    span: 'square',
  },
];

export const memories: Memory[] = [
  {
    caption: 'The rooftop where it started.',
    photo:
      'https://images.pexels.com/photos/1024973/pexels-photo-1024973.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
  {
    caption: 'Dancing where no one could see us.',
    photo:
      'https://images.pexels.com/photos/7532175/pexels-photo-7532175.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
  {
    caption: 'The night we lost track of the hours.',
    photo:
      'https://images.pexels.com/photos/9149406/pexels-photo-9149406.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
  {
    caption: 'Morning light, and you, still asleep.',
    photo:
      'https://images.pexels.com/photos/16235187/pexels-photo-16235187.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
  {
    caption: 'The field where we said the brave thing.',
    photo:
      'https://images.pexels.com/photos/38348191/pexels-photo-38348191.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
  {
    caption: 'Every road leads back to you.',
    photo:
      'https://images.pexels.com/photos/22707222/pexels-photo-22707222.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
];

export const reasons: Reason[] = [
  {
    title: 'Your laugh',
    detail: 'It changes rooms. It changes me. I would chase it across cities.',
  },
  {
    title: 'Your patience',
    detail: 'With the world, with me, with the slow shape of becoming. You wait beautifully.',
  },
  {
    title: 'Your hands',
    detail: 'Small, certain, and always reaching back for mine without looking.',
  },
  {
    title: 'The way you listen',
    detail: 'Like my words are worth keeping. Nobody has ever made me feel so heard.',
  },
  {
    title: 'Your quiet courage',
    detail: 'The kind that does not announce itself. It simply moves mountains before breakfast.',
  },
  {
    title: 'Your ordinary days',
    detail: 'Tea, a book, the window light. You make the plain hours feel like a privilege.',
  },
  {
    title: 'The way you love',
    detail: 'Wholly, and without keeping score. It is the freest thing I have ever been given.',
  },
  {
    title: 'All of it',
    detail: 'The edges and the centre. The easy and the hard. I would not trade a single page.',
  },
];

export const ending = {
  preface: 'And so, darling —',
  title: 'This is only the beginning.',
  body: 'The book of us is open. The next page is ours to write. Whatever it holds, I want to write it with you, in light, for as long as the story will run.',
  signature: 'Yours, in every chapter —\n{one}',
};

/** Shared, swap-in placeholder name when personal data is not yet set. */
export const meta = {
  siteTitle: 'Of Light & Love',
  tagline: 'An interactive love story',
};
