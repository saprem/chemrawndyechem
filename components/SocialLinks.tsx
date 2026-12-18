'use client';

import { Facebook, Instagram, Linkedin, Twitter, Youtube } from 'lucide-react';
import { siteConfig } from '@/lib/siteConfig';

/**
 * Renders the social-media icon row from siteConfig.social.
 * Any platform whose URL is an empty string is automatically hidden,
 * so editors control which icons appear purely from lib/siteConfig.ts.
 */

const ICONS = {
  facebook: Facebook,
  instagram: Instagram,
  linkedin: Linkedin,
  twitter: Twitter,
  youtube: Youtube,
} as const;

type Platform = keyof typeof ICONS;

export default function SocialLinks({ variant = 'dark' }: { variant?: 'dark' | 'light' }) {
  const entries = (Object.keys(ICONS) as Platform[])
    .map((key) => ({ key, url: siteConfig.social[key] }))
    .filter((e) => e.url && e.url.trim() !== '');

  if (entries.length === 0) return null;

  const base =
    variant === 'light'
      ? 'bg-white/15 hover:bg-white/30 text-white'
      : 'bg-gray-800 text-gray-300 hover:bg-gradient-to-r hover:from-primary-600 hover:to-accent-500 hover:text-white';

  return (
    <div className="flex gap-3">
      {entries.map(({ key, url }) => {
        const Icon = ICONS[key];
        return (
          <a
            key={key}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={key.charAt(0).toUpperCase() + key.slice(1)}
            className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-300 transform hover:-translate-y-1 ${base}`}
          >
            <Icon className="w-5 h-5" />
          </a>
        );
      })}
    </div>
  );
}
