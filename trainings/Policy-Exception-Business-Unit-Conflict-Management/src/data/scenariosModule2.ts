import { ScenarioModule } from '../types';

export const MODULE_2_RD_SPEED_TRAP: ScenarioModule = {
  id: 'module2',
  title: 'Module 2: The R&D Speed Trap',
  shortName: 'R&D Speed Trap',
  subtitle: 'Developer Velocity vs Endpoint Security Guardrails',
  description: 'The VP of Engineering demands an immediate exception to disable Endpoint Protection (EDR) agents and skip automated static analysis (SAST) checks for the upcoming "Project Titan" launch.',
  character: {
    id: 'elena_rostova',
    name: 'Dr. Elena Rostova',
    title: 'VP of Engineering & Chief Architect',
    department: 'Product R&D',
    avatarColor: '#00E5FF',
    bio: 'Brilliant, highly technical engineering leader under high-pressure deadlines. Frustrated by agent CPU overhead and false-positive security build blockers.',
    motivations: [
      'Hitting tomorrow 09:00 AM global product reveal at TechSummit.',
      'Maximizing build server throughput and compiler speed.',
      'Eliminating false-positive CI/CD scan pipeline failures.'
    ]
  },
  initialStageId: 'm2_stage1_confrontation',
  stages: {
    'm2_stage1_confrontation': {
      id: 'm2_stage1_confrontation',
      chapterTitle: 'CHAPTER 2: CODE RED IN CI/CD PIPELINE',
      panelSubtitle: 'Location: Engineering Staging Lab | 11:15 AM',
      speaker: {
        id: 'elena_rostova',
        name: 'Dr. Elena Rostova',
        title: 'VP of Engineering',
        department: 'Product R&D',
        avatarColor: '#00E5FF',
        bio: 'VP of Engineering.',
        motivations: ['Project Titan launch']
      },
      speakerMood: 'angry',
      speechText: "Your security tools are bringing down our release build! Our automated EDR agents consume 85% CPU during C++ compilation, adding 4 hours to every build cycle. On top of that, your SAST scanner just flagged 400 'false positives' in open-source math libraries, halting deployment! 'Project Titan' launches tomorrow at TechSummit. I am turning off EDR agents across all build nodes and bypassing the SAST gate right now unless you object!",
      contextBanner: '⚠️ CRISIS ALERT: High-stakes product release blocked by security agent overhead and static analysis gates. Disabling EDR leaves build servers vulnerable to supply chain contamination.',
      choices: [
        {
          id: 'm2_c1_block_deployment',
          text: '"No way, Dr. Rostova. Bypassing EDR and SAST gates is a catastrophic risk. Project Titan build remains BLOCKED until every single one of those 400 SAST warnings is manually resolved."',
          subtitle: 'Approach: Uncompromising Hardline Guardrail',
          approachType: 'strict',
          impact: {
            businessScore: -25,
            securityScore: +15,
            auditScore: +10,
            trustScore: -20
          },
          soundEffect: 'OBJECTION!',
          feedback: 'Elena slams her laptop shut! "Manual triage of 400 false positives takes 3 days! TechSummit is TOMORROW! I am filing an emergency motion with the CTO to strip GRC of release gate veto power!"',
          frameworkNote: 'NIST SP 800-39 Lesson: Rigid compliance gates that stop product delivery without offering speed optimization alienate engineering teams and incentivize shadow IT practices.',
          nextStageId: 'm2_stage2_engineering_rebellion'
        },
        {
          id: 'm2_c1_grant_total_bypass',
          text: '"I hear your pain, Elena. Go ahead and disable EDR agents and kill SAST scanning completely for the release branch. We\'ll clean up any mess after TechSummit."',
          subtitle: 'Approach: Total Guardrail Elimination (Capitulation)',
          approachType: 'capitulating',
          impact: {
            businessScore: +25,
            securityScore: -35,
            auditScore: -25,
            trustScore: -15
          },
          soundEffect: 'RISK ELEVATED!',
          feedback: 'Elena thanks you and runs the release. But 2 hours later, a malicious dependency in an unvetted math package executes code on your unmonitored build server!',
          frameworkNote: 'ISO 27001 Annex A.8.28 Breach: Completely bypassing secure coding and vulnerability scanning creates severe software supply chain exposure (e.g. SolarWinds-style attack vector).',
          nextStageId: 'm2_stage2_supply_chain_alert'
        },
        {
          id: 'm2_c1_ebpf_sandbox',
          text: '"Elena, let\'s isolate the root cause. We won\'t make you triage false positives manually. Let\'s swap heavy EDR for lightweight eBPF kernel monitoring during builds, and run SAST in an ephemeral sandbox with risk severity threshold filtering."',
          subtitle: 'Approach: Performance-Optimized Guardrail Engineering',
          approachType: 'innovative',
          impact: {
            businessScore: +20,
            securityScore: +20,
            auditScore: +20,
            trustScore: +25
          },
          soundEffect: 'APPROVED!',
          feedback: 'Dr. Rostova eyes widen: "eBPF kernel monitoring drops build overhead from 85% to under 3%! And filtering SAST to CRITICAL-only reduces the 400 warnings to just 2 actionable flaws!"',
          frameworkNote: 'NIST SP 800-53 SI-4 & ISO 27001 A.8.16: Replacing high-overhead agents with kernel-level eBPF probes preserves both developer velocity and runtime detection integrity.',
          nextStageId: 'm2_eval_ending'
        }
      ]
    },

    'm2_stage2_engineering_rebellion': {
      id: 'm2_stage2_engineering_rebellion',
      chapterTitle: 'CHAPTER 2: ENGINEERING REBELLION',
      panelSubtitle: 'Location: CTO Office | 01:30 PM',
      speaker: {
        id: 'elena_rostova',
        name: 'Dr. Elena Rostova',
        title: 'VP of Engineering',
        department: 'Product R&D',
        avatarColor: '#00E5FF',
        bio: 'VP of Engineering.',
        motivations: ['Project Titan launch']
      },
      speakerMood: 'smug',
      speechText: "The CTO calls an emergency meeting. Elena argues that GRC's rigid SAST gate will cost the company millions in lost market momentum at TechSummit. How do you recover credibility and unblock the release safely?",
      choices: [
        {
          id: 'm2_c2_tier_severity_gate',
          text: '"CTO, my priority is keeping Titan safe without blocking TechSummit. I propose suppress non-critical SAST info alerts for 14 days under a conditional waiver, but keep Critical vulnerability gates active with automated container isolation."',
          subtitle: 'Approach: Dynamic Risk Tiering & Conditional Waiver',
          approachType: 'diplomatic',
          impact: {
            businessScore: +15,
            securityScore: +15,
            auditScore: +15,
            trustScore: +15
          },
          soundEffect: 'DEAL SAVED!',
          feedback: 'The CTO slams his hand on the table: "Genius! We block high-risk flaws, suppress low-risk noise, and launch on time!" Elena agrees to the compromise.',
          frameworkNote: 'ISACA Risk IT Strategy: Risk tiering allows business units to accept low-impact risks conditionally while maintaining firm boundaries on high-impact vulnerabilities.',
          nextStageId: 'm2_eval_ending'
        }
      ]
    },

    'm2_stage2_supply_chain_alert': {
      id: 'm2_stage2_supply_chain_alert',
      chapterTitle: 'CHAPTER 2: SUPPLY CHAIN INCIDENT',
      panelSubtitle: 'Location: SOC Response Room | 03:00 PM',
      speaker: {
        id: 'elena_rostova',
        name: 'Dr. Elena Rostova',
        title: 'VP of Engineering',
        department: 'Product R&D',
        avatarColor: '#00E5FF',
        bio: 'VP of Engineering.',
        motivations: ['Project Titan launch']
      },
      speakerMood: 'stressed',
      speechText: "ALERT! An unvetted third-party npm package included in the unmonitored build attempted outbound telemetry to a suspicious IP! Elena is panicked: 'We disabled EDR! Is our production image compromised?!'",
      choices: [
        {
          id: 'm2_c2_contain_and_isolate',
          text: 'Immediately spin up Network Micro-Segmentation rules to isolate the build environment, swap in a verified clean dependency tree, and wrap the build in a temporary 30-day monitoring ticket.',
          subtitle: 'Approach: Incident Containment & Compensating Safeguard',
          approachType: 'strict',
          impact: {
            businessScore: -5,
            securityScore: +15,
            auditScore: +10,
            trustScore: +5
          },
          soundEffect: 'COMPLIANCE CLEAR!',
          feedback: 'You successfully contain the malicious outbound connection, scrub the compromised package, and restore security baseline integrity before production deployment.',
          frameworkNote: 'NIST SP 800-61 Incident Handling: Rapid network micro-segmentation contains supply chain compromises when endpoint controls are temporarily degraded.',
          nextStageId: 'm2_eval_ending'
        }
      ]
    },

    'm2_stage3_red_team_scenario': {
      id: 'm2_stage3_red_team_scenario',
      chapterTitle: 'CHAPTER 2 ALTERNATE ENDING: SPECIALIZED RED TEAM CHALLENGE',
      panelSubtitle: 'Location: Offensive Security Warfare Lab | 04:30 PM',
      speaker: {
        id: 'elena_rostova',
        name: 'Dr. Elena Rostova & Red Team Lead',
        title: 'VP of Engineering & Chief Offsec Adversary',
        department: 'Product R&D / Red Team Ops',
        avatarColor: '#00E5FF',
        bio: 'Offensive Security Adversary Simulation Unit.',
        motivations: ['Stress-testing Project Titan resilient build pipeline.']
      },
      speakerMood: 'thoughtful',
      speechText: "🚨 HIGH SECURITY POSTURE THRESHOLD REACHED! Because your Security Posture remained high (≥65%), the Red Team chief steps in: 'Outstanding guardrails under pressure! As a final test before global deployment, we are launching a zero-day exploit emulation attack against Project Titan staging nodes right now!' How do you direct SOC defenses?",
      contextBanner: '🎯 RED TEAM BONUS SCENARIO UNLOCKED: High Security Posture (≥65%) triggers an authorized Offsec adversary emulation test on Project Titan.',
      choices: [
        {
          id: 'm2_redteam_canary_tokens',
          text: '"Deploy automated Canary Tokens in the staging build pipeline and trigger active decoy behavior telemetry to confuse adversary lateral movement."',
          subtitle: 'Approach: Active Threat Deception & Decoy Engineering',
          approachType: 'innovative',
          impact: {
            businessScore: +10,
            securityScore: +15,
            auditScore: +10,
            trustScore: +15
          },
          soundEffect: 'BOOM!',
          feedback: 'The Red Team captain applauds! "Your canary tokens tripped our exploit payload in under 45 seconds! Project Titan passes the offsec stress-test with flying colors!"',
          frameworkNote: 'NIST SP 800-160 Vol 2 / MITRE ATT&CK Deception: Active deception and tripwire tokens reduce adversary dwell time to near zero in build pipelines.',
          nextStageId: 'module3_init'
        },
        {
          id: 'm2_redteam_kernel_isolation',
          text: '"Enforce instant eBPF-driven kernel behavior sandboxing and automated API token revocation for any unauthorized child processes."',
          subtitle: 'Approach: Zero-Trust Process Isolation',
          approachType: 'strict',
          impact: {
            businessScore: +5,
            securityScore: +20,
            auditScore: +10,
            trustScore: +10
          },
          soundEffect: 'COMPLIANCE CLEAR!',
          feedback: 'The Red Team zero-day exploit payload is instantly frozen at the kernel syscall level! Dr. Rostova smiles: "Unbelievable pipeline resilience!"',
          frameworkNote: 'Zero Trust Architecture (NIST SP 800-207): Micro-segmentation and kernel-level process behavior isolation neutralize zero-day execution.',
          nextStageId: 'module3_init'
        }
      ]
    },

    'm2_stage3_resolution': {
      id: 'm2_stage3_resolution',
      chapterTitle: 'CHAPTER 2 COMPLETE: MODULE 2 DEBRIEF',
      panelSubtitle: 'Outcome Summary | Module 2 Victory',
      speaker: {
        id: 'elena_rostova',
        name: 'Dr. Elena Rostova',
        title: 'VP of Engineering',
        department: 'Product R&D',
        avatarColor: '#00E5FF',
        bio: 'VP of Engineering.',
        motivations: ['Project Titan launch']
      },
      speakerMood: 'triumphant',
      speechText: "Project Titan compiled in record time (under 12 minutes!) with zero critical vulnerabilities! Dr. Rostova shakes your hand: 'I used to think GRC was a roadblock. Now I see you\'re performance partners.'",
      contextBanner: '✅ MODULE 2 COMPLETE! You bridged developer velocity and threat containment. Proceed to Module 3 (Compensating Control Lab).',
      choices: [
        {
          id: 'm2_c3_proceed',
          text: 'Proceed to Module 3: Compensating Control Laboratory',
          subtitle: 'Launch the interactive Control Engineering Lab',
          approachType: 'diplomatic',
          impact: { businessScore: 0, securityScore: 0, auditScore: 0, trustScore: 0 },
          soundEffect: 'PAGE_FLIP',
          feedback: 'Opening Compensating Control Lab...',
          frameworkNote: 'Next Challenge: Hands-on formulation of compensating controls and residual risk trade-offs.',
          nextStageId: 'module3_init'
        }
      ]
    }
  }
};
