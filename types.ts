
export interface Chakra {
  name: 'Root' | 'Sacral' | 'Solar Plexus' | 'Heart' | 'Throat' | 'Third Eye' | 'Crown' | 'None';
  color: 'red' | 'orange' | 'yellow' | 'green' | 'blue' | 'indigo' | 'violet' | 'gray';
}

export interface DecodedEntry {
  title: string;
  emotionalTheme: string;
  possibleBeliefs: string[];
  archetype: string;
  chakra: Chakra;
  fullText: string;
  reflectionPrompt: string;
}

export interface JournalEntry {
  id: string;
  timestamp: string;
  bodyPart: string;
  emotion: string;
  reflectionText: string;
}

export type AppStep = 'landing' | 'selection' | 'decoding' | 'practice' | 'completion';
