import { Maybe, Tuple } from '../types';

export const defaultDimensions: Tuple<number> = [450, 220];

export interface SideProject {
  title: string;
  slug: string;
  website: string;
  banner: string;
  description: string;
  shortDescription?: string;
  repository: Maybe<string>;
  dimensions?: Tuple<number>;
}

export const sideprojects: SideProject[] = [
  {
    title: 'MidJourney Personal Assistant Bot',
    slug: 'https://github.com/Hasnainzxc/Mid-Journey-Personal-Assistant-bot',
    banner:
      'https://opengraph.githubassets.com/0/Hasnainzxc/Mid-Journey-Personal-Assistant-bot',
    website: 'https://github.com/Hasnainzxc/Mid-Journey-Personal-Assistant-bot',
    description: `MidJourney Personal Assistant Bot is an AI-powered automation tool designed to streamline interactions with MidJourney's AI art generation platform. This bot acts as a personal assistant for creative professionals and AI art enthusiasts, automating repetitive tasks, managing prompt queues, and optimizing the image generation workflow. Built with modern automation frameworks, it enhances productivity in AI-assisted creative workflows.`,
    shortDescription:
      'AI-powered automation tool for streamlining MidJourney AI art generation platform interactions.',
    repository:
      'https://github.com/Hasnainzxc/Mid-Journey-Personal-Assistant-bot',
  },

  {
    title: 'Spotify Playlist Automation',
    slug: 'https://github.com/Hasnainzxc/Spotify-Playlist-Automation',
    banner:
      'https://opengraph.githubassets.com/0/Hasnainzxc/Spotify-Playlist-Automation',
    website: 'https://github.com/Hasnainzxc/Spotify-Playlist-Automation',
    description: `Spotify Playlist Automation is an intelligent tool that automates playlist creation and management on Spotify. Leveraging the Spotify Web API, this project can analyze user listening habits, discover new music based on preferences, and automatically generate curated playlists. It's designed for music enthusiasts who want a more personalized and automated Spotify experience without the manual effort of playlist curation.`,
    shortDescription:
      'Intelligent automation tool for Spotify playlist creation and management using Spotify Web API.',
    repository: 'https://github.com/Hasnainzxc/Spotify-Playlist-Automation',
  },

  {
    title: 'AltServer Automation',
    slug: 'https://github.com/Hasnainzxc/AltServer-Automation',
    banner:
      'https://opengraph.githubassets.com/0/Hasnainzxc/AltServer-Automation',
    website: 'https://github.com/Hasnainzxc/AltServer-Automation',
    description: `AltServer Automation is a streamlined solution designed to automate the AltServer sideloading process for iOS devices. This project simplifies the often complex and manual task of sideloading IPA files onto iOS devices, making it more accessible for developers and power users. Built with automation and reliability in mind, it reduces the friction associated with iOS app distribution outside the App Store ecosystem.`,
    shortDescription:
      'Automated solution for AltServer sideloading process for iOS devices.',
    repository: 'https://github.com/Hasnainzxc/AltServer-Automation',
  },
];
