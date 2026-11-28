import { site } from '../../app/config/site.js'

export const faq = [
  { question: "What happens in the first conversation?", answer: "I start by listening to what brought you here. Then we sort through your questions and decide whether it makes sense to schedule a consultation." },
  { question: "Can we meet by video?", answer: "Yes. When you book, we can choose the format that works best for you." },
  { question: "Who will handle my consultation?", answer: "I lead the consultations myself and follow up on the next steps we agree on." },
  { question: "How will I know what it costs?", answer: "Once I understand what you need, I’ll prepare a proposal explaining what’s included, the stages of the work, and the payment terms." },
  { question: "Do I need to gather all the documents first?", answer: "Start with what you already have. During the conversation, we’ll work out what else you need." },
  { question: "Where is your office?", answer: `My office is in ${site.city}. I also set aside time for video consultations.` },
  { question: "Can I have a contract reviewed before I sign?", answer: "Yes. We’ll read the version you received and note what you’d like to clarify or negotiate." },
  { question: "How should I prepare to discuss parenting arrangements?", answer: "Bring your current schedule and examples of issues that come up, such as holidays, pickup times, or last-minute changes." },
  { question: "Will I get a summary?", answer: "Yes. After the meeting, I’ll summarize what we discussed and who is responsible for each next step." },
  { question: "How long will the work take?", answer: "We’ll estimate a timeline once we know the steps involved and which decisions depend on other people." },
  { question: "What if my situation changes?", answer: "We can revisit the plan in light of what’s changed. That could mean discussing a new routine or a different proposal." },
  { question: "How do I make an appointment?", answer: "The Contact page shows how to request an appointment. This is a fictional profile, and the form is for demonstration purposes." },
]

export const faqLabel = 'Frequently asked questions'

export const faqPage = {
  hero: {
    label: "Before your consultation",
    title: "Questions before your first consultation",
    intro: "I’ve gathered common questions about how consultations work, which documents to bring, and how to prepare.",
  },
}
