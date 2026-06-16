/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface WarmPrompt {
  id: string;
  category: 'body awareness' | 'emotional reflection' | 'gratitude' | 'challenge and growth' | 'relationships' | 'forward intention';
  text: string;
}

export const curatedPrompts: WarmPrompt[] = [
  // --- BODY AWARENESS ---
  {
    id: 'p_body_1',
    category: 'body awareness',
    text: 'What parts of your changing body deserve the most validation today?'
  },
  {
    id: 'p_body_2',
    category: 'body awareness',
    text: 'Tune in silently to your heartbeat. What rhythm is your body asking for today?'
  },
  {
    id: 'p_body_3',
    category: 'body awareness',
    text: 'Celebrate a moment where your physical frame felt strong and supportive today.'
  },
  {
    id: 'p_body_4',
    category: 'body awareness',
    text: 'Close your eyes and scan your physical presence. Where is the warmth sitting, and how can you soothe it?'
  },
  {
    id: 'p_body_5',
    category: 'body awareness',
    text: 'How has your relationship with your voice and deep throat comfort evolved recently?'
  },
  {
    id: 'p_body_6',
    category: 'body awareness',
    text: 'What gentle somatic movement felt like a comforting release for your joints today?'
  },
  {
    id: 'p_body_7',
    category: 'body awareness',
    text: 'Recognize the areas of physical tension you carry right now, and write a gentleness note to them.'
  },
  {
    id: 'p_body_8',
    category: 'body awareness',
    text: 'Describe the cooling, soothing sensation of cold water or a light mist on your skin today.'
  },
  {
    id: 'p_body_9',
    category: 'body awareness',
    text: 'How does your body feel when it is completely at rest, and how can you invite more of that peace?'
  },
  {
    id: 'p_body_10',
    category: 'body awareness',
    text: 'Write about a sensory experience today—a scent, touch, or sound—that grounded your physical temple.'
  },

  // --- EMOTIONAL REFLECTION ---
  {
    id: 'p_emotion_1',
    category: 'emotional reflection',
    text: 'What did your heart carry today? This quiet space holds your emotions safely.'
  },
  {
    id: 'p_emotion_2',
    category: 'emotional reflection',
    text: 'When you felt a sudden wave of emotion today, how did you meet it? Did you offer it a seat?'
  },
  {
    id: 'p_emotion_3',
    category: 'emotional reflection',
    text: 'What are three words that describe the emotional weather inside you right now?'
  },
  {
    id: 'p_emotion_4',
    category: 'emotional reflection',
    text: 'Name a minor frustration you encountered today, and release its hold on your evening by writing it down.'
  },
  {
    id: 'p_emotion_5',
    category: 'emotional reflection',
    text: 'Recall a moment today when you felt fully aligned, calm, and present in your skin.'
  },
  {
    id: 'p_emotion_6',
    category: 'emotional reflection',
    text: 'How do you nurture your spirit when brain fog or cognitive fatigue sets in?'
  },
  {
    id: 'p_emotion_7',
    category: 'emotional reflection',
    text: 'Let yourself express any hidden grief or sadness about transitions. What is melting away?'
  },
  {
    id: 'p_emotion_8',
    category: 'emotional reflection',
    text: 'Write about a quiet victory where you choose patience over anxiety today.'
  },
  {
    id: 'p_emotion_9',
    category: 'emotional reflection',
    text: 'What does self-compassion sound like in your internal monologue right now?'
  },
  {
    id: 'p_emotion_10',
    category: 'emotional reflection',
    text: 'Reflect on how your capacity for emotional depth has expanded over this past year.'
  },

  // --- GRATITUDE ---
  {
    id: 'p_gratitude_1',
    category: 'gratitude',
    text: 'Who is one person who brought a soft ray of light or gentle laugh into your day, and why?'
  },
  {
    id: 'p_gratitude_2',
    category: 'gratitude',
    text: 'List five tiny, overlooked details of your day that felt like simple, sweet blessings.'
  },
  {
    id: 'p_gratitude_3',
    category: 'gratitude',
    text: 'Express gratitude for a specific nutrient, warm infusion, or comforting meal that nourished you today.'
  },
  {
    id: 'p_gratitude_4',
    category: 'gratitude',
    text: 'Thank a physical joint or muscle group that worked quietly to carry you through your outer tasks.'
  },
  {
    id: 'p_gratitude_5',
    category: 'gratitude',
    text: 'What is a comfortable corner of your home that always makes you feel safely harboured?'
  },
  {
    id: 'p_gratitude_6',
    category: 'gratitude',
    text: 'Write about a beautiful sound in nature or your environment that made you pause and smile today.'
  },
  {
    id: 'p_gratitude_7',
    category: 'gratitude',
    text: 'Thank yourself for three specific qualities that make you a resilient, caring sister.'
  },
  {
    id: 'p_gratitude_8',
    category: 'gratitude',
    text: 'Reflect on a comforting memory from your past that still warms your heart whenever you recall it.'
  },
  {
    id: 'p_gratitude_9',
    category: 'gratitude',
    text: 'What book, melody, or recipe are you most grateful to have encountered recently?'
  },
  {
    id: 'p_gratitude_10',
    category: 'gratitude',
    text: 'Give thanks for this quiet moment of journaling itself—the privilege of time, attention, and reflection.'
  },

  // --- CHALLENGE AND GROWTH ---
  {
    id: 'p_challenge_1',
    category: 'challenge and growth',
    text: 'What was a challenging somatic symptom today, and what did it teach you about pacing yourself?'
  },
  {
    id: 'p_challenge_2',
    category: 'challenge and growth',
    text: 'Describe a boundary you set or wish you had set today. How does that protect your inner peace?'
  },
  {
    id: 'p_challenge_3',
    category: 'challenge and growth',
    text: 'In what ways has navigating perimenopause or menopause made you a more resilient person?'
  },
  {
    id: 'p_challenge_4',
    category: 'challenge and growth',
    text: 'Write about a belief you used to hold about aging that you are happily shedding now.'
  },
  {
    id: 'p_challenge_5',
    category: 'challenge and growth',
    text: 'How do you navigate moments of unexpected fatigue when the outer world demands your energy?'
  },
  {
    id: 'p_challenge_6',
    category: 'challenge and growth',
    text: 'Detail a time today when you chose to speak your truth, even if your voice faltered slightly.'
  },
  {
    id: 'p_challenge_7',
    category: 'challenge and growth',
    text: 'What does "slowing down" mean to you practically, and where have you resisted doing so?'
  },
  {
    id: 'p_challenge_8',
    category: 'challenge and growth',
    text: 'Identify a source of recurring stress. What is one small, gentle shift you can make to soften its impact?'
  },
  {
    id: 'p_challenge_9',
    category: 'challenge and growth',
    text: 'How are you learning to embrace the unpredictable nature of this hormonal chapter?'
  },
  {
    id: 'p_challenge_10',
    category: 'challenge and growth',
    text: 'Reflect on a mistake or awkward moment today. Write a message of complete forgiveness to yourself.'
  },

  // --- RELATIONSHIPS ---
  {
    id: 'p_relations_1',
    category: 'relationships',
    text: 'Who in your sisterhood circle or life makes you feel most heard and validated when you describe symptoms?'
  },
  {
    id: 'p_relations_2',
    category: 'relationships',
    text: 'How can those who walk alongside you support you better in your daily pacing?'
  },
  {
    id: 'p_relations_3',
    category: 'relationships',
    text: 'Reflect on a gentle connection you shared with a stranger, colleague, or friend today.'
  },
  {
    id: 'p_relations_4',
    category: 'relationships',
    text: 'Write a letter to your younger self about the strength and beauty she will find in this mature phase.'
  },
  {
    id: 'p_relations_5',
    category: 'relationships',
    text: 'How has your understanding of love, intimacy, or connection deepened with time?'
  },
  {
    id: 'p_relations_6',
    category: 'relationships',
    text: 'What is a conversation you need to have with a loved one but have been holding in?'
  },
  {
    id: 'p_relations_7',
    category: 'relationships',
    text: 'Reflect on the lineage of women who came before you. Under what quiet branches do you sit?'
  },
  {
    id: 'p_relations_8',
    category: 'relationships',
    text: 'Whose energy are you holding onto right now, and how can you gently return it to them?'
  },
  {
    id: 'p_relations_9',
    category: 'relationships',
    text: 'Describe a moment when you felt deeply supported by another woman, without any need for explanations.'
  },
  {
    id: 'p_relations_10',
    category: 'relationships',
    text: 'How do you balance being a pillar of support for others while ensuring your own cup remains full?'
  },

  // --- FORWARD INTENTION ---
  {
    id: 'p_forward_1',
    category: 'forward intention',
    text: 'What is one gentle promise you want to make to your body for the day ahead?'
  },
  {
    id: 'p_forward_2',
    category: 'forward intention',
    text: 'How do you want to feel when you wake up tomorrow morning, and what can you do tonight to invite that?'
  },
  {
    id: 'p_forward_3',
    category: 'forward intention',
    text: 'Design a comforting, nourishing dream routine for your next week\'s sleep comfort.'
  },
  {
    id: 'p_forward_4',
    category: 'forward intention',
    text: 'What is one simple intention or satvik ritual you will carry into your next week\'s schedule?'
  },
  {
    id: 'p_forward_5',
    category: 'forward intention',
    text: 'Visualize your future self five years from now, completely synchronized. What is she saying to you?'
  },
  {
    id: 'p_forward_6',
    category: 'forward intention',
    text: 'What area of your home or daily life do you want to bring a sense of warm order and clearing to next?'
  },
  {
    id: 'p_forward_7',
    category: 'forward intention',
    text: 'Write down a supportive affirmation that you can whisper to yourself during tomorrow\'s vasomotor peak.'
  },
  {
    id: 'p_forward_8',
    category: 'forward intention',
    text: 'What is one nourishing hobby or skill you want to lean into, simply for the joy it brings?'
  },
  {
    id: 'p_forward_9',
    category: 'forward intention',
    text: 'How can you protect 15 minutes of uninterrupted quiet space for yourself tomorrow?'
  },
  {
    id: 'p_forward_10',
    category: 'forward intention',
    text: 'If your life in this phase were a book volume, what would the name of the current chapter be, and what is its goal?'
  }
];
