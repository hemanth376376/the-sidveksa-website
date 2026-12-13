import { z } from 'zod';
export const schemas = {
  pages: {
    home: z.object({
      "hero": z.object({
        "badge": z.string(),
        "headline": z.string(),
        "subheadline": z.string(),
        "body": z.string(),
        "ctaPrimary": z.string(),
        "ctaSecondary": z.string()
      }),
      "about": z.object({
        "heading": z.string(),
        "paragraphs": z.array(z.object({
          "id": z.string(),
          "text": z.string()
        }))
      }),
      "services": z.object({
        "heading": z.string(),
        "subtext": z.string(),
        "items": z.array(z.object({
          "id": z.string(),
          "icon": z.string(),
          "title": z.string(),
          "description": z.string(),
          "priceLabel": z.string(),
          "price": z.string(),
          "includes": z.array(z.object({
            "id": z.string(),
            "text": z.string()
          }))
        }))
      }),
      "projects": z.object({
        "heading": z.string(),
        "subtext": z.string(),
        "note": z.string(),
        "items": z.array(z.object({
          "id": z.string(),
          "category": z.string(),
          "title": z.string(),
          "description": z.string(),
          "tech": z.array(z.object({
            "id": z.string(),
            "text": z.string()
          }))
        }))
      }),
      "whyChooseUs": z.object({
        "heading": z.string(),
        "subtext": z.string(),
        "items": z.array(z.object({
          "id": z.string(),
          "title": z.string(),
          "description": z.string()
        }))
      }),
      "process": z.object({
        "heading": z.string(),
        "subtext": z.string(),
        "steps": z.array(z.object({
          "id": z.string(),
          "number": z.string(),
          "title": z.string(),
          "description": z.string()
        }))
      }),
      "testimonials": z.object({
        "heading": z.string(),
        "subtext": z.string(),
        "note": z.string(),
        "items": z.array(z.object({
          "id": z.string(),
          "quote": z.string(),
          "name": z.string(),
          "role": z.string(),
          "rating": z.number()
        }))
      }),
      "contact": z.object({
        "heading": z.string(),
        "subtext": z.string(),
        "formTitle": z.string(),
        "nameLabel": z.string(),
        "emailLabel": z.string(),
        "phoneLabel": z.string(),
        "serviceLabel": z.string(),
        "messageLabel": z.string(),
        "submitLabel": z.string(),
        "successText": z.string(),
        "errorText": z.string(),
        "whatsappDisplay": z.string(),
        "whatsappMessage": z.string(),
        "email": z.string(),
        "phones": z.array(z.object({
          "id": z.string(),
          "number": z.string(),
          "display": z.string()
        })),
        "instagram": z.string(),
        "instagramUrl": z.string()
      })
    })
  }
};
export type Schemas = typeof schemas;
;window.__airoRenderReceipts?.evaluated("/src/content/schemas.ts","122483ff649da765e6afc07cbf5a1d47ce0e87a25e2cca7059d239b51c13b426");