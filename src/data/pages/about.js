import { site } from '../site/site.js'

export const about = {
  hero: {
    label: "About me",
    title: `I’m ${site.name}, based in ${site.city}.`,
    intro: "My story starts with sewing, notebooks, and a preference for talking things through around a table.",
  },
  story: {
    label: "My story",
    title: "Before the contracts, there were notebooks.",
    paragraphs: [
      "My mother wrote every sewing order in a blue notebook. Alongside the measurements, she recorded the fitting date and what the customer still needed to decide.",
      "In law school, I recognized the same need to keep a conversation organized and hold on to the details.",
      "Today I divide my time between family matters and contracts for independent professionals. I like reading through documents together and hearing which parts give people pause.",
      "At the end of each meeting, I return to that notebook habit and write down what we decided.",
    ],
  },
  principleSymbol: "◇",
  principles: [
    {
      title: "Time to listen",
      description: "Before we open the documents, I want to hear your side of the story.",
    },
    {
      title: "Plain language",
      description: "If a legal term is unclear, we stop to explain it.",
    },
    {
      title: "A written record",
      description: "I end each conversation with a summary you can read at your own pace.",
    },
  ],
  tools: {
    label: "Tools",
    title: "What I bring to the table",
    intro: "The materials depend on the matter. These are the ones I use most often.",
  },
}
