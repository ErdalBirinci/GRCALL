import { narrativeNodes } from '../data/narrative';

export function validateNarrativeNodes() {
  const errors: string[] = [];
  const nodeKeys = Object.keys(narrativeNodes);

  for (const [key, node] of Object.entries(narrativeNodes)) {
    if (node.id !== key) {
      errors.push(`Node Key "${key}" does not match Node ID "${node.id}"`);
    }
    
    for (let i = 0; i < node.choices.length; i++) {
      const choice = node.choices[i];
      // Skip evaluate_end as it's a dynamic interceptor in the engine
      if (choice.next_node_id !== 'evaluate_end' && !narrativeNodes[choice.next_node_id]) {
        errors.push(`Dead End: Node "${key}" choice ${i} points to non-existent node_id "${choice.next_node_id}"`);
      }
    }
  }

  if (errors.length > 0) {
    console.error("Narrative Node Validation Failed:", errors);
    return false;
  }
  
  console.log("Narrative Nodes Validated Successfully. No dead ends.");
  return true;
}
