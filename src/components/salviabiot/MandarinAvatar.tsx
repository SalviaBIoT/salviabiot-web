import React from 'react';
import {
  SalviaBiOTCharacterCanvas,
  type CharacterState,
  type CharacterTheme,
} from './SalviaBiOTCharacterCanvas';

export interface CharacterAvatarProps {
  state?: CharacterState;
  halo?: boolean;
  theme?: CharacterTheme;
  size?: number;
  paused?: boolean;
  baseSrc?: string;
  eyesSrc?: string;
  className?: string;
}

export const MandarinAvatar: React.FC<CharacterAvatarProps> = ({
  baseSrc = '/assets/salviabiot/Mandarin_Personaje_Base_Alfa.png',
  eyesSrc = '/assets/salviabiot/Mandarin_Ojos_Feliz_Overlay.png',
  ...rest
}) => (
  <SalviaBiOTCharacterCanvas
    character="mandarin"
    baseSrc={baseSrc}
    eyesSrc={eyesSrc}
    alt="Mandarín · Copiloto de Campo SalviaBIoT"
    {...rest}
  />
);
