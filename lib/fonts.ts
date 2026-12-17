import { Bricolage_Grotesque, JetBrains_Mono } from 'next/font/google';

/** One variable family for text and headlines; headlines use its heaviest weight. */
export const sans = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-bricolage', display: 'swap' });

export const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains', display: 'swap' });
