import { events } from './events';

export function validateEventTree(): string[] {
  const errors: string[] = [];
  const eventIds = Object.keys(events);
  
  const reachable = new Set<string>();
  const toVisit = ['start'];
  
  // Check references and basic structures
  for (const [id, event] of Object.entries(events)) {
    if (id !== event.id) {
      errors.push(`Event Key mismatch: Key '${id}' doesn't match event.id '${event.id}'`);
    }
    if (!event.isEnding && (!event.choices || event.choices.length === 0)) {
      errors.push(`Dead End: Event '${id}' is not an ending but has no choices.`);
    }
    
    if (event.choices) {
      event.choices.forEach((choice) => {
        // 'dummy' is used when engine overrides it dynamically
        if (!events[choice.nextEventId] && choice.nextEventId !== 'dummy') {
          errors.push(`Broken Link: Event '${id}' choice '${choice.id}' points to missing event '${choice.nextEventId}'`);
        }
      });
    }
  }
  
  // Check reachability
  while (toVisit.length > 0) {
    const current = toVisit.pop()!;
    if (!reachable.has(current)) {
      reachable.add(current);
      const event = events[current];
      if (event && event.choices) {
        event.choices.forEach(c => {
          if (c.nextEventId !== 'dummy' && events[c.nextEventId]) {
            toVisit.push(c.nextEventId);
          }
        });
      }
    }
  }
  
  const unreachable = eventIds.filter(id => !reachable.has(id));
  if (unreachable.length > 0) {
    // Note: endings might be triggered by engine logic rather than direct nextEventId
    const trulyUnreachable = unreachable.filter(id => !['ending_success', 'ending_partial_success', 'ending_failure', 'ending_fired'].includes(id));
    if (trulyUnreachable.length > 0) {
      errors.push(`Unreachable Nodes: ${trulyUnreachable.join(', ')}`);
    }
  }

  if (errors.length === 0) {
    console.log("✅ Event Tree Validation Passed: No dead ends or broken links found.");
  } else {
    console.error("❌ Event Tree Validation Failed:");
    errors.forEach(e => console.error(" - " + e));
  }
  
  return errors;
}
