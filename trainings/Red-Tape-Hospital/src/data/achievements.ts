import { Achievement } from '../types';

export const ACHIEVEMENTS: Achievement[] = [
  { id: 'ending_master', title: 'The Master Auditor', description: 'Achieve the perfect balance of compliance, budget, and morale.', icon: '🏆' },
  { id: 'ending_bankrupt', title: 'Fort Knox', description: 'Secure the hospital so well that it goes bankrupt.', icon: '💸' },
  { id: 'ending_mutiny', title: 'Tyrant', description: 'Cause a staff mutiny with draconian policies.', icon: '🤬' },
  { id: 'ending_fired', title: 'Willful Neglect', description: 'Get fired and fined for ignoring HIPAA.', icon: '🔥' },
  { id: 'ransomware_trigger', title: 'Code Red', description: 'Experience a catastrophic ransomware outbreak.', icon: '💀' },
  { id: 'terminate_receptionist', title: 'No Mercy', description: 'Fire the receptionist on the spot.', icon: '🔨' },
  { id: 'no_baa_signed', title: 'Trusting Soul', description: 'Send PHI to a vendor without a BAA.', icon: '🤝' },
  { id: 'ban_byod', title: 'Total Lockdown', description: 'Completely ban all personal devices.', icon: '📱' },
];
