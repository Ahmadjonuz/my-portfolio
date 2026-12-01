import { en } from './en';
import { uz } from './uz';
import { ru } from './ru';

export type { Messages } from './en';
export const messages = { en, uz, ru };
export type Lang = keyof typeof messages;
export const LANGS: Lang[] = ['en', 'uz', 'ru'];
