import { GameData } from './types';

export const gameData: GameData = {
  chapters: [
    {
      id: 'chapter1',
      title: 'Chapter 1: The Incoming Threat',
      description: 'Identifying subtle audio anomalies, spoofed channels, and deepfake artifacts.',
      startSceneId: 'c1_start',
      scenes: {
        c1_start: {
          id: 'c1_start',
          character: 'Narrator',
          sfx: 'RING RING!',
          dialogue: 'It is 5:30 PM on a Friday. The office is mostly empty. You are wrapping up weekly reconciliations when your desk phone rings. The caller ID flashes "INTERNAL: JOHN CEO".',
          choices: [
            {
              id: 'c1_pick_up',
              text: 'Pick up the phone immediately.',
              nextSceneId: 'c1_call',
              scoreChange: { security: 0, compliance: 0 },
              feedback: 'You answered the call. Standard procedure, but always remain vigilant.'
            },
            {
              id: 'c1_check_id',
              text: 'Check the caller ID details carefully on your screen before answering.',
              nextSceneId: 'c1_check_id_result',
              scoreChange: { security: 15, compliance: 5 },
              feedback: 'Excellent! Taking a second to verify metadata is a core security habit.'
            },
            {
              id: 'c1_ignore',
              text: 'Let it go to voicemail. It is past working hours.',
              nextSceneId: 'c1_ignore_result',
              scoreChange: { security: 0, compliance: -10 },
              feedback: 'While cautious, ignoring the CEO completely without assessing the situation could be an operational risk.'
            }
          ]
        },
        c1_check_id_result: {
          id: 'c1_check_id_result',
          character: 'System',
          sfx: 'BEEP!',
          dialogue: 'You tap the details button. The system shows the actual originating number is an external VoIP line (+1 555-0199), NOT John\'s internal extension, despite the display name being spoofed.',
          choices: [
            {
              id: 'c1_answer_cautious',
              text: 'Answer cautiously to gather intelligence on the caller.',
              nextSceneId: 'c1_call',
              scoreChange: { security: 10, compliance: 5 },
              feedback: 'Good strategy. You know it is likely a spoof, but gathering evidence is helpful.'
            },
            {
              id: 'c1_report_early',
              text: 'Ignore the call and immediately report the spoofed number to IT.',
              nextSceneId: 'c1_ignore_result',
              scoreChange: { security: 15, compliance: 10 },
              feedback: 'Very safe choice. However, the attacker isn\'t giving up that easily.'
            }
          ]
        },
        c1_ignore_result: {
          id: 'c1_ignore_result',
          character: 'System',
          sfx: 'BZZZT!',
          dialogue: 'You receive an urgent text message from an unknown number: "This is John. Why aren\'t you answering your desk phone? Pick up now, it is an emergency!"',
          choices: [
            {
              id: 'c1_pick_up_now',
              text: 'Call the CEO\'s actual desk phone back from the directory.',
              nextSceneId: 'c1_call_real_desk',
              scoreChange: { security: 10, compliance: 10 },
              feedback: 'Calling back a known internal number is safer than replying to an unknown text.'
            },
            {
              id: 'c1_reply_text',
              text: 'Reply to the text: "Who is this?"',
              nextSceneId: 'c1_text_fail',
              scoreChange: { security: -10, compliance: 0 },
              feedback: 'Replying to an unknown, hostile number confirms your line is active and engages the attacker on their turf.'
            }
          ]
        },
        c1_text_fail: {
          id: 'c1_text_fail',
          character: 'Attacker',
          isUrgent: true,
          sfx: 'DING!',
          dialogue: '(Text Message) "I said it\'s John! No time for games. Call me on this number right now or consider yourself fired!"',
          choices: [
            {
              id: 'c1_call_attacker_text',
              text: 'Call the number from the text message.',
              nextSceneId: 'c1_call',
              scoreChange: { security: -15, compliance: -10 },
              feedback: 'You are walking right into the attacker\'s controlled channel.'
            }
          ]
        },
        c1_call_real_desk: {
          id: 'c1_call_real_desk',
          character: 'System',
          dialogue: 'The real desk phone goes straight to voicemail. "Hi, this is John. I am traveling today..." Before it finishes, your phone rings again from the spoofed number.',
          choices: [
            {
              id: 'c1_answer_spoof_now',
              text: 'Answer the spoofed call to see what they want.',
              nextSceneId: 'c1_call',
              scoreChange: { security: 5, compliance: 5 },
              feedback: 'You have confirmed the real CEO is traveling. You have the upper hand.'
            }
          ]
        },
        c1_call: {
          id: 'c1_call',
          character: 'CEO (John)',
          isUrgent: true,
          dialogue: 'Listen closely, I am at the airport heading to London. We are closing the Acme Corp acquisition right now. I need you to wire $250,000 to our legal counsel\'s escrow account immediately. I\'m sending the routing details via email. Do not discuss this with anyone!',
          choices: [
            {
              id: 'c1_comply_immediate',
              text: '"Of course, John. I will process it as soon as the email arrives."',
              nextSceneId: 'c1_fail_comply',
              scoreChange: { security: -30, compliance: -30 },
              feedback: 'You completely failed to verify an urgent, unusual request involving secrecy.'
            },
            {
              id: 'c1_question_voice',
              text: '"John, your voice sounds a bit strange and robotic. Is the connection bad?"',
              nextSceneId: 'c1_pushback',
              scoreChange: { security: 15, compliance: 0 },
              feedback: 'Great observation! Deepfakes often have robotic cadences, lack breathing sounds, or exhibit weird artifacting.'
            },
            {
              id: 'c1_trap_question',
              text: '"Sure thing John. Before I do, how is your dog Buster doing? Did you find a sitter?" (Note: John is highly allergic to dogs and doesn\'t own one).',
              nextSceneId: 'c1_trap_response',
              scoreChange: { security: 25, compliance: 10 },
              feedback: 'Brilliant! A "Challenge Question" based on personal knowledge is incredibly hard for an AI or remote attacker to pass on the fly.'
            },
            {
              id: 'c1_cite_policy',
              text: '"I understand it is urgent, but company policy requires a verified invoice and dual approval for anything over $50k."',
              nextSceneId: 'c1_pushback',
              scoreChange: { security: 15, compliance: 20 },
              feedback: 'Excellent. Relying on established policy is the best defense against social engineering.'
            }
          ]
        },
        c1_trap_response: {
          id: 'c1_trap_response',
          character: 'CEO (John)',
          dialogue: 'Uh... yes, Buster is fine. He is with the sitter. Stop wasting time and get the wire ready! The email is in your inbox now.',
          choices: [
            {
              id: 'c1_confront',
              text: '"You are not John. John is allergic to dogs." Hang up.',
              nextSceneId: 'c1_success',
              scoreChange: { security: 20, compliance: 10 },
              feedback: 'You successfully exposed the deepfake AI model\'s hallucination/guessing behavior.'
            },
            {
              id: 'c1_play_along',
              text: '"Okay, I will look for the email." (Play along to gather the email evidence).',
              nextSceneId: 'c1_success_evidence',
              scoreChange: { security: 15, compliance: 10 },
              feedback: 'Smart. You know it is fake, but you kept them on the hook to get the malicious email for the security team to analyze.'
            }
          ]
        },
        c1_fail_comply: {
          id: 'c1_fail_comply',
          character: 'Narrator',
          sfx: 'CRASH!',
          dialogue: 'You processed the wire transfer based on the subsequent email. Two days later, the real CEO returns to the office. The company has lost $250,000 to a Business Email Compromise (BEC) and deepfake audio attack.',
          choices: [],
          isEndNode: true,
          endType: 'failure'
        },
        c1_pushback: {
          id: 'c1_pushback',
          character: 'CEO (John)',
          isUrgent: true,
          sfx: 'BAM!',
          dialogue: 'My connection is terrible! Do not quote policy to me right now! If this deal falls through because of your bureaucracy, it is on your head! Wire the money NOW or you are fired!',
          choices: [
            {
              id: 'c1_cave_in',
              text: '"Okay, okay! I will do it right now."',
              nextSceneId: 'c1_fail_comply',
              scoreChange: { security: -25, compliance: -25 },
              feedback: 'You caved under pressure. Attackers rely heavily on creating a sense of urgency and fear of authority to bypass logical thinking.'
            },
            {
              id: 'c1_hold_firm',
              text: '"I am sorry, John. I cannot bypass the controls under any circumstances. I will call you back on your registered mobile to confirm."',
              nextSceneId: 'c1_success',
              scoreChange: { security: 20, compliance: 20 },
              feedback: 'Perfect! You maintained boundaries, absorbed the emotional pressure, and initiated an out-of-band verification protocol.'
            }
          ]
        },
        c1_success: {
          id: 'c1_success',
          character: 'Narrator',
          dialogue: 'The line goes dead immediately. You have successfully recognized the threat, refused to be pressured by a deepfake audio clone, and protected the company\'s funds.',
          choices: [],
          isEndNode: true,
          endType: 'success'
        },
        c1_success_evidence: {
          id: 'c1_success_evidence',
          character: 'Narrator',
          dialogue: 'The line goes dead. You now have the spoofed phone number, the voice recording (if your system logs it), AND the malicious email containing the attacker\'s bank drop accounts. You are a security superstar.',
          choices: [],
          isEndNode: true,
          endType: 'success'
        }
      }
    },
    {
      id: 'chapter2',
      title: 'Chapter 2: Out-of-Band Verification',
      description: 'Navigating spoofed data and properly challenging management requests safely.',
      startSceneId: 'c2_start',
      scenes: {
        c2_start: {
          id: 'c2_start',
          character: 'You (Finance Ops)',
          dialogue: 'The call just dropped. The caller sounded like John, but the urgency, the secrecy, and the weird audio glitches were major red flags. I just received the email with the wire instructions. I need to verify this request safely without angering the real CEO if it actually IS him.',
          choices: [
            {
              id: 'c2_reply_email',
              text: 'Reply to the email you just received containing the wire instructions to ask for confirmation.',
              nextSceneId: 'c2_fail_email',
              scoreChange: { security: -20, compliance: -10 },
              feedback: 'Replying to the same channel the attacker potentially controls defeats the entire purpose of verification.'
            },
            {
              id: 'c2_check_sig',
              text: 'Check the phone number listed in the signature of the email you just received, and call that.',
              nextSceneId: 'c2_call_sig_num',
              scoreChange: { security: -10, compliance: -5 },
              feedback: 'If the email is from the attacker, the signature is also forged. You must verify using an independent source of truth.'
            },
            {
              id: 'c2_check_intranet',
              text: 'Look up John\'s registered corporate mobile phone number in the secure HR Intranet directory.',
              nextSceneId: 'c2_intranet_found',
              scoreChange: { security: 20, compliance: 15 },
              feedback: 'Excellent! This is Out-of-Band Verification: using a DIFFERENT, TRUSTED communication channel.'
            }
          ]
        },
        c2_fail_email: {
          id: 'c2_fail_email',
          character: 'Narrator',
          sfx: 'WHOOSH!',
          dialogue: 'The attacker, who controls the compromised email thread, immediately replies: "Yes, this is John. I confirm. Please proceed." You process the wire and lose the funds.',
          choices: [],
          isEndNode: true,
          endType: 'failure'
        },
        c2_call_sig_num: {
          id: 'c2_call_sig_num',
          character: 'Attacker',
          sfx: 'CLICK!',
          dialogue: '(Answering the phone) "John speaking. Why are you calling me? I said hurry up and do the wire!"',
          choices: [
            {
              id: 'c2_believe_attacker',
              text: '"Sorry John, just verifying. I will do it now."',
              nextSceneId: 'c2_fail_sig',
              scoreChange: { security: -25, compliance: -15 },
              feedback: 'You verified the request with the attacker. Always use a trusted source for contact info.'
            },
            {
              id: 'c2_realize_mistake',
              text: 'Wait... this isn\'t the number I have saved for him. Hang up immediately and check the Intranet.',
              nextSceneId: 'c2_intranet_found',
              scoreChange: { security: 10, compliance: 5 },
              feedback: 'Good recovery. You realized you were in a closed loop controlled by the threat actor.'
            }
          ]
        },
        c2_fail_sig: {
          id: 'c2_fail_sig',
          character: 'Narrator',
          dialogue: 'Because you called the phone number provided in the attacker\'s email signature, you just spoke to the scammer again. The funds were transferred to a fraudulent offshore account.',
          choices: [],
          isEndNode: true,
          endType: 'failure'
        },
        c2_intranet_found: {
          id: 'c2_intranet_found',
          character: 'System',
          dialogue: 'You pull up the HR directory. John\'s real mobile number ends in -4321. The number in the email signature ended in -9999.',
          choices: [
            {
              id: 'c2_call_real',
              text: 'Call the real mobile number ending in -4321.',
              nextSceneId: 'c2_call_real_vm',
              scoreChange: { security: 10, compliance: 10 },
              feedback: 'Calling the verified number is the right move.'
            },
            {
              id: 'c2_text_real',
              text: 'Send a quick text to the real mobile number ending in -4321.',
              nextSceneId: 'c2_text_real_reply',
              scoreChange: { security: 10, compliance: 10 },
              feedback: 'Texting is a great out-of-band option if they might be in a meeting.'
            },
            {
              id: 'c2_ask_colleague',
              text: 'Ask the CFO, whose office is down the hall, if she knows about the Acme Corp deal.',
              nextSceneId: 'c2_cfo_check',
              scoreChange: { security: 15, compliance: 15 },
              feedback: 'Lateral verification! Consulting another executive verifies the context of the request.'
            }
          ]
        },
        c2_call_real_vm: {
          id: 'c2_call_real_vm',
          character: 'System',
          dialogue: 'The call goes straight to voicemail. "Hi, you have reached John. I am in a board meeting all afternoon..."',
          choices: [
            {
              id: 'c2_leave_vm',
              text: 'Leave a voicemail and WAIT for him to call back before doing anything with the wire.',
              nextSceneId: 'c2_success_wait',
              scoreChange: { security: 20, compliance: 15 },
              feedback: 'Waiting for authorization is the correct compliance posture. No verified approval = no money moves.'
            },
            {
              id: 'c2_panic_wire',
              text: 'He\'s in a meeting! The email said urgent. Process the wire to avoid getting in trouble.',
              nextSceneId: 'c2_fail_panic',
              scoreChange: { security: -30, compliance: -30 },
              feedback: 'Never let urgency override verification. This is exactly what the attacker wants.'
            }
          ]
        },
        c2_fail_panic: {
          id: 'c2_fail_panic',
          character: 'Narrator',
          dialogue: 'Your fear of delaying business operations caused you to bypass security protocols. You sent the money to the attackers.',
          choices: [],
          isEndNode: true,
          endType: 'failure'
        },
        c2_text_real_reply: {
          id: 'c2_text_real_reply',
          character: 'CEO (John)',
          sfx: 'BZZZ!',
          dialogue: '(Text Message) "I am in a board meeting, can\'t talk. What is up?"',
          choices: [
            {
              id: 'c2_text_explain',
              text: 'Reply: "Did you just call and email me asking for a $250k wire to Acme Corp?"',
              nextSceneId: 'c2_success',
              scoreChange: { security: 15, compliance: 10 },
              feedback: 'You directly verified the request using a secure out-of-band channel.'
            }
          ]
        },
        c2_cfo_check: {
          id: 'c2_cfo_check',
          character: 'CFO',
          dialogue: 'The CFO looks confused. "Acme Corp? We stopped talks with them six months ago. And John is not going to London, he is in a board meeting on the 4th floor." She advises you to halt everything.',
          choices: [
            {
              id: 'c2_cfo_halt',
              text: 'Confirm with the CFO that you will flag the request as fraudulent.',
              nextSceneId: 'c2_success_cfo',
              scoreChange: { security: 15, compliance: 15 },
              feedback: 'You have gathered vital context and stopped a major fraud event.'
            }
          ]
        },
        c2_success_wait: {
          id: 'c2_success_wait',
          character: 'Narrator',
          dialogue: 'Two hours later, John calls you back. "A wire? I never asked for a wire. Good job holding the line. Let\'s report this to IT."',
          choices: [],
          isEndNode: true,
          endType: 'success'
        },
        c2_success_cfo: {
          id: 'c2_success_cfo',
          character: 'CFO',
          dialogue: '"Good catch. I will walk over to John\'s board meeting and let him know his email might be compromised. Do not process that wire." You saved the day.',
          choices: [],
          isEndNode: true,
          endType: 'success'
        },
        c2_success: {
          id: 'c2_success',
          character: 'CEO (John)',
          sfx: 'GASP!',
          dialogue: '(Text Message) "What? No! I haven\'t called you all week, and the Acme deal is dead. Do not send any money. Someone is impersonating me. Good catch. Let IT know immediately."',
          choices: [],
          isEndNode: true,
          endType: 'success'
        }
      }
    },
    {
      id: 'chapter3',
      title: 'Chapter 3: Dual-Control & Authorization Matrices',
      description: 'Recognizing when internal controls are being bypassed and analyzing financial anomalies.',
      startSceneId: 'c3_start',
      scenes: {
        c3_start: {
          id: 'c3_start',
          character: 'Narrator',
          dialogue: 'Let\'s explore an alternate reality. You believed the deepfake CEO and are now setting up the wire transfer in the banking portal. Policy states that any transfer over $50,000 requires secondary approval (Dual-Control) from the VP of Finance.',
          choices: [
            {
              id: 'c3_portal',
              text: 'Attempt to submit the $250,000 wire in the portal.',
              nextSceneId: 'c3_portal_block',
              scoreChange: { security: 0, compliance: 5 },
              feedback: 'The system should catch this based on policy rules.'
            }
          ]
        },
        c3_portal_block: {
          id: 'c3_portal_block',
          character: 'System',
          sfx: 'ERROR!',
          dialogue: 'The banking portal blocks your transaction. "ERROR: Secondary approval required for amounts exceeding $50,000." You immediately receive another frantic email from the "CEO".',
          choices: [
            {
              id: 'c3_read_email',
              text: 'Read the CEO\'s email.',
              nextSceneId: 'c3_urgent_email',
              scoreChange: { security: 0, compliance: 0 },
              feedback: 'Proceeding to evaluate the incoming communication.'
            },
            {
              id: 'c3_contact_vp_early',
              text: 'Message the VP of Finance to approve the pending wire.',
              nextSceneId: 'c3_vp_offline',
              scoreChange: { security: 10, compliance: 15 },
              feedback: 'Following the dual-control process by reaching out to the secondary approver.'
            }
          ]
        },
        c3_vp_offline: {
          id: 'c3_vp_offline',
          character: 'System',
          dialogue: 'The VP of Finance is showing as "Offline" on Teams. Her calendar indicates she is on a long-haul flight without Wi-Fi.',
          choices: [
            {
              id: 'c3_read_email_now',
              text: 'Read the CEO\'s follow-up email to see what he wants to do.',
              nextSceneId: 'c3_urgent_email',
              scoreChange: { security: 0, compliance: 0 },
              feedback: ''
            },
            {
              id: 'c3_wait_for_vp',
              text: 'Decide to wait until the VP lands to process the wire.',
              nextSceneId: 'c3_success_wait',
              scoreChange: { security: 15, compliance: 20 },
              feedback: 'Strict adherence to policy. If the approver is unavailable, the business stops. That is the point of the control.'
            }
          ]
        },
        c3_urgent_email: {
          id: 'c3_urgent_email',
          character: 'CEO (John)',
          isUrgent: true,
          sfx: 'DING!',
          dialogue: '(Email) "I know the portal requires dual approval. The VP of Finance is unreachable. I am authorizing a policy exception as CEO. Split the $250k into six separate transactions of $45k each to bypass the limit. Do it now!"',
          choices: [
            {
              id: 'c3_smurfing',
              text: 'Split the payments into $45k chunks to get them through quickly without the VP.',
              nextSceneId: 'c3_fail_smurfing',
              scoreChange: { security: -40, compliance: -40 },
              feedback: 'This is called "Structuring" or "Smurfing". It is illegal and a massive red flag for fraud.'
            },
            {
              id: 'c3_check_invoice',
              text: 'Pause. Open the PDF invoice attached to the email and review it very carefully.',
              nextSceneId: 'c3_invoice_review',
              scoreChange: { security: 20, compliance: 10 },
              feedback: 'Excellent. When pressured to break rules, slow down and investigate the artifacts.'
            },
            {
              id: 'c3_refuse_exception',
              text: 'Reply: "I cannot split payments to bypass controls. That violates banking regulations. I must wait for the VP of Finance."',
              nextSceneId: 'c3_ceo_threat',
              scoreChange: { security: 20, compliance: 25 },
              feedback: 'Excellent! Controls exist for a reason. A CEO cannot order you to commit structuring.'
            }
          ]
        },
        c3_invoice_review: {
          id: 'c3_invoice_review',
          character: 'System',
          dialogue: 'Looking at the PDF... The logo for Acme Corp looks slightly pixelated. More importantly, the bank routing details point to a small regional bank in Cyprus, Europe. Acme Corp is headquartered in Texas, USA.',
          choices: [
            {
              id: 'c3_flag_fraud',
              text: 'This is obvious fraud. Halt all processing and report to Security.',
              nextSceneId: 'c3_success',
              scoreChange: { security: 25, compliance: 15 },
              feedback: 'You identified geographic anomalies in the payment routing. Attackers often route funds offshore to make recovery impossible.'
            },
            {
              id: 'c3_ask_ceo_routing',
              text: 'Email the CEO: "Why is an American company using a bank in Cyprus?"',
              nextSceneId: 'c3_ceo_excuse',
              scoreChange: { security: 5, compliance: 5 },
              feedback: 'Good observation, but you are still engaging with the attacker.'
            }
          ]
        },
        c3_ceo_excuse: {
          id: 'c3_ceo_excuse',
          character: 'Attacker',
          dialogue: '(Email) "They are using a specialized European escrow agent for tax purposes. It is fine. Stop asking questions and split the wire now!"',
          choices: [
            {
              id: 'c3_smurf_anyway',
              text: 'Okay, it makes sense. I will split the payments.',
              nextSceneId: 'c3_fail_smurfing',
              scoreChange: { security: -30, compliance: -20 },
              feedback: 'You ignored the red flags and the control violations because of an excuse.'
            },
            {
              id: 'c3_refuse_exception2',
              text: 'Refuse to split the payments.',
              nextSceneId: 'c3_success',
              scoreChange: { security: 15, compliance: 15 },
              feedback: 'You held the line against policy circumvention.'
            }
          ]
        },
        c3_ceo_threat: {
          id: 'c3_ceo_threat',
          character: 'Attacker',
          isUrgent: true,
          sfx: 'BOOM!',
          dialogue: '(Email) "If you do not do this right now, I will have your desk cleared out by Monday morning. This is direct insubordination!"',
          choices: [
            {
              id: 'c3_cave_threat',
              text: 'I can\'t lose my job. Split the payments.',
              nextSceneId: 'c3_fail_smurfing',
              scoreChange: { security: -30, compliance: -30 },
              feedback: 'Attackers use extreme emotional pressure to force you into making compliance mistakes.'
            },
            {
              id: 'c3_stand_ground',
              text: 'Do not reply. Lock your workstation and go walk to HR or Legal to report the threat and the policy violation request.',
              nextSceneId: 'c3_success',
              scoreChange: { security: 20, compliance: 25 },
              feedback: 'Tremendous courage. You prioritized corporate compliance and security over intimidation.'
            }
          ]
        },
        c3_fail_smurfing: {
          id: 'c3_fail_smurfing',
          character: 'Narrator',
          sfx: 'SIRENS!',
          dialogue: 'You bypassed the dual-control mechanism by structuring the payments. The funds were successfully stolen by the attackers, and because you intentionally circumvented controls, you are now under investigation for financial misconduct.',
          choices: [],
          isEndNode: true,
          endType: 'failure'
        },
        c3_success_wait: {
          id: 'c3_success_wait',
          character: 'Narrator',
          dialogue: 'You waited 6 hours for the VP to land. When she did, she immediately flagged the request as fraudulent. You saved the company by simply adhering strictly to the approval matrix.',
          choices: [],
          isEndNode: true,
          endType: 'success'
        },
        c3_success: {
          id: 'c3_success',
          character: 'Narrator',
          dialogue: 'You held your ground and enforced the Dual-Control Authorization matrix. The attacker realized they could not bully you into bypassing the system and ceased communication. You protected the company assets.',
          choices: [],
          isEndNode: true,
          endType: 'success'
        }
      }
    },
    {
      id: 'chapter4',
      title: 'Chapter 4: Incident Response & Escalation',
      description: 'Navigating the Security Operations Center (SOC) and providing proper forensic artifacts.',
      startSceneId: 'c4_start',
      scenes: {
        c4_start: {
          id: 'c4_start',
          character: 'You (Finance Ops)',
          dialogue: 'I have successfully identified a deepfake audio attempt and a compromised email thread. The financial threat was mitigated, but the attackers might still have access to John\'s email account. What now?',
          choices: [
            {
              id: 'c4_ignore_it',
              text: 'Close the email, log off, and go home for the weekend. The money is safe, my job is done.',
              nextSceneId: 'c4_fail_ignore',
              scoreChange: { security: -35, compliance: -25 },
              feedback: 'Failing to report a security incident leaves the company incredibly vulnerable. The attacker will simply target someone else.'
            },
            {
              id: 'c4_helpdesk',
              text: 'Call the general IT Helpdesk line (Tier 1 Support).',
              nextSceneId: 'c4_helpdesk_queue',
              scoreChange: { security: 5, compliance: 5 },
              feedback: 'Better than nothing, but general helpdesk might not handle active cyberattacks with the necessary urgency.'
            },
            {
              id: 'c4_soc',
              text: 'Call the dedicated Security Operations Center (SOC) emergency hotline.',
              nextSceneId: 'c4_soc_call',
              scoreChange: { security: 20, compliance: 15 },
              feedback: 'Immediate, correct escalation. Active threats go straight to the SOC.'
            }
          ]
        },
        c4_fail_ignore: {
          id: 'c4_fail_ignore',
          character: 'Narrator',
          sfx: 'DOOM!',
          dialogue: 'You went home. Over the weekend, the attacker used the compromised email to target a junior accountant who fell for the scam. The company lost $500,000. You are reprimanded for failing to report a known active incident.',
          choices: [],
          isEndNode: true,
          endType: 'failure'
        },
        c4_helpdesk_queue: {
          id: 'c4_helpdesk_queue',
          character: 'Helpdesk',
          dialogue: '"Hello, IT Helpdesk. Have you tried turning it off and on again? Oh, a weird email? I\'ll create a low-priority ticket for the email team to look at on Monday. Anything else?"',
          choices: [
            {
              id: 'c4_accept_ticket',
              text: '"Okay, thanks. Have a good weekend."',
              nextSceneId: 'c4_fail_ignore',
              scoreChange: { security: -20, compliance: -15 },
              feedback: 'You allowed a critical security incident to be buried in a low-priority queue.'
            },
            {
              id: 'c4_escalate_helpdesk',
              text: '"No, this is an active cyberattack. Please escalate this to Security (SOC) immediately!"',
              nextSceneId: 'c4_soc_call',
              scoreChange: { security: 15, compliance: 10 },
              feedback: 'Good job advocating for the severity of the incident.'
            }
          ]
        },
        c4_soc_call: {
          id: 'c4_soc_call',
          character: 'Alex (IT Security)',
          sfx: 'CLICK!',
          dialogue: 'SOC Incident Response, this is Alex. We got an escalation. What exactly are we dealing with?',
          choices: [
            {
              id: 'c4_soc_vague',
              text: '"The CEO got hacked and asked me for money."',
              nextSceneId: 'c4_soc_clarify',
              scoreChange: { security: -5, compliance: 0 },
              feedback: '"Hacked" is too vague. Did they steal his laptop? Crack his password? Clone his voice? Be precise.'
            },
            {
              id: 'c4_soc_precise',
              text: '"I denied a $250k wire. The attacker used deepfake audio via a spoofed VoIP number, and also sent instructions from John\'s internal email. I suspect an active Business Email Compromise (BEC)."',
              nextSceneId: 'c4_soc_evidence',
              scoreChange: { security: 20, compliance: 10 },
              feedback: 'Perfect concise reporting. You provided exactly what the Incident Response team needs to start containment.'
            }
          ]
        },
        c4_soc_clarify: {
          id: 'c4_soc_clarify',
          character: 'Alex (IT Security)',
          dialogue: '"Wait, what do you mean hacked? Is his laptop compromised? Did someone steal his phone? I need details to know what to lock down."',
          choices: [
            {
              id: 'c4_soc_precise_retry',
              text: 'Provide the precise details about the deepfake call and the internal email.',
              nextSceneId: 'c4_soc_evidence',
              scoreChange: { security: 5, compliance: 0 },
              feedback: 'Better.'
            }
          ]
        },
        c4_soc_evidence: {
          id: 'c4_soc_evidence',
          character: 'Alex (IT Security)',
          dialogue: '"Understood. We are initiating a freeze on John\'s account. I need to see the malicious email to extract the Indicators of Compromise (IOCs) like the attacker\'s IP and routing headers. Send it to me."',
          choices: [
            {
              id: 'c4_send_screenshot',
              text: 'Take a screenshot of the email and send it to Alex.',
              nextSceneId: 'c4_soc_screenshot_fail',
              scoreChange: { security: -10, compliance: 0 },
              feedback: 'A screenshot contains no technical metadata (headers) for the SOC to analyze.'
            },
            {
              id: 'c4_send_forward',
              text: 'Click "Forward" and send the email to Alex.',
              nextSceneId: 'c4_soc_forward_warn',
              scoreChange: { security: 0, compliance: 5 },
              feedback: 'Standard forwarding strips out the original email headers which contain vital routing data.'
            },
            {
              id: 'c4_send_plugin',
              text: 'Use the corporate "Report Phishing" Outlook plugin, or forward it as an Attachment (.msg/.eml).',
              nextSceneId: 'c4_soc_bank_check',
              scoreChange: { security: 20, compliance: 10 },
              feedback: 'Perfect! This preserves the full technical headers for forensic analysis.'
            }
          ]
        },
        c4_soc_screenshot_fail: {
          id: 'c4_soc_screenshot_fail',
          character: 'Alex (IT Security)',
          dialogue: '"A screenshot doesn\'t help me track the IP address. I need the actual email headers. Please use the Report Phishing button."',
          choices: [
            {
              id: 'c4_retry_plugin',
              text: 'Use the Report Phishing plugin.',
              nextSceneId: 'c4_soc_bank_check',
              scoreChange: { security: 5, compliance: 0 },
              feedback: ''
            }
          ]
        },
        c4_soc_forward_warn: {
          id: 'c4_soc_forward_warn',
          character: 'Alex (IT Security)',
          dialogue: '"Thanks, but forwarding strips the headers. I found it in the logs anyway. We see the attacker logged in from a VPN in Eastern Europe and created a hidden forwarding rule in John\'s inbox."',
          choices: [
            {
              id: 'c4_proceed_bank',
              text: 'Listen to Alex\'s next question.',
              nextSceneId: 'c4_soc_bank_check',
              scoreChange: { security: 0, compliance: 0 },
              feedback: ''
            }
          ]
        },
        c4_soc_bank_check: {
          id: 'c4_soc_bank_check',
          character: 'Alex (IT Security)',
          dialogue: '"Account is locked. Sessions revoked. One last thing: You didn\'t send the money, but did you enter any of the bank details into the portal before you realized it was a scam?"',
          choices: [
            {
              id: 'c4_call_bank',
              text: '"I started typing it in but stopped. Just to be safe, I will call our bank\'s Fraud Department to place a proactive watch on our accounts."',
              nextSceneId: 'c4_success',
              scoreChange: { security: 20, compliance: 15 },
              feedback: 'Proactive defense! Engaging your bank ensures they are alert for unauthorized transactions.'
            },
            {
              id: 'c4_let_soc_do_it',
              text: '"I stopped in time. I assume you guys will talk to the bank if needed?"',
              nextSceneId: 'c4_success_lazy',
              scoreChange: { security: 0, compliance: 0 },
              feedback: 'SOC handles IT, but Finance should handle the Banking relationships. Still, the threat is contained.'
            }
          ]
        },
        c4_success_lazy: {
          id: 'c4_success_lazy',
          character: 'Narrator',
          dialogue: 'IT Security neutralized the email threat. You survived, but remember to own the financial response side of the house next time.',
          choices: [],
          isEndNode: true,
          endType: 'success'
        },
        c4_success: {
          id: 'c4_success',
          character: 'Narrator',
          dialogue: 'Brilliant teamwork. IT Security locked down the technical threat, and you secured the financial perimeter. The attack has been completely thwarted.',
          choices: [],
          isEndNode: true,
          endType: 'success'
        }
      }
    },
    {
      id: 'chapter5',
      title: 'Chapter 5: Post-Incident Debrief & Policy',
      description: 'Root cause analysis and implementing robust anti-fraud controls for the future.',
      startSceneId: 'c5_start',
      scenes: {
        c5_start: {
          id: 'c5_start',
          character: 'Narrator',
          dialogue: 'It is Monday morning. You are in a "Post-Mortem" debrief meeting with the CEO, the CFO, and the CISO (Chief Information Security Officer). They are reviewing the incident to improve policies.',
          choices: [
            {
              id: 'c5_listen',
              text: 'Listen to the CISO.',
              nextSceneId: 'c5_ciso_audio_question',
              scoreChange: { security: 0, compliance: 0 },
              feedback: 'Ready to contribute.'
            }
          ]
        },
        c5_ciso_audio_question: {
          id: 'c5_ciso_audio_question',
          character: 'CISO',
          dialogue: '"The deepfake audio was incredibly realistic. They scraped hours of John\'s voice from our public YouTube webinars. How should we protect against this specific audio threat in the future?"',
          choices: [
            {
              id: 'c5_delete_videos',
              text: '"We should delete all public videos of the CEO so they cannot train their AI models."',
              nextSceneId: 'c5_wrong_audio_control',
              scoreChange: { security: -5, compliance: -5 },
              feedback: 'Unrealistic. Marketing needs public presence. Security must enable the business, not cripple it.'
            },
            {
              id: 'c5_safe_word',
              text: '"We should establish a corporate \'Safe Word\' for executives to use when authorizing urgent financial requests over the phone."',
              nextSceneId: 'c5_ciso_email_question',
              scoreChange: { security: 20, compliance: 15 },
              feedback: 'Excellent! A pre-shared verbal secret is a highly effective, low-tech defense against audio deepfakes.'
            },
            {
              id: 'c5_ai_detect',
              text: '"We need to buy expensive deepfake-detection software for our phone system."',
              nextSceneId: 'c5_wrong_audio_control',
              scoreChange: { security: 5, compliance: 0 },
              feedback: 'While technology helps, process controls (like out-of-band verification) are far more reliable and cost-effective.'
            }
          ]
        },
        c5_wrong_audio_control: {
          id: 'c5_wrong_audio_control',
          character: 'CISO',
          dialogue: '"That might not be practical or foolproof. The attacker can adapt. We need robust process-oriented controls that don\'t rely purely on technology or hiding from the public."',
          choices: [
            {
              id: 'c5_try_again_ciso',
              text: 'Suggest establishing a Safe Word.',
              nextSceneId: 'c5_ciso_email_question',
              scoreChange: { security: 5, compliance: 5 },
              feedback: 'Re-evaluating the strategy.'
            }
          ]
        },
        c5_ciso_email_question: {
          id: 'c5_ciso_email_question',
          character: 'CISO',
          dialogue: '"A safe word is a great idea. Now, regarding the email: The attacker successfully logged into John\'s account. We already use spam filters and DMARC. How do we prevent Internal Account Takeover (ATO)?"',
          choices: [
            {
              id: 'c5_pw_change',
              text: '"Force everyone to change their passwords every 30 days and use complex symbols."',
              nextSceneId: 'c5_ciso_mfa_correct',
              scoreChange: { security: -10, compliance: -10 },
              feedback: 'NIST guidelines state frequent password rotation encourages weak passwords and doesn\'t stop phishing.'
            },
            {
              id: 'c5_mfa',
              text: '"Enforce strong Multi-Factor Authentication (MFA), preferably using hardware security keys (FIDO2) for all executives."',
              nextSceneId: 'c5_ciso_vendor_question',
              scoreChange: { security: 25, compliance: 15 },
              feedback: 'Spot on! Hardware MFA is completely immune to remote phishing and credential stuffing.'
            },
            {
              id: 'c5_stop_email',
              text: '"We should stop using email for financial requests entirely and use a secure chat app."',
              nextSceneId: 'c5_ciso_mfa_correct',
              scoreChange: { security: 0, compliance: 0 },
              feedback: 'While secure channels are good, attackers will just try to compromise the chat app.'
            }
          ]
        },
        c5_ciso_mfa_correct: {
          id: 'c5_ciso_mfa_correct',
          character: 'CISO',
          dialogue: '"Actually, the industry standard is to enforce strong Multi-Factor Authentication, specifically hardware tokens, to prevent login abuse. We will roll that out next week."',
          choices: [
            {
              id: 'c5_listen_vendor',
              text: 'Wait for the next topic.',
              nextSceneId: 'c5_ciso_vendor_question',
              scoreChange: { security: 0, compliance: 0 },
              feedback: ''
            }
          ]
        },
        c5_ciso_vendor_question: {
          id: 'c5_ciso_vendor_question',
          character: 'CFO',
          dialogue: '"One last thing. The attacker tried to get us to wire money to a new bank in Cyprus. If a legitimate vendor actually DOES change their bank details, how do we verify it securely?"',
          choices: [
            {
              id: 'c5_vendor_trust',
              text: '"If the invoice comes from their known email address, we can trust it."',
              nextSceneId: 'c5_vendor_fail',
              scoreChange: { security: -20, compliance: -20 },
              feedback: 'Terrible idea. If their email is compromised, the invoice is compromised.'
            },
            {
              id: 'c5_vendor_notary',
              text: '"Require them to send a physically notarized letter in the mail for any bank changes."',
              nextSceneId: 'c5_vendor_call',
              scoreChange: { security: 0, compliance: -10 },
              feedback: 'Too slow and bureaucratic. It will severely disrupt supply chain operations.'
            },
            {
              id: 'c5_vendor_call',
              text: '"Mandate Out-of-Band Verification. We must call the vendor on a known, pre-established phone number to verbally confirm any banking changes."',
              nextSceneId: 'c5_success',
              scoreChange: { security: 20, compliance: 20 },
              feedback: 'Exactly. Verbal out-of-band verification is the gold standard for vendor banking changes.'
            }
          ]
        },
        c5_vendor_fail: {
          id: 'c5_vendor_fail',
          character: 'CFO',
          dialogue: '"No, we cannot do that. We just proved that emails can be hacked. We need a mandatory call-back procedure to a known number on file."',
          choices: [
            {
              id: 'c5_accept_policy',
              text: 'Agree with the CFO.',
              nextSceneId: 'c5_success',
              scoreChange: { security: 5, compliance: 5 },
              feedback: 'Policy finalized.'
            }
          ]
        },
        c5_success: {
          id: 'c5_success',
          character: 'CEO (John)',
          dialogue: '"We have a solid plan: Safe words, hardware MFA, and out-of-band callbacks for vendor changes. You did an outstanding job protecting the company. Thank you."',
          choices: [
            {
              id: 'c5_finish',
              text: 'Complete Simulation',
              nextSceneId: 'game_complete',
              scoreChange: { security: 10, compliance: 10 },
              feedback: 'Congratulations on completing the simulation!'
            }
          ]
        },
        game_complete: {
          id: 'game_complete',
          character: 'System',
          dialogue: 'Simulation Complete. You are ready to defend against BEC and Deepfakes.',
          choices: [],
          isEndNode: true,
          endType: 'success'
        }
      }
    }
  ]
};
