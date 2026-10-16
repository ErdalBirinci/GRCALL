import { ScenarioModule } from '../types';

export const MODULE_4_EXECUTIVE_WAIVER: ScenarioModule = {
  id: 'module4',
  title: 'Module 4: Executive Waiver & Risk Sign-Off Committee',
  shortName: 'Executive Waiver Committee',
  subtitle: 'Governance Governance, Sunset Clauses & C-Level Formal Approval',
  description: 'You must present the formal Policy Exception Request Ticket before the Executive Risk Committee (CEO, CISO, General Counsel) and defend your compensating control architecture.',
  character: {
    id: 'victoria_sterling',
    name: 'Victoria Sterling',
    title: 'Chief Executive Officer (CEO)',
    department: 'Executive Leadership',
    avatarColor: '#FFD100',
    bio: 'Decisive enterprise chief executive balancing enterprise valuation, investor confidence, regulatory liability, and market expansion.',
    motivations: [
      'Preserving shareholder value and corporate reputation.',
      'Ensuring legal liability and breach indemnity are strictly managed.',
      'Eliminating shadow IT risks and unmonitored policy waivers.'
    ]
  },
  initialStageId: 'm4_stage1_committee',
  stages: {
    'm4_stage1_committee': {
      id: 'm4_stage1_committee',
      chapterTitle: 'CHAPTER 4: BEFORE THE C-SUITE COMMITTEE',
      panelSubtitle: 'Location: Executive Boardroom | 02:00 PM',
      speaker: {
        id: 'victoria_sterling',
        name: 'Victoria Sterling',
        title: 'CEO',
        department: 'Executive Leadership',
        avatarColor: '#FFD100',
        bio: 'Chief Executive Officer.',
        motivations: ['Corporate Governance']
      },
      speakerMood: 'thoughtful',
      speechText: "Welcome to the Executive Risk Committee. We have reviewed Exception Ticket #EXC-2026-89 regarding the Titan Corp $12M deal and Project Titan staging exceptions. CISO Alexander Vance and General Counsel David Stern have questions regarding who assumes legal ownership if residual risk turns into an actual breach.",
      contextBanner: '⚠️ GOVERNANCE BOARD: Formal sign-off requires defining Risk Ownership, Hard Sunset Expiration (30/60/90 days), and Review Milestones.',
      choices: [
        {
          id: 'm4_c1_assign_business_owner',
          text: '"CEO Sterling, this Exception Request explicitly assigns primary Risk Ownership to the Head of Sales and VP of Engineering, supported by a hard 90-day sunset clause enforced by automated CI/CD revocation scripts."',
          subtitle: 'Approach: Executive Governance & Automated Sunset Enforcement',
          approachType: 'diplomatic',
          impact: {
            businessScore: +20,
            securityScore: +20,
            auditScore: +25,
            trustScore: +25
          },
          soundEffect: 'APPROVED!',
          feedback: 'General Counsel David Stern nods approvingly: "Assigning risk ownership to the requesting business unit head with automated expiration meets ISO 27001 governance standards perfectly!"',
          frameworkNote: 'ISO 27001 Clause 5.3 & NIST SP 800-39 Tier 2: Business Unit leaders must own accepted residual risks. Security advisors validate controls but do not act as risk dumpsters.',
          nextStageId: 'm4_stage2_sunset_negotiation'
        },
        {
          id: 'm4_c1_indefinite_waiver',
          text: '"We don\'t need a sunset date or risk owner sign-off. The compensating controls are good enough, so we can let this waiver run indefinitely without annoying business leaders."',
          subtitle: 'Approach: Open-Ended Policy Waiver (Shadow Risk Trigger)',
          approachType: 'capitulating',
          impact: {
            businessScore: +10,
            securityScore: -30,
            auditScore: -35,
            trustScore: -20
          },
          soundEffect: 'RISK ELEVATED!',
          feedback: 'CISO Alexander Vance slams his pen down! "An open-ended exception without sunset dates or explicit risk ownership is an automatic Major Failure during our upcoming SOC2 audit!"',
          frameworkNote: 'NIST SP 800-39 Failure: Indefinite waivers create forgotten shadow risks that accumulate over time, degrading organizational security posture.',
          nextStageId: 'm4_stage2_ciso_pushback'
        }
      ]
    },

    'm4_stage2_sunset_negotiation': {
      id: 'm4_stage2_sunset_negotiation',
      chapterTitle: 'CHAPTER 4: THE SUNSET CLAUSE SLA',
      panelSubtitle: 'Location: Executive Boardroom | 02:30 PM',
      speaker: {
        id: 'victoria_sterling',
        name: 'Victoria Sterling',
        title: 'CEO',
        department: 'Executive Leadership',
        avatarColor: '#FFD100',
        bio: 'CEO.',
        motivations: ['Corporate Governance']
      },
      speakerMood: 'relieved',
      speechText: "General Counsel David Stern asks: 'What happens when Day 90 arrives? How do we ensure Marcus or Elena don't just ignore the deadline and leave the exception running silently?'",
      choices: [
        {
          id: 'm4_c2_automated_bot_killswitch',
          text: 'Institute an Automated Compliance Bot that sends warnings at Day 60 and 75, requiring CISO re-authorization, or automatically revokes API access on Day 90.',
          subtitle: 'Approach: Automated Sunset Kill-Switch & Active Governance',
          approachType: 'innovative',
          impact: {
            businessScore: +15,
            securityScore: +20,
            auditScore: +25,
            trustScore: +20
          },
          soundEffect: 'COMPLIANCE CLEAR!',
          feedback: 'General Counsel David Stern grins: "Automated expiration enforcement removes human complacency. That provides 100% legal coverage for our board!"',
          frameworkNote: 'ISO 27001 Annex A.8.9: Automated enforcement of configuration changes and waiver expirations ensures audit-proof risk lifecycle management.',
          nextStageId: 'm4_stage3_resolution'
        }
      ]
    },

    'm4_stage2_ciso_pushback': {
      id: 'm4_stage2_ciso_pushback',
      chapterTitle: 'CHAPTER 4: CISO RECTIFICATION',
      panelSubtitle: 'Location: Executive Boardroom | 02:45 PM',
      speaker: {
        id: 'victoria_sterling',
        name: 'Victoria Sterling',
        title: 'CEO',
        department: 'Executive Leadership',
        avatarColor: '#FFD100',
        bio: 'CEO.',
        motivations: ['Corporate Governance']
      },
      speakerMood: 'stern',
      speechText: "CISO Vance insists that open-ended waivers are unacceptable. You must immediately amend the ticket to include a strict 90-day sunset date and formal quarterly review milestones.",
      choices: [
        {
          id: 'm4_c2_amend_ticket',
          text: 'Amend Ticket EXC-2026-89 to set a mandatory 90-day hard limit, multi-signature risk acceptance block, and automated log review.',
          subtitle: 'Approach: Immediate Governance Rectification',
          approachType: 'strict',
          impact: {
            businessScore: +0,
            securityScore: +20,
            auditScore: +20,
            trustScore: +10
          },
          soundEffect: 'APPROVED!',
          feedback: 'The Board signs off on the amended ticket! You successfully averted an open-ended governance breakdown.',
          frameworkNote: 'NIST SP 800-39 Governance Alignment: Aligning exception management with structured review cadences preserves C-Suite accountability.',
          nextStageId: 'm4_stage3_resolution'
        }
      ]
    },

    'm4_stage3_resolution': {
      id: 'm4_stage3_resolution',
      chapterTitle: 'CHAPTER 4 COMPLETE: MODULE 4 DEBRIEF',
      panelSubtitle: 'Outcome Summary | Module 4 Victory',
      speaker: {
        id: 'victoria_sterling',
        name: 'Victoria Sterling',
        title: 'CEO',
        department: 'Executive Leadership',
        avatarColor: '#FFD100',
        bio: 'CEO.',
        motivations: ['Corporate Governance']
      },
      speakerMood: 'triumphant',
      speechText: "CEO Sterling signs Exception Ticket #EXC-2026-89 into law! 'You have demonstrated true executive maturity—balancing massive business revenue with bulletproof governance safeguards.'",
      contextBanner: '✅ MODULE 4 COMPLETE! The Exception Request is officially logged and tracked. Proceed to Module 5 (The Audit Aftermath).',
      choices: [
        {
          id: 'm4_c3_proceed',
          text: 'Proceed to Module 5: The Audit Aftermath (Lead Auditor Inspection)',
          subtitle: 'Advance to the surprise external audit scenario',
          approachType: 'diplomatic',
          impact: { businessScore: 0, securityScore: 0, auditScore: 0, trustScore: 0 },
          soundEffect: 'PAGE_FLIP',
          feedback: 'Loading Module 5...',
          frameworkNote: 'Final Challenge: Defending active and historical exceptions before the Lead External Auditor.',
          nextStageId: 'module5_init'
        }
      ]
    }
  }
};
