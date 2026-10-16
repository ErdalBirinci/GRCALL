export const getDailyChallenge = () => {
  const currentDay = new Date().toDateString();
  const seed = currentDay.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const scenarios = [
    { id: 'midnight_leak', title: 'M365 Identity Threat', module: 'M365 Security', xp: 200, moduleId: 'm365' },
    { id: 'iso_27001', title: 'ISO 27001 Audit Finding', module: 'ISO 27001 Series', xp: 250, moduleId: 'iso27001' },
    { id: 'nis2_gap', title: 'NIS2 Supply Chain GAP', module: 'NIS2 Gap Analysis', xp: 300, moduleId: 'nis2' }
  ];
  return scenarios[seed % scenarios.length];
};

export const getTodayStr = () => new Date().toDateString();
