import { ModuleData as Module, PanelData } from '../types';
import { module1 } from './module1';
import { module2 } from './module2';
import { module3 } from './module3';
import { module4 } from './module4';
import { module5 } from './module5';

const allModules = [module1, module2, module3, module4, module5];

// Extract all quiz/scenario panels
const allQuestions: PanelData[] = [];
allModules.forEach(mod => {
  mod.panels.forEach(panel => {
    if (panel.type === 'quiz' || panel.type === 'scenario') {
      allQuestions.push(panel);
    }
  });
});

// Shuffle and pick 30
const shuffled = [...allQuestions].sort(() => 0.5 - Math.random());
const selectedQuestions = shuffled.slice(0, 30);

// Map them to ensure new IDs so progress tracking works independently, 
// or keep them as is. Re-assigning IDs is safer to avoid confusion if we rely on panel index/ID.
const finalQuestions: PanelData[] = selectedQuestions.map((q, index) => ({
  ...q,
  id: `m6-q${index + 1}`
}));

export const module6: Module = {
  id: 'module-6',
  title: 'Final Certification',
  description: 'Comprehensive 30-question final examination to test mastery.',
  color: 'bg-black',
  panels: [
    {
      id: 'm6-intro',
      type: 'story',
      character: 'Captain Security',
      title: 'Final Certification Examination',
      content: 'Agent, this is the ultimate test. You will face 30 randomized scenarios drawing from all your previous training. You must demonstrate complete mastery of the M365 security perimeter. Good luck!',
      imageIcon: 'Award',
    },
    ...finalQuestions,
    {
      id: 'm6-outro',
      type: 'conclusion',
      character: 'Captain Security',
      title: 'Certification Complete',
      content: 'Excellent work, Agent. You have completed the final certification examination. Your skills are now legendary.',
      imageIcon: 'Star',
    }
  ]
};
