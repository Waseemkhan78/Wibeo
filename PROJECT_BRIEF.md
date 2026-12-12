# Wibeo — Project brief

## Goal
Create a high-quality freelancer website for the Wibeo brand that presents web design/development and AI development/automation services, showcases original concept work honestly, and encourages international clients to start a project conversation.

## Audience
International clients across startups, small and medium businesses, established companies, entrepreneurs and founders.

## Primary actions
1. Start a project enquiry.
2. Explore services and selected concept work.
3. Understand the working approach and contact Wibeo.

## Scope

### Included in this first version
- Single-page responsive marketing/portfolio website.
- Dark premium visual system with acid-green accent.
- Web and AI service details.
- Three self-initiated concept portfolio pieces, clearly labelled as concepts.
- About, workflow, FAQ and enquiry form.
- Local email-app handoff for enquiries, once the owner configures a real inbox.
- Metadata, social preview image, favicon, 404 page and static-host headers.

### Later, only when the owner is ready
- Real project case studies and verified client testimonials.
- Server-backed contact form, CRM and spam protection.
- Calendly or another booking integration.
- Dedicated service pages, blog/CMS and multilingual support.
- Analytics and consent management.

## Design direction
- **Product:** An independent web and AI freelancer helping international businesses turn ideas into effective digital experiences and workflows.
- **Character:** deliberate, technical, direct.
- **World:** a dark digital workspace with restrained green signal accents and carefully layered interface surfaces.
- **Moments:** the interactive hero workspace and the three concept-project visuals.
- **Signature:** a layered, slightly tilted workspace interface with a restrained W mark and lime signal paths.

## Reference
The selected direction borrows the dark technical atmosphere and restrained accent treatment from MotionSites' **Agent Wave** example, adapted to a fuller service/portfolio page. The client's supplied **Blocksy Codespot** reference is the direct visual anchor for a dark software-services presentation with neon-green accents. Brand, copy, layouts and visuals have been created for Wibeo rather than copied.

## Architecture
- **Stack:** static HTML, CSS and vanilla JavaScript.
- **Why:** the first scope is a single marketing/portfolio page with no account system, stored data or server-side business logic. A static build is simpler to host, easier to edit and lower maintenance.
- **Alternative later:** Astro or Next.js if the site grows into multiple service pages, a CMS, or server-backed forms.
- **Data:** no database; concept content is authored in the page and project dialog copy is held in a local JavaScript object.
- **Auth:** none required.
- **Integrations:** mailto handoff for the contact form after the owner supplies an inbox; no booking/CRM provider configured.
- **Hosting:** any static host with HTTPS; `_headers` includes a baseline headers policy for compatible hosts.
- **Local run:** `py -m http.server 5500` from the project folder.

## Security level
Level 1 (static brochure/portfolio). There are no user accounts, database, payment flows or server-side form storage. Security headers are provided for compatible static hosts. The mailto flow depends on the visitor's email application and is not a server-backed contact endpoint.

## Owner inputs still needed
- Real contact email.
- Final domain name.
- Optional social profile URLs.
- Final personal introduction/bio and portrait if desired.
- Genuine client project material when available.
