import { Course } from '../types';

export const courseData: Course = {
  title: "Digital Guardians: EU AI Act Protocol",
  description: "A comprehensive 45-minute simulation covering the EU AI Act in deep detail. Join Lex (The Compliance Enforcer) and Nova (The AI Developer) as they navigate the complexities of the new regulation.",
  chapters: [
    {
      id: "ch1",
      title: "Chapter 1: The Awakening (Scope & Roles)",
      scenes: [
        {
          id: "c1_s1",
          character: "Narrator",
          title: "A New Era Begins",
          content: [
            "Welcome to the year 2026. The European Union has fully implemented the AI Act (Regulation (EU) 2024/1689), laying down harmonised rules on artificial intelligence.",
            "This isn't just another tech policy. It's the world's first comprehensive legal framework for AI, designed to ensure AI systems are safe, transparent, traceable, non-discriminatory, and environmentally friendly.",
            "Meet Nova, a brilliant AI developer working on cutting-edge models, and Lex, a rigorous legal enforcer tasked with ensuring the digital world remains human-centric."
          ]
        },
        {
          id: "c1_s2",
          character: "Lex",
          content: [
            "Listen up, Nova! Before you write another line of code, we need to understand if your software even falls under the AI Act. Not every algorithm is an 'AI System'.",
            "According to Article 3(1), an 'AI system' is a machine-based system designed to operate with varying levels of autonomy. It may exhibit adaptiveness after deployment and infers, from the input it receives, how to generate outputs such as predictions, content, recommendations, or decisions that can influence physical or virtual environments.",
            "If it's just a traditional rules-based software script without the capability to 'infer', it's outside the scope of this Regulation."
          ],
          articleReference: "Article 3(1) and Recital 12"
        },
        {
          id: "c1_s3",
          character: "Nova",
          content: [
            "Okay, so my new neural network that predicts market trends based on unstructured data definitely infers outputs and adapts. It's an AI system.",
            "But wait, I'm just the developer. If I sell this to a bank, who is responsible for the legal compliance? Me, or the bank?"
          ],
          question: "Who bears the primary responsibility for ensuring the AI system complies with the AI Act before it hits the market?",
          choices: [
            {
              id: "c1_s3_a",
              text: "The Deployer (the bank using the system).",
              isCorrect: false,
              feedback: "Incorrect. While the deployer has obligations (like ensuring human oversight and monitoring use), the primary responsibility for conformity assessment and compliance lies elsewhere."
            },
            {
              id: "c1_s3_b",
              text: "The Provider (the entity developing and placing the system on the market).",
              isCorrect: true,
              feedback: "Correct! Under Article 3(3), the 'provider' is the natural or legal person who develops an AI system and places it on the market or puts it into service under its own name or trademark. They bear the heaviest compliance burden."
            },
            {
              id: "c1_s3_c",
              text: "The European AI Office.",
              isCorrect: false,
              feedback: "Incorrect. The AI Office oversees the enforcement of the act, especially for General-Purpose AI models, but the provider must ensure the system itself is compliant."
            }
          ]
        },
        {
          id: "c1_s4",
          character: "Narrator",
          title: "The Value Chain",
          content: [
            "The AI Act distinguishes between several roles: Providers, Deployers, Importers, and Distributors.",
            "Providers develop the system. Deployers use it under their authority in a professional context. Importers and Distributors ensure that systems entering the EU market have the correct CE marking and documentation.",
            "Remember: If a Deployer modifies the intended purpose of a high-risk AI system or puts their own trademark on it, they legally become the Provider (Article 25)!"
          ],
          articleReference: "Articles 3, 25, 26"
        },
        {
          id: "c1_s5",
          character: "Nova",
          content: [
            "What if I'm located outside the EU? Say, I'm a developer in the US, but a French company uses my AI system and the outputs affect EU citizens?"
          ],
          question: "Does the AI Act apply to providers established outside the EU?",
          choices: [
            {
              id: "c1_s5_a",
              text: "No, EU laws only apply to EU companies.",
              isCorrect: false,
              feedback: "Incorrect. The AI Act has extraterritorial reach to prevent circumvention."
            },
            {
              id: "c1_s5_b",
              text: "Yes, if the output produced by the AI system is used in the Union.",
              isCorrect: true,
              feedback: "Correct! Article 2(1)(c) explicitly states the regulation applies to providers and deployers outside the EU where the output produced by the system is used in the Union."
            }
          ]
        }
      ]
    },
    {
      id: "ch2",
      title: "Chapter 2: The Forbidden Zone (Prohibited Practices)",
      scenes: [
        {
          id: "c2_s1",
          character: "Lex",
          title: "Unacceptable Risk",
          content: [
            "The AI Act follows a risk-based approach. The higher the risk, the stricter the rules.",
            "At the very top of the pyramid is Title II, Article 5: Prohibited AI Practices. These are AI systems whose use is considered unacceptable because they contravene Union values, fundamental rights, and human dignity.",
            "If you build these, Nova, you face fines up to 35,000,000 EUR or 7% of total worldwide annual turnover!"
          ],
          articleReference: "Article 5, Article 99(3)"
        },
        {
          id: "c2_s2",
          character: "Nova",
          content: [
            "Whoa, 35 Million?! Okay, I need to know exactly what is banned. I was thinking of building an AI that analyzes employees' facial expressions through their webcams to determine if they are happy, stressed, or angry, to help HR 'optimize' morale."
          ],
          question: "Is Nova's emotion-recognition AI for the workplace allowed under the AI Act?",
          choices: [
            {
              id: "c2_s2_a",
              text: "Yes, as long as employees give explicit consent.",
              isCorrect: false,
              feedback: "Incorrect. Consent does not override the absolute prohibition in this context."
            },
            {
              id: "c2_s2_b",
              text: "No, it is strictly prohibited.",
              isCorrect: true,
              feedback: "Correct! Article 5(1)(f) explicitly prohibits the use of AI systems to infer emotions of a natural person in the areas of workplace and education institutions, except for medical or safety reasons."
            },
            {
              id: "c2_s2_c",
              text: "Yes, but only if the AI is classified as High-Risk.",
              isCorrect: false,
              feedback: "Incorrect. Emotion recognition in the workplace/education is outright banned, not just classified as High-Risk."
            }
          ]
        },
        {
          id: "c2_s3",
          character: "Lex",
          content: [
            "Exactly. Other prohibited practices include:",
            "1. Subliminal, manipulative, or deceptive techniques that distort behavior causing harm.",
            "2. Exploiting vulnerabilities of a specific group (age, disability, social/economic situation).",
            "3. Social scoring based on social behavior or personality traits leading to detrimental treatment.",
            "4. Untargeted scraping of facial images from the internet or CCTV to build facial recognition databases."
          ],
          articleReference: "Article 5(1)"
        },
        {
          id: "c2_s4",
          character: "Nova",
          content: [
            "What about real-time remote biometric identification in publicly accessible spaces? Like facial recognition cameras on the streets for police use?"
          ],
          question: "Is 'real-time' remote biometric identification in public spaces for law enforcement entirely banned?",
          choices: [
            {
              id: "c2_s4_a",
              text: "Yes, without any exceptions.",
              isCorrect: false,
              feedback: "Incorrect. There are very narrow, exhaustively listed exceptions."
            },
            {
              id: "c2_s4_b",
              text: "It is banned, EXCEPT for strictly necessary situations like searching for missing children or preventing an imminent terrorist attack.",
              isCorrect: true,
              feedback: "Correct! Article 5(1)(h) prohibits it, but allows exceptions for targeted searches of victims (abduction/trafficking), prevention of imminent threat to life/terrorist attacks, and identifying suspects of serious criminal offences. It requires prior judicial authorisation."
            }
          ]
        },
        {
          id: "c2_s5",
          character: "Nova",
          content: [
            "I see. So 'Predictive Policing' - judging someone's likelihood to commit a crime purely based on their personality traits or profiling without human assessment - is that allowed?"
          ],
          question: "Is AI-based predictive policing allowed?",
          choices: [
            {
              id: "c2_s5_a",
              text: "No, making risk assessments to predict if a natural person will commit a crime based solely on profiling or personality traits is prohibited.",
              isCorrect: true,
              feedback: "Correct! Article 5(1)(d) bans this practice entirely, as it violates the presumption of innocence and human dignity."
            },
            {
              id: "c2_s5_b",
              text: "Yes, it is allowed if the data is accurate.",
              isCorrect: false,
              feedback: "Incorrect. It is expressly prohibited under Article 5."
            }
          ]
        }
      ]
    },
    {
      id: "ch3",
      title: "Chapter 3: The High-Risk Gauntlet",
      scenes: [
        {
          id: "c3_s1",
          character: "Narrator",
          title: "Navigating High-Risk",
          content: [
            "Moving down the pyramid, we reach High-Risk AI Systems. These systems are permitted, but subject to intense regulatory obligations before they hit the market.",
            "According to Article 6, an AI system is high-risk if it is a safety component of a product covered by specific EU legislation (like medical devices or machinery), OR if it falls under Annex III."
          ]
        },
        {
          id: "c3_s2",
          character: "Nova",
          content: [
            "Annex III? What kind of use-cases are in there? I'm building an AI that automatically filters and ranks resumes for job openings. Is that high-risk?"
          ],
          question: "Does an AI system used for recruitment and sorting job applications fall under High-Risk?",
          choices: [
            {
              id: "c3_s2_a",
              text: "No, it's just administrative software.",
              isCorrect: false,
              feedback: "Incorrect. Annex III specifically lists this."
            },
            {
              id: "c3_s2_b",
              text: "Yes, it is classified as High-Risk.",
              isCorrect: true,
              feedback: "Correct! Annex III, point 4(a) classifies AI systems intended to be used for recruitment or selection of natural persons (to analyse and filter job applications) as High-Risk. They deeply impact a person's livelihood and run a high risk of perpetuating bias."
            }
          ]
        },
        {
          id: "c3_s3",
          character: "Lex",
          content: [
            "Other Annex III high-risk areas include:",
            "- Biometrics (remote identification not prohibited by Article 5).",
            "- Critical infrastructure (management of water, gas, electricity).",
            "- Education and vocational training (determining admission or evaluating learning outcomes).",
            "- Essential private/public services (evaluating creditworthiness, life/health insurance pricing).",
            "- Law enforcement, Migration, Asylum, and Administration of Justice."
          ],
          articleReference: "Annex III"
        },
        {
          id: "c3_s4",
          character: "Nova",
          content: [
            "Okay, so my CV-sorting AI is High-Risk. What exactly do I have to do to legally launch it? Just write a manual?"
          ],
          question: "Which of the following is NOT a mandatory requirement for High-Risk AI Systems under Chapter III, Section 2?",
          choices: [
            {
              id: "c3_s4_a",
              text: "Establishing a continuous Risk Management System.",
              isCorrect: false,
              feedback: "Incorrect. Article 9 mandates a continuous, iterative Risk Management System throughout the AI's lifecycle."
            },
            {
              id: "c3_s4_b",
              text: "Ensuring High Quality Data and Data Governance.",
              isCorrect: false,
              feedback: "Incorrect. Article 10 requires training data to be relevant, representative, free of errors, and complete to prevent bias."
            },
            {
              id: "c3_s4_c",
              text: "Making the source code entirely open-source and free to the public.",
              isCorrect: true,
              feedback: "Correct! The AI Act does NOT require you to open-source your code. However, you MUST have Technical Documentation (Art 11), Record-keeping/Logs (Art 12), Transparency to deployers (Art 13), Human Oversight (Art 14), and Accuracy/Cybersecurity (Art 15)."
            },
            {
              id: "c3_s4_d",
              text: "Designing it to allow for effective Human Oversight.",
              isCorrect: false,
              feedback: "Incorrect. Article 14 specifically requires AI systems to be designed so that natural persons can oversee their functioning to prevent risks."
            }
          ]
        },
        {
          id: "c3_s5",
          character: "Lex",
          content: [
            "If your CV-sorter fails any of these requirements and discriminates against candidates, the fines can reach up to 15,000,000 EUR or 3% of your worldwide turnover. Furthermore, deployers (employers) have to perform a Fundamental Rights Impact Assessment before using it!",
            "You must also register the system in the EU Database, and affix a CE marking to prove conformity."
          ],
          articleReference: "Articles 27, 48, 49, 99(4)"
        },
        {
          id: "c3_s6",
          character: "Nova",
          content: [
            "Fundamental Rights Impact Assessment? Is that for me, the Provider?"
          ],
          question: "Who is responsible for conducting the Fundamental Rights Impact Assessment (FRIA) for a High-Risk AI system used in essential public services?",
          choices: [
            {
              id: "c3_s6_a",
              text: "The Provider.",
              isCorrect: false,
              feedback: "Incorrect. The provider does Conformity Assessment and Technical Documentation."
            },
            {
              id: "c3_s6_b",
              text: "The Deployer.",
              isCorrect: true,
              feedback: "Correct! Under Article 27, Deployers that are public bodies or providing essential public services must conduct a FRIA before deploying the system."
            }
          ]
        }
      ]
    },
    {
      id: "ch4",
      title: "Chapter 4: The General-Purpose AI Nexus (GPAI)",
      scenes: [
        {
          id: "c4_s1",
          character: "Nova",
          title: "The Rise of Foundation Models",
          content: [
            "I'm also training a massive large language model (LLM). It's a General-Purpose AI (GPAI) model. It can write code, generate poetry, answer legal questions, and translate languages.",
            "Does the AI Act regulate the model itself, even if I haven't built it into a specific 'system' yet?"
          ]
        },
        {
          id: "c4_s2",
          character: "Lex",
          content: [
            "Yes! Chapter V of the AI Act introduces rules specifically for General-Purpose AI Models. Because these models are so powerful and form the base of many downstream applications, providers have special obligations.",
            "All GPAI providers must draw up technical documentation, provide instructions to downstream developers, establish a policy to respect EU copyright law, and publish a summary of the content used for training."
          ],
          articleReference: "Article 53"
        },
        {
          id: "c4_s3",
          character: "Nova",
          content: [
            "My LLM is huge. I'm training it on a massive supercomputer cluster. Is there a point where the rules get even stricter for me?"
          ],
          question: "When is a General-Purpose AI Model classified as having a 'Systemic Risk'?",
          choices: [
            {
              id: "c4_s3_a",
              text: "When it generates deepfakes.",
              isCorrect: false,
              feedback: "Incorrect. Deepfakes trigger transparency rules, but systemic risk is based on model capabilities."
            },
            {
              id: "c4_s3_b",
              text: "When the cumulative amount of computation used for its training is greater than 10^25 floating point operations (FLOPS).",
              isCorrect: true,
              feedback: "Correct! Article 51(2) sets a presumption of systemic risk for models trained using > 10^25 FLOPS. These 'Systemic Risk' models face extra rules."
            },
            {
              id: "c4_s3_c",
              text: "Only when the European Commission manually declares it dangerous.",
              isCorrect: false,
              feedback: "Incorrect. While the Commission can designate models, the primary automatic trigger is the compute threshold (> 10^25 FLOPS)."
            }
          ]
        },
        {
          id: "c4_s4",
          character: "Lex",
          content: [
            "If your model hits that systemic risk threshold, you must perform model evaluations, conduct adversarial testing (red-teaming), track and report serious incidents, and ensure high levels of cybersecurity.",
            "The AI Office at the European Commission is exclusively responsible for supervising and enforcing these GPAI rules."
          ],
          articleReference: "Article 55, Article 88"
        },
        {
          id: "c4_s5",
          character: "Nova",
          content: [
            "What if I release my GPAI model as open-source? Like, completely free and open weights?"
          ],
          question: "Are open-source GPAI models exempt from all obligations?",
          choices: [
            {
              id: "c4_s5_a",
              text: "Yes, completely exempt.",
              isCorrect: false,
              feedback: "Incorrect. They still have some obligations, especially regarding copyright."
            },
            {
              id: "c4_s5_b",
              text: "No, they are subject to transparency obligations unless they present a systemic risk, in which case all rules apply.",
              isCorrect: true,
              feedback: "Correct! Open-source GPAI models are exempt from some technical documentation rules IF they don't pose a systemic risk. However, they MUST still respect copyright law and publish a training data summary. If they DO pose systemic risk, NO exemptions apply."
            }
          ]
        }
      ]
    },
    {
      id: "ch5",
      title: "Chapter 5: Transparency, Sandboxes, & The Future",
      scenes: [
        {
          id: "c5_s1",
          character: "Narrator",
          title: "Transparency in Everyday Life",
          content: [
            "What about AI systems that aren't high-risk, but interact directly with humans?",
            "Article 50 lays out transparency obligations. If you interact with an AI (like a chatbot), you must be informed of that fact. If AI generates synthetic audio/video (Deepfakes), it must be clearly labeled as artificially generated."
          ]
        },
        {
          id: "c5_s2",
          character: "Nova",
          content: [
            "This is a lot of regulation. As a startup, how am I supposed to test my innovative ideas without accidentally breaking the law and getting fined millions?"
          ]
        },
        {
          id: "c5_s3",
          character: "Lex",
          content: [
            "The EU thought of that. To promote innovation, Member States must establish 'AI Regulatory Sandboxes'.",
            "These provide a controlled environment to develop, train, test, and validate innovative AI systems for a limited time under regulatory supervision before placing them on the market. SMEs and startups get priority access and free participation!"
          ],
          articleReference: "Article 57, Article 62"
        },
        {
          id: "c5_s4",
          character: "Narrator",
          title: "Final Assessment",
          content: [
            "You've navigated the complexities of the EU AI Act. You understand the risk tiers, the prohibited practices, the heavy burden of high-risk compliance, the new rules for GPAI, and the safety nets for innovation."
          ],
          question: "Which of the following summaries best captures the core philosophy of the EU AI Act?",
          choices: [
            {
              id: "c5_s4_a",
              text: "A blanket ban on all artificial intelligence within the European Union.",
              isCorrect: false,
              feedback: "Incorrect. The Act aims to promote the uptake of human-centric AI."
            },
            {
              id: "c5_s4_b",
              text: "A risk-based approach that bans unacceptable risks, strictly regulates high-risk uses, and demands transparency for general-purpose and interactive AI, while fostering innovation.",
              isCorrect: true,
              feedback: "Correct! The EU AI Act balances a high level of protection for health, safety, and fundamental rights with measures to support innovation like sandboxes."
            }
          ]
        },
        {
          id: "c5_s5",
          character: "Lex",
          content: [
            "Congratulations. You are now prepared to build and deploy AI systems that respect fundamental human rights and the rule of law. The future is in your hands."
          ]
        }
      ]
    }
  ]
};
