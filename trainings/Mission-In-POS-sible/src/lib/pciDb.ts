export type SAQType = 'A' | 'D';

export function filterRequirements<T extends { id: string; req?: string }>(
  saqType: SAQType,
  db: T[],
  collectionType: 'assets' | 'flows' | 'apps' | 'personas' | 'questions'
): T[] {
  if (saqType === 'D') return db;

  // SAQ A: Easy Mode
  switch (collectionType) {
    case 'assets':
      // Disable complex backend network segmentation puzzles
      // Remove PAN Database, POS Terminal, HSM, Tokenization Server
      return db.filter(item => !['a2', 'a3', 'a4', 'a5'].includes(item.id));
    
    case 'flows':
      // SAQ A doesn't store PAN in primary db or have call center agents seeing full PAN
      return db.filter(item => !['f1', 'f4'].includes(item.id));
      
    case 'apps':
      // Payment Gateway API might be out of scope if using iFrame
      return db.filter(item => !['app2'].includes(item.id));
      
    case 'personas':
      // Cashier and DBA might not exist or be relevant in scope
      return db.filter(item => !['p1', 'p2'].includes(item.id));
      
    case 'questions':
      // Focus heavily on Requirement 8 (MFA) and Requirement 11 (External Scans)
      return db.filter(item => {
        if (!item.req) return true;
        return item.req.includes('8') || item.req.includes('11') || item.req.includes('2') || item.req.includes('6');
      });
      
    default:
      return db;
  }
}
