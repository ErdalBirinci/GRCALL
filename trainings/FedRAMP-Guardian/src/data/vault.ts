import { EPISODES } from './episodes';
import { GLOSSARY_TERMS } from './glossary';
import { NIST_KEY_CONTROLS } from './nistControls';

export interface VaultItem {
  id: string;
  type: 'takeaway' | 'definition' | 'control';
  title: string;
  category: string;
  episodeId?: number;
  content: string;
  secondaryContent?: string;
  nistRef?: string;
  isUnlocked: boolean;
  unlockCondition: string;
  tags: string[];
}

const GLOSSARY_EPISODE_MAP: Record<string, number> = {
  fedramp: 1,
  fisma: 1,
  omb: 1,
  '3pao': 1,
  ssp: 4,
  ato: 2,
  'p-ato': 2,
  jab: 2,
  pmo: 1,
  fips: 5,
  crypto: 5,
  boundary: 3,
  conmon: 7,
  poam: 4,
  sar: 6,
  sap: 6,
  rar: 1,
  cis: 4,
  crm: 4,
  tik: 3,
  mtls: 3,
  soc2: 6,
  mfa: 5,
  siem: 7,
  cve: 7,
  cvss: 7,
  zero_trust: 3,
  iaas: 1,
  paas: 1,
  saas: 1,
  lis_saas: 2
};

export function buildVaultCatalog(completedEpisodes: number[], currentEpisodeId: number): VaultItem[] {
  const items: VaultItem[] = [];

  // 1. CHAPTER TAKEAWAYS
  EPISODES.forEach((ep) => {
    const isChapterUnlocked = completedEpisodes.includes(ep.id) || currentEpisodeId >= ep.id;
    let itemIdx = 1;

    ep.panels.forEach((panel, pIdx) => {
      panel.learningHighlights.forEach((hl, hIdx) => {
        items.push({
          id: `takeaway-${ep.id}-${pIdx}-${hIdx}`,
          type: 'takeaway',
          title: `Ch. ${ep.id}: Key Takeaway #${itemIdx}`,
          category: `Chapter ${ep.id}`,
          episodeId: ep.id,
          content: hl,
          secondaryContent: panel.captionText || (panel.speakerId ? `Speaker: ${panel.speakerId.toUpperCase()}` : undefined),
          nistRef: panel.nistRef || `FedRAMP ${ep.issueNumber}`,
          isUnlocked: isChapterUnlocked,
          unlockCondition: `Reach Chapter ${ep.id}`,
          tags: ['takeaway', `ch${ep.id}`, ep.issueNumber.toLowerCase(), 'chapter']
        });
        itemIdx++;
      });
    });
  });

  // 2. GLOSSARY DEFINITIONS
  GLOSSARY_TERMS.forEach((term) => {
    const requiredEp = GLOSSARY_EPISODE_MAP[term.id] || 1;
    const isUnlocked = completedEpisodes.includes(requiredEp) || currentEpisodeId >= requiredEp;

    items.push({
      id: `def-${term.id}`,
      type: 'definition',
      title: term.abbreviation ? `${term.term} (${term.abbreviation})` : term.term,
      category: `Definition (${term.category})`,
      episodeId: requiredEp,
      content: term.definition,
      secondaryContent: term.comicAnalogy ? `Comic Analogy: "${term.comicAnalogy}"` : undefined,
      nistRef: term.nistRef || 'FedRAMP Concept',
      isUnlocked,
      unlockCondition: `Reach Chapter ${requiredEp}`,
      tags: ['definition', term.category.toLowerCase(), term.term.toLowerCase(), term.abbreviation?.toLowerCase() || '']
    });
  });

  // 3. NIST CONTROL TAKEAWAYS
  NIST_KEY_CONTROLS.forEach((control) => {
    let requiredEp = 1;
    if (control.familyCode === 'AC' || control.familyCode === 'IA') requiredEp = 5;
    if (control.familyCode === 'AU' || control.familyCode === 'SI') requiredEp = 7;
    if (control.familyCode === 'SC') requiredEp = 3;
    if (control.familyCode === 'CA' || control.familyCode === 'CM') requiredEp = 4;
    if (control.familyCode === 'IR' || control.familyCode === 'CP') requiredEp = 6;

    const isUnlocked = completedEpisodes.includes(requiredEp) || currentEpisodeId >= requiredEp;

    items.push({
      id: `control-${control.id}`,
      type: 'control',
      title: `${control.id}: ${control.title}`,
      category: `NIST (${control.familyName})`,
      episodeId: requiredEp,
      content: control.fedrampKeyTakeaway,
      secondaryContent: control.description,
      nistRef: `NIST SP 800-53 ${control.id}`,
      isUnlocked,
      unlockCondition: `Reach Chapter ${requiredEp}`,
      tags: ['nist', control.id.toLowerCase(), control.familyCode.toLowerCase(), control.familyName.toLowerCase()]
    });
  });

  return items;
}
