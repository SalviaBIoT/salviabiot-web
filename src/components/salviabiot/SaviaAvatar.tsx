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

export const SaviaAvatar: React.FC<CharacterAvatarProps> = ({
  baseSrc = '/assets/salviabiot/Savia_Personaje_Base_Alfa.png',
  eyesSrc = '/assets/salviabiot/Savia_Ojos_Feliz_Overlay.png',
  ...rest
}) => (
  <SalviaBiOTCharacterCanvas
    character="savia"
    baseSrc={baseSrc}
    eyesSrc={eyesSrc}
    alt="Savia · Sabiduría de la Tierra SalviaBIoT"
    {...rest}
  />
);
