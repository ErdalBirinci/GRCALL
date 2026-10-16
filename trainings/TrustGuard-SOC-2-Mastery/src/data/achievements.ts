export type Achievement = {
  id: string;
  name: string;
  icon: string;
  color: string;
  description: string;
};

export const ACHIEVEMENTS: Achievement[] = [
  { id: 'first_blood', name: 'First Strike!', icon: '💥', color: 'bg-[#FF7BB0]', description: 'Answered your first question correctly.' },
  { id: 'streak_3', name: 'Hot Streak!', icon: '🔥', color: 'bg-[#FF9F1C]', description: 'Answered 3 questions correctly in a row.' },
  { id: 'streak_5', name: 'On Fire!', icon: '🚀', color: 'bg-[#FFD600]', description: 'Answered 5 questions correctly in a row.' },
  { id: 'halfway', name: 'Halfway Hero!', icon: '🦸‍♂️', color: 'bg-[#A2D2FF]', description: 'Reached the halfway point of the simulation.' },
  { id: 'flawless_5', name: 'Flawless 5!', icon: '💎', color: 'bg-[#6DFF8A]', description: 'Got the first 5 questions perfectly right.' },
];
