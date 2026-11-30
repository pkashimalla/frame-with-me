import React from 'react';
import { Ionicons } from '@expo/vector-icons';
import { tokens } from '@frame-with-me/ui';
import type { ShellIconId } from './tabConfig';

type Props = {
  id: ShellIconId;
  size?: number;
  color?: string;
};

export function ShellIcon({ id, size = 20, color = tokens.color.mute }: Props) {
  const name = iconName(id);
  return <Ionicons name={name} size={size} color={color} />;
}

function iconName(id: ShellIconId): keyof typeof Ionicons.glyphMap {
  switch (id) {
    case 'home':
      return 'home-outline';
    case 'jobs':
      return 'briefcase-outline';
    case 'find':
      return 'search-outline';
    case 'favorites':
      return 'star-outline';
    case 'calendar':
      return 'calendar-outline';
    case 'offers':
      return 'mail-outline';
    case 'more':
      return 'ellipsis-horizontal';
    case 'language':
      return 'language-outline';
    case 'portfolio':
      return 'images-outline';
    case 'profile':
      return 'person-outline';
    default:
      return 'ellipse-outline';
  }
}
