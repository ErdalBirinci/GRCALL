import { ScenarioStage } from '../types';
import { MODULE_1_SALES_PRESSURE } from '../data/scenariosModule1';
import { MODULE_2_RD_SPEED_TRAP } from '../data/scenariosModule2';
import { MODULE_4_EXECUTIVE_WAIVER } from '../data/scenariosModule4';
import { MODULE_5_AUDIT_AFTERMATH } from '../data/scenariosModule5';

export function getScenarioStage(moduleId: string, stageId: string): ScenarioStage | null {
  if (moduleId === 'module1') {
    return MODULE_1_SALES_PRESSURE.stages[stageId] || null;
  }
  if (moduleId === 'module2') {
    return MODULE_2_RD_SPEED_TRAP.stages[stageId] || null;
  }
  if (moduleId === 'module4') {
    return MODULE_4_EXECUTIVE_WAIVER.stages[stageId] || null;
  }
  if (moduleId === 'module5') {
    return MODULE_5_AUDIT_AFTERMATH.stages[stageId] || null;
  }
  return null;
}
