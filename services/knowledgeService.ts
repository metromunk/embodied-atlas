import { DecodedEntry } from '../types';

const knowledgeData: Record<string, DecodedEntry> = {
  // Existing Entries (Updated & Enriched)
  'heart': {
    title: "Heart Centre",
    emotionalTheme: "Conflict in giving & receiving love; fear of loss; territory and competitiveness.",
    possibleBeliefs: ["Love will leave again", "I must hold it all together", "It's safer to give than receive", "I must fight for my space"],
    archetype: "The Sovereign",
    chakra: { name: 'Heart', color: 'green' },
    fullText: "The heart governs the giving and receiving of love and nurturing. Issues here point to a deep conflict in this flow. The left side relates to receiving love, while the right side relates to giving. Pain or tightness can also be linked to feeling your territory or status is threatened, sparking competitiveness.",
    reflectionPrompt: "What part of you still guards against tenderness? Where in your life do you feel a need to compete for love or space?"
  },
  'chest': {
    title: "Chest – The Heart Guard",
    emotionalTheme: "Feeling pushed away or pushing others away; grief and withheld love; negative association with love.",
    possibleBeliefs: ["I am not allowed to feel my grief", "Love is unsafe", "I must protect my heart"],
    archetype: "The Guardian",
    chakra: { name: 'Heart', color: 'green' },
    fullText: "The chest acts as a protective shield for the heart. Pressure here often signifies feeling pushed away by a maternal figure or, in turn, pushing others away to avoid pain. This creates a negative association with love, where closeness feels threatening, and grief is held captive within the ribcage.",
    reflectionPrompt: "What pressure are you holding in your chest? Is it yours, or does it belong to someone you care for?"
  },
  'throat': {
    title: "Throat – Expression",
    emotionalTheme: "Suppressed truth, fear of being misunderstood or unheard, words unspoken",
    possibleBeliefs: ["What I have to say is not important", "Speaking my truth is dangerous", "I must keep the peace"],
    archetype: "The Silent Witness",
    chakra: { name: 'Throat', color: 'blue' },
    fullText: "The throat is the channel of your truth. Blockages here relate to a fear of not being heard or being punished for speaking. You may feel an urgency to express yourself but fear being interrupted or dismissed. This suppression can lead to a build-up of unexpressed emotions that feel stuck.",
    reflectionPrompt: "What words are caught in your throat? What would you say if you knew you would be heard completely?"
  },
  'neck': {
    title: "Neck – Flexibility & Vulnerability",
    emotionalTheme: "Rigidity, not able to make decisions, resisting your environment, feeling vulnerable",
    possibleBeliefs: ["I must control the outcome", "It is not safe to be flexible", "I am unsupported in this", "I am not allowed to be with them"],
    archetype: "The Watchtower",
    chakra: { name: 'Throat', color: 'blue' },
    fullText: "The neck bridges the mind and body. Tension here signifies rigidity and resistance to your environment or new ideas. It's about feeling vulnerable, out of your depth, and an inability to make decisions. It can also point to a feeling of being disallowed from connecting with someone.",
    reflectionPrompt: "Where in your life are you refusing to see another point of view? What are you bracing against?"
  },
  'shoulders': {
    title: "Shoulders – Carrying Burdens",
    emotionalTheme: "Carrying responsibility (Financial/Family), guilt about having fun or resting",
    possibleBeliefs: ["I am responsible for everyone", "I must carry this alone", "My worth comes from what I carry", "I am not allowed to rest"],
    archetype: "The Atlas",
    chakra: { name: 'Heart', color: 'green' },
    fullText: "The shoulders physically and emotionally carry our burdens. Pain here often relates to taking on too much responsibility for family or finances. It can also point to a deep-seated guilt about resting, having fun, or putting your own needs first.",
    reflectionPrompt: "What burden are you carrying that is not yours? What would happen if you set it down?"
  },
  'back': {
    title: "Back – The Pillar of Support",
    emotionalTheme: "Feeling unsupported, structure, responsibility, stability",
    possibleBeliefs: ["I have to do it all myself", "My foundation is unstable", "I am not supported"],
    archetype: "The Pillar",
    chakra: { name: 'Root', color: 'red' },
    fullText: "The back represents your fundamental support system. Pain here indicates a feeling of being unsupported, overwhelmed by responsibility, or a lack of stability in your life. It questions the very structure upon which your life is built.",
    reflectionPrompt: "In what area of your life do you feel the least supported? What does true support feel like in your body?"
  },
  'hips': {
    title: "Hips – Moving Forward",
    emotionalTheme: "Balance in moving forward, relationship problems, sexuality, confidence",
    possibleBeliefs: ["It's not safe to move forward", "I am stuck in my relationships", "My sexuality is a source of conflict"],
    archetype: "The Pioneer",
    chakra: { name: 'Sacral', color: 'orange' },
    fullText: "The hips are the engine for moving forward in life. Issues here relate to balance, flexibility in your path, relationship problems, and confidence in your sexuality. It can signify a fear of taking the next big step or feeling stuck in personal dynamics.",
    reflectionPrompt: "What decision about your future are you afraid to make? What is preventing you from taking the next step?"
  },
  'stomach': {
    title: "Stomach – Digestion of Life",
    emotionalTheme: "Inability to 'stomach' a situation, fear, dread, unprocessed emotions",
    possibleBeliefs: ["I can't handle this", "This is too much to process", "I am not safe"],
    archetype: "The Alchemist",
    chakra: { name: 'Solar Plexus', color: 'yellow' },
    fullText: "The stomach processes not just food, but life itself. Discomfort here points to an inability to 'stomach' a situation, a person, or an emotion. It’s the seat of unprocessed fear, dread, and experiences that feel indigestible.",
    reflectionPrompt: "What situation or feeling are you having trouble digesting right now? What feels indigestible in your life?"
  },
  'head': { // Mapped to Brain
    title: "Head / Brain – Control & Coherence",
    emotionalTheme: "Control issues, conflict between seeing and feeling, traumatic connection to environment",
    possibleBeliefs: ["I must figure it all out", "I can't trust what I feel", "My environment is overwhelming"],
    archetype: "The Analyst",
    chakra: { name: 'Third Eye', color: 'indigo' },
    fullText: "The head and brain relate to our need for control and coherence. Issues here signal a conflict between what you see and what you feel. It can indicate a feeling of being unable to control your perceptions or that your connection to your environment itself feels traumatic.",
    reflectionPrompt: "What thought pattern is looping in your mind? Can you allow your body to have an answer, instead of your head?"
  },
  // New Entries from Quick Reference Guide
  'ankles': {
    title: "Ankles – Path's Flexibility",
    emotionalTheme: "Flexibility with the future, control issues, stubbornness, conflict with mother",
    possibleBeliefs: ["I must control my path", "I am inflexible", "My mother's conflict holds me back", "I am afraid to change direction"],
    archetype: "The Unwavering Pilgrim",
    chakra: { name: 'Root', color: 'red' },
    fullText: "The ankles represent your flexibility in relation to the future. Tension here points to control issues, stubbornness, and unresolved conflict, often with the mother figure. It speaks to a resistance to change direction or a fear of stepping onto an unknown path.",
    reflectionPrompt: "In what direction do you feel stuck? What story of control or conflict are your ankles carrying?"
  },
  'anus': {
    title: "Anus – Letting Go",
    emotionalTheme: "Refusal to let go of old patterns, holding onto toxic relationships",
    possibleBeliefs: ["I can't let this go", "This pattern still serves me", "It's safer to hold on to what I know"],
    archetype: "The Gatekeeper",
    chakra: { name: 'Root', color: 'red' },
    fullText: "The anus is our physical point of release. Issues here reflect a refusal to let go of what no longer serves you—be it bad habits, sabotaging patterns, or toxic love and relationships. It is about holding on to the past for a perceived sense of safety.",
    reflectionPrompt: "What are you refusing to release from your life? What do you fear will happen if you finally let go?"
  },
  'arms': {
    title: "Arms – Reaching & Reclaiming",
    emotionalTheme: "Fear of being powerful and reclaiming your own personal power and identity",
    possibleBeliefs: ["It's not safe to be powerful", "I am not allowed to take up space", "My identity is a threat"],
    archetype: "The Sovereign in Hiding",
    chakra: { name: 'Heart', color: 'green' },
    fullText: "The arms are how we reach for what we want and embrace the world. Problems here signify a fear of being powerful, of reclaiming your personal power and identity. It is the hesitation to fully extend yourself and embrace your own strength.",
    reflectionPrompt: "What are you reaching for? What do you fear would happen if you fully embraced your own power?"
  },
  'middle back': {
    title: "Middle Back – Guilt & Humiliation",
    emotionalTheme: "Feeling responsible for others, humiliation, feeling dominated and controlled",
    possibleBeliefs: ["It's my fault", "I am responsible for their feelings", "I am powerless"],
    archetype: "The Scapegoat",
    chakra: { name: 'Solar Plexus', color: 'yellow' },
    fullText: "The middle back holds the weight of our emotional burdens, particularly guilt and humiliation. It points to a blurred line between your issues and the issues of others, feeling dominated, controlled, and responsible for things that are not yours to carry.",
    reflectionPrompt: "Whose emotions are you carrying? Where do you feel unfairly blamed or humiliated?"
  },
  'lower back': {
    title: "Lower Back – Financial & Tribal Support",
    emotionalTheme: "Financial responsibilities, burdens, feeling under pressure, lack of support",
    possibleBeliefs: ["I don't have enough", "The weight of the world is on me", "I lack foundational support"],
    archetype: "The Provider",
    chakra: { name: 'Root', color: 'red' },
    fullText: "The lower back is the foundation of your support structure, often tied to financial responsibilities and tribal burdens. Pain here signifies feeling under pressure, carrying the needs of others, and a fundamental lack of support in your material world.",
    reflectionPrompt: "What financial or familial pressure are you carrying? What does it feel like to be fully supported?"
  },
  'bladder': {
    title: "Bladder – Personal Pressure",
    emotionalTheme: "Feeling 'pissed off' with authority, feeling helpless and disempowered",
    possibleBeliefs: ["I am powerless against authority", "I can't change my circumstances", "My boundaries are violated"],
    archetype: "The Rebel",
    chakra: { name: 'Sacral', color: 'orange' },
    fullText: "The bladder holds onto pressure and irritation. Issues here relate to feeling 'pissed off,' especially with people in authority. It's a sign of feeling helpless, disempowered to change your circumstances, and having your personal territory invaded.",
    reflectionPrompt: "Who or what are you feeling pressured by? What boundary needs to be expressed?"
  },
  'brain': {
    title: "Brain / Head – Control & Coherence",
    emotionalTheme: "Control issues, conflict between seeing and feeling, traumatic connection to environment",
    possibleBeliefs: ["I must figure it all out", "I can't trust what I feel", "My environment is overwhelming"],
    archetype: "The Analyst",
    chakra: { name: 'Third Eye', color: 'indigo' },
    fullText: "The brain relates to our need for control and coherence. Issues here signal a conflict between what you see and what you feel. It can indicate a feeling of being unable to control your perceptions or that your connection to your environment itself feels traumatic.",
    reflectionPrompt: "What thought pattern is looping in your mind? Can you allow your body to have an answer, instead of your head?"
  },
  'breasts': {
    title: "Breasts – Nurturing",
    emotionalTheme: "Nurture, mother love, giving and receiving nurturing, abuse trauma",
    possibleBeliefs: ["I am not nurtured", "It is not safe to receive love", "I give too much"],
    archetype: "The Matriarch",
    chakra: { name: 'Heart', color: 'green' },
    fullText: "The breasts are the center of nurturing, for self and others. Issues here are tied to mother love, the balance of giving and receiving care, and can hold deep trauma related to abuse or difficult relationships with close family members.",
    reflectionPrompt: "How do you nurture yourself? Is it easier for you to give care or to receive it?"
  },
  'eyes': {
    title: "Eyes – Perception of Truth",
    emotionalTheme: "Resistance to seeing the truth, feeling responsible for too much, wanting to hide",
    possibleBeliefs: ["I don't want to see what's happening", "It's my responsibility to watch over everything", "It's safer if I don't see"],
    archetype: "The Seer",
    chakra: { name: 'Third Eye', color: 'indigo' },
    fullText: "The eyes are our windows to truth. Problems here indicate a resistance to seeing your environment or a situation clearly. It can be a desire to hide from too much responsibility or from a painful reality. Often related to birth trauma.",
    reflectionPrompt: "What are you avoiding looking at in your life? What truth is waiting to be seen?"
  },
  'feet': {
    title: "Feet – Stepping Forward",
    emotionalTheme: "Control over direction, stubbornness, resistance to change, fear of moving away from family values",
    possibleBeliefs: ["I'm stuck", "I'm afraid to take the next step", "If I move, I'll lose my foundation"],
    archetype: "The Wanderer",
    chakra: { name: 'Root', color: 'red' },
    fullText: "Our feet connect us to the earth and carry us forward. Issues here reflect our stance in life—control over our direction, stubbornness, resistance to change, and fear of moving away from the safety of family values.",
    reflectionPrompt: "What is your next step? What support do you need to take it?"
  },
  'hands': {
    title: "Hands – Giving & Receiving",
    emotionalTheme: "Blocks around receiving, giving, delegating without guilt",
    possibleBeliefs: ["It is better to give than to receive", "I can't ask for help", "I feel guilty when I'm not doing something"],
    archetype: "The Maker",
    chakra: { name: 'Heart', color: 'green' },
    fullText: "The hands are our tools for interacting with the world. Issues in the hands reflect our ability to give, receive, and delegate. Blocks can manifest as an inability to receive without guilt or a compulsion to always be 'doing' and working.",
    reflectionPrompt: "Are your hands open to receive, or are they clenched? What do you need to let go of?"
  },
  'jaw': {
    title: "Jaw – Expression & Conflict",
    emotionalTheme: "Unexpressed anger, resentment, conflict with parents",
    possibleBeliefs: ["I can't say what I really feel", "I have to hold it all in", "There is a conflict I can't resolve"],
    archetype: "The Silenced One",
    chakra: { name: 'Throat', color: 'blue' },
    fullText: "The jaw holds unexpressed words and emotions, particularly anger and resentment. Tension here often points to a conflict, especially one rooted in how one expresses oneself to parents. It's the physical manifestation of biting back your words.",
    reflectionPrompt: "What words are you holding in your jaw? What conflict is waiting to be voiced?"
  },
  'knees': {
    title: "Knees – Humility & Flexibility",
    emotionalTheme: "Fear of moving forward, stubbornness, being pushed down by a feminine figure",
    possibleBeliefs: ["I won't bend", "I'm afraid of what's next", "I am being controlled"],
    archetype: "The Unbending",
    chakra: { name: 'Root', color: 'red' },
    fullText: "The knees represent our ability to be humble and flexible in our path. Problems here point to a fear of making big changes, stubborn pride, and a fear of what others might think. Often, it's related to feeling pushed down or controlled by a feminine figure.",
    reflectionPrompt: "Where in your life are you refusing to bend? What does surrender feel like?"
  },
   'liver': {
    title: "Liver – Anger & Resentment",
    emotionalTheme: "Regret, resentment, guilt over what cannot be changed, suppressed anger",
    possibleBeliefs: ["It's not fair", "I can't let go of my anger", "I've lost a part of myself"],
    archetype: "The Alchemist of Rage",
    chakra: { name: 'Solar Plexus', color: 'yellow' },
    fullText: "The liver is the seat of deep-seated anger, resentment, regret, and guilt. It's about what one cannot change or process. Issues here point to suppressed rage and a loss of identity tied to past injustices.",
    reflectionPrompt: "What old anger are you still carrying? What would it feel like to release it?"
  },
  'lungs': {
    title: "Lungs – Grief & Joy",
    emotionalTheme: "Grief, depression, sorrow, lack of joy, feeling smothered or controlled",
    possibleBeliefs: ["I can't breathe in life", "There is no joy for me", "I am suffocating"],
    archetype: "The Mourner",
    chakra: { name: 'Heart', color: 'green' },
    fullText: "The lungs are about the breath of life—the intake of joy and the release of grief. Problems here signify deep sorrow, depression, and a feeling of being smothered or controlled by those you rely on for love.",
    reflectionPrompt: "What grief are you holding with your breath? What would it feel like to fully inhale joy?"
  },
  'pelvis': {
    title: "Pelvis – Creation & Foundation",
    emotionalTheme: "Ancestral sexual trauma, feeling unimportant, powerlessness",
    possibleBeliefs: ["I am powerless", "I have no foundation", "My creativity is blocked"],
    archetype: "The Rooted",
    chakra: { name: 'Sacral', color: 'orange' },
    fullText: "The pelvis is the bowl of creation, sexuality, and foundation. Issues here are often deep and can be related to ancestral trauma, particularly sexual abuse. It speaks to feeling unimportant, unable to stand your ground, and a sense of powerlessness.",
    reflectionPrompt: "What is the foundation upon which you stand? What creative energy is waiting to be birthed?"
  },
  'skin': {
    title: "Skin – Boundaries & Irritation",
    emotionalTheme: "Irritation, sensitivity, lack of protection, poor personal boundaries, resentment",
    possibleBeliefs: ["I am too sensitive", "My boundaries are being crossed", "I feel unprotected", "This is getting under my skin"],
    archetype: "The Boundary Keeper",
    chakra: { name: 'None', color: 'gray' },
    fullText: "The skin is our outermost boundary with the world. Issues here reflect irritation, sensitivity to others, and a lack of protection. It points to poor personal boundaries and holding on to anger and resentment, making one feel raw and vulnerable.",
    reflectionPrompt: "What or who is getting under your skin? Where is your boundary being tested?"
  },
  'spine': {
    title: "Spine – Core Structure & Direction",
    emotionalTheme: "Life direction, burdens, financial responsibility, sexuality",
    possibleBeliefs: ["My life has no direction", "I'm carrying too much", "I am fundamentally unsupported"],
    archetype: "The World Pillar",
    chakra: { name: 'None', color: 'gray' },
    fullText: "The spine represents the core structure and direction of your life. It holds our burdens, financial responsibilities, and is connected to our sexuality and will to live. Problems here question the very direction you are taking.",
    reflectionPrompt: "Are you aligned with your life's path? What core belief is supporting you, or failing to?"
  },
};

export const KNOWLEDGE_BASE_KEYWORDS = Object.keys(knowledgeData);

const KNOWLEDGE_BASE = new Map<string, DecodedEntry>(Object.entries(knowledgeData));

export const getEntryByKeyword = (keyword: string): DecodedEntry | undefined => {
  return KNOWLEDGE_BASE.get(keyword.toLowerCase());
};

export const getAllKeywords = (): string[] => {
  return Array.from(KNOWLEDGE_BASE.keys());
};
