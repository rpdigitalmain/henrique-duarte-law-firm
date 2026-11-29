import { site } from '../../app/config/site.js'

export const home = {
  features: [
    {
      title: "Direct communication",
      icon: "conversation",
      description: "You’ll speak with me from the first meeting through follow-up.",
    },
    {
      title: "Read through documents together",
      icon: "document",
      description: "We lay the document on the table and go over the parts you have questions about.",
    },
    {
      title: "Next steps in writing",
      icon: "steps",
      description: "You’ll leave with a summary of what we discussed and what still needs attention.",
    },
  ],
  about: {
    label: "About me",
    title: "I learned to start by listening.",
    paragraphs: [
      `I’m ${site.name}, a lawyer from ${site.region}. I grew up around the notebooks my mother used to track her sewing orders.`,
      "That’s where I saw how much it helps to write down what people agree on. I bring that habit to my consultations today.",
      "I mainly work on family matters and contracts for small businesses.",
    ],
  },
  background: {
    label: "My background",
    title: "Three chapters in my career",
    intro: "A few choices along the way shaped how I work today.",
    chapters: [
      {
        title: "The sewing notebook",
        label: "Early influences",
        description: "Watching my mother manage her orders taught me the value of a clear agreement.",
      },
      {
        title: "Learning to listen",
        label: "Education",
        description: "In law school, I especially enjoyed listening to people’s accounts and putting the facts in order.",
      },
      {
        title: "Opening my own practice",
        label: "Today",
        description: "I set aside time to review documents with the people who need to make a decision.",
      },
    ],
  },
  services: {
    label: "Services",
    title: "How I can help",
    intro: "I work on family matters, contracts, and preparing agreements.",
    action: "Learn more",
  },
  consultations: {
    label: "Consultations",
    title: "How I work",
    stats: [
      {
        label: "point of contact",
        value: 1,
      },
      {
        label: "consultation formats",
        value: 2,
      },
      {
        label: "practice areas",
        value: 3,
      },
    ],
  },
  process: {
    label: "What to expect",
    title: "From your first question to a plan",
    intro: "Every matter moves at its own pace. These are the steps I usually suggest.",
  },
  tools: {
    label: "In practice",
    title: "What we use during consultations",
    intro: "These simple tools help us keep track of what matters between meetings.",
  },
}

export const carousel = {
  label: "Featured slides",
  buttonLabel: (number) => `Show slide ${number}`,
}

export const slides = [
  {
    label: "My background",
    title: `I’m ${site.name}. Let’s start with your story.`,
    description: "I help families and independent professionals work through decisions, documents, and agreements.",
    action: "Learn about my practice",
    to: "/about",
  },
  {
    label: "Practice areas",
    title: "What should you agree on before signing?",
    description: "Deadlines, payments, and responsibilities are easier to discuss when they’re in writing.",
    action: "Explore my services",
    to: "/services",
  },
  {
    label: `${site.name} · ${site.practice}`,
    title: "Let’s talk before you decide.",
    description: "I help you understand what’s at stake when your family circumstances change or you’re about to sign an important document.",
    action: "Get in touch",
    to: "/#contact",
  },
]

export const scenarios = {
  label: 'Example scenarios',
  title: 'Questions that come up in everyday life',
  groups: [
    [
      { label: 'Parenting arrangements', title: 'School holidays', description: 'How can we split the school holidays when our work schedules change?' },
      { label: 'Service agreements', title: 'Project scope', description: 'My client asked for an extra deliverable. How should we document the change?' },
      { label: 'Contract', title: 'Before signing', description: 'I received two versions of the document. Where should I start comparing them?' },
    ],
    [
      { label: 'Family logistics', title: 'Weekly schedule', description: 'We moved to a new neighborhood and need to rethink when we pick up the children.' },
      { label: 'Negotiation', title: 'Payment dates', description: 'Can I suggest a different payment schedule and keep a record of the response?' },
    ],
  ],
}
