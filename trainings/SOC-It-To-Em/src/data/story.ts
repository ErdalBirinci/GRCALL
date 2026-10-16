import { NarrativeNode } from '../types';

export const storyData: Record<string, NarrativeNode> = {
  intro: {
    id: 'intro',
    narrative_text: 'Welcome to a new simulation framework. Here we demonstrate how branching logic impacts game state variables, including flags and resources.',
    evidence_content: {
      sender: 'System Admin',
      subject: 'Simulation Initialization',
      body: 'Initializing simulation parameters. Flags and game state tracking are active.'
    },
    choices: [
      {
        text: 'Proceed with standard protocol.',
        modifiers: { compliance: 5, budget: -100 },
        set_flags: { standard_protocol_active: true },
        next_node_id: 'standard_path'
      },
      {
        text: 'Initiate emergency override.',
        modifiers: { engineering: -10, salesPressure: 15 },
        set_flags: { emergency_override: true },
        next_node_id: 'emergency_path'
      }
    ]
  },
  standard_path: {
    id: 'standard_path',
    narrative_text: 'Standard protocol selected. The system is operating normally.',
    evidence_content: null,
    choices: [
      {
        text: 'Continue monitoring.',
        modifiers: {},
        next_node_id: 'end_scenario'
      }
    ]
  },
  emergency_path: {
    id: 'emergency_path',
    narrative_text: 'Emergency override engaged! Systems are bypassed and manual control is required.',
    evidence_content: {
      sender: 'Security System',
      subject: 'ALERT: Manual Override',
      body: 'Multiple safety protocols have been bypassed.'
    },
    choices: [
      {
        text: 'Restore safety protocols.',
        require_flags: { emergency_override: true },
        modifiers: { compliance: 10, engineering: -5 },
        next_node_id: 'end_scenario'
      }
    ]
  },
  end_scenario: {
    id: 'end_scenario',
    narrative_text: 'Simulation completed. Please review the final metrics.',
    evidence_content: null,
    choices: [
      {
        text: 'Restart Simulation',
        modifiers: {},
        next_node_id: 'start'
      }
    ]
  }
};
