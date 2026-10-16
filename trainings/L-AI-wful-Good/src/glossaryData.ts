export interface GlossaryTerm {
  term: string;
  definition: string;
}

export const glossaryTerms: GlossaryTerm[] = [
  {
    term: "AI System",
    definition: "A machine-based system designed to operate with varying levels of autonomy that can generate outputs such as predictions, content, recommendations, or decisions that can influence physical or virtual environments."
  },
  {
    term: "Unacceptable Risk",
    definition: "AI systems that pose a threat to people's fundamental rights and are strictly prohibited (e.g., social scoring systems, certain types of biometric categorization, and manipulative dark patterns)."
  },
  {
    term: "High-Risk AI",
    definition: "AI systems with the potential to adversely affect health, safety, or fundamental rights. They must undergo strict conformity assessments, continuous risk management, and human oversight (Human-in-the-loop) before being placed on the market."
  },
  {
    term: "Limited Risk",
    definition: "Systems subject to transparency obligations to prevent situations where users might be manipulated (e.g., chatbots, deepfakes, emotion recognition systems)."
  },
  {
    term: "Minimal/Low Risk",
    definition: "AI systems in this category (e.g., spam filters or AI in video games) can be freely developed and used without additional legally binding obligations."
  },
  {
    term: "Transparency Obligations",
    definition: "The obligation to explicitly inform users when they are interacting with a machine (e.g., chatbot or deepfake)."
  },
  {
    term: "CE Mark",
    definition: "A mark affixed to a High-Risk AI system before it is placed on the market within the European Union, to prove it conforms to regulatory requirements."
  },
  {
    term: "Human Oversight",
    definition: "The requirement that human control must be present during the design and use of high-risk AI systems to minimize system errors and prevent harm to human health or fundamental rights."
  }
];
