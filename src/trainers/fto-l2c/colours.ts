/** Sticker colours of the eight FTO faces. */
export const FTO_COLOUR = {
  Orange: '#f28c1b',
  Grey: '#9a9a9a',
  Green: '#2e9e44',
  White: '#ffffff',
  Purple: '#8040b0',
  Blue: '#2867c7',
  Yellow: '#f2d21b',
  Red: '#d0362f',
} as const;

export type FtoColour = keyof typeof FTO_COLOUR;
