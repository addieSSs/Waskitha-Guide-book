import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { HomeIcon, BookOpen } from 'lucide-react';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: 'Waskitha',
    },
    links: [
      {
        text: 'Home',
        url: '/',
        icon: <HomeIcon size={16} />,
      },
      {
        text: 'Documentation',
        url: '/Waskitha',
        icon: <BookOpen size={16} />,
      },
    ],
  };
}
