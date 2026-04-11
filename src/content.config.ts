import { defineCollection, z } from "astro:content";

const event = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    eyebrow: z.string(),
    subtitle: z.string(),
    description: z.string(),
    dateLabel: z.string(),
    location: z.string(),
    eligibility: z.string(),
    organizer: z.string(),
    registrationStatus: z.string(),
    countdown: z.object({
      label: z.string(),
      target: z.string(),
      note: z.string()
    }),
    registerAction: z.object({
      label: z.string(),
      href: z.string()
    }),
    primaryAction: z.object({
      label: z.string(),
      href: z.string()
    }),
    secondaryAction: z.object({
      label: z.string(),
      href: z.string()
    }),
    heroStats: z.array(
      z.object({
        value: z.string(),
        label: z.string()
      })
    ),
    highlights: z.array(
      z.object({
        title: z.string(),
        description: z.string()
      })
    ),
    agenda: z.array(
      z.object({
        time: z.string(),
        title: z.string(),
        description: z.string()
      })
    ),
    essentials: z.array(
      z.object({
        label: z.string(),
        value: z.string()
      })
    ),
    whatToBring: z.array(z.string()),
    partners: z.array(z.string())
  })
});

const faq = defineCollection({
  type: "content",
  schema: z.object({
    order: z.number(),
    question: z.string()
  })
});

const testimonials = defineCollection({
  type: "content",
  schema: z.object({
    order: z.number(),
    author: z.string(),
    program: z.string()
  })
});

export const collections = {
  event,
  faq,
  testimonials
};
