# Huurbaken — Complete Website Development Brief

## 1. Project Overview

Build a complete, production-quality, premium website for **Huurbaken**, a fictional German real estate investment company that purchases rented residential properties and buildings directly from their owners.

The primary business objective is to convert property owners into qualified leads by encouraging them to submit their property details through an elegant, trustworthy, frictionless inquiry form.

This is not a property listing marketplace, real estate agency, or rental platform.

Huurbaken buys properties directly from owners, including properties that currently have tenants.

The website must communicate:

- Trustworthiness
- Financial stability
- Professionalism
- Discretion
- Simplicity
- A straightforward selling process
- Respect for existing tenants

The result should feel like a premium European real estate investment company with sophisticated editorial design and modern SaaS-quality UX.

Do not create a generic real estate template.

---

## 2. Technology Stack

Use modern, production-ready technologies.

### Core

- Next.js with App Router
- React
- TypeScript with strict mode
- Tailwind CSS
- shadcn/ui
- Radix UI primitives
- Lucide React icons
- Framer Motion for restrained animations

### Forms and Validation

- React Hook Form
- Zod
- Accessible form controls
- Client-side and server-side validation

### Internationalization

- next-intl or an equivalent robust internationalization implementation
- English and Dutch translations
- URL-based language support
- Persistent language preference

### Infrastructure

- Next.js server actions or API routes for inquiry submission
- Environment variables for secrets
- Vercel-compatible deployment
- Git-ready project structure

Use stable, compatible package versions.

Do not introduce unnecessary dependencies.

---

## 3. Brand Identity

Create a refined visual identity using the supplied Huurbaken logo concept.

### Brand Colors

Primary Deep Forest Green:
#173B32

Warm Ivory:
#F4F0E7

Muted Gold:
#C7A77A

Supporting colors:

- Dark Green: #102A24
- Soft White: #FBFAF7
- Warm Gray: #8B8A83
- Light Border: #E3DED4
- Muted Surface: #ECE7DD

### Typography

Headings and editorial typography:
DM Serif Display

Body, UI, forms, and navigation:
Inter

Load fonts efficiently using next/font/google.

### Brand Personality

The visual identity should feel:

- Calm
- Premium
- Minimal
- Established
- Confident
- European
- Approachable
- Discreet

### Logo

Create a minimalist geometric house symbol subtly incorporating the letter H.

Pair it with the elegant Huurbaken wordmark.

Use the green-and-gold color combination.

Provide:

- Horizontal logo
- Standalone icon
- SVG logo
- SVG favicon
- Monochrome logo
- Inverted logo for dark backgrounds

Avoid overly complex architectural illustrations, gradients, shadows, and generic real estate clipart.

---

## 4. Design Direction

Create a distinctive website inspired by premium European editorial design, sophisticated architecture publications, and high-end financial services.

The aesthetic should be minimal but not empty.

Use:

- Generous whitespace
- Strong typographic hierarchy
- Large editorial headlines
- Asymmetrical layouts
- Carefully composed photography
- Fine borders
- Subtle gold accents
- Elegant section transitions
- Rounded corners sparingly
- Restrained motion
- Consistent spacing

The website should look professionally art-directed.

Avoid:

- Generic SaaS gradients
- Excessive glassmorphism
- Overly rounded cards everywhere
- Loud colors
- Stock template layouts
- Excessive animation
- Giant floating blobs
- Overused icon grids
- Fake testimonials
- Fake company statistics
- Unsubstantiated guarantees
- Aggressive sales messaging

Use a maximum content width around 1200–1320px.

Maintain a comfortable reading width and consistent spacing system.

---

## 5. Website Structure

Build the following complete pages.

### A. Homepage — /

The homepage is the primary conversion page.

#### Navigation

Create a premium sticky navigation bar.

Include:

- Huurbaken logo
- Home
- How It Works
- Properties We Buy
- About Us
- FAQ
- Contact
- Language switcher: NL / EN
- Primary CTA: Sell Your Property

The navigation should be clean and spacious.

On scroll, it may transition to a slightly more compact layout.

Mobile navigation must be accessible and beautifully implemented.

#### Hero Section

Create a sophisticated, editorial split-layout hero.

Left:

Eyebrow:
A BETTER WAY TO SELL YOUR RENTED PROPERTY

Headline:

"Your Property.
Our Next Investment."

Supporting copy:

"Sell your rented property directly to Huurbaken. A straightforward, discreet process designed around your circumstances — without the hassle of finding another buyer."

Primary CTA:
"Discuss Your Property"

Secondary CTA:
"How It Works"

Below the CTA, add three understated reassurance points:

- Direct purchase
- Existing tenants welcome
- Personal, confidential contact

Right:

Use premium architectural photography featuring an elegant European residential building, natural lighting, neutral tones, and refined composition.

Avoid showing luxury villas exclusively. The business should feel relevant to apartment buildings and ordinary rented residential properties.

Include a subtle decorative geometric brand element.

#### Trust Introduction

Section headline:

"Property Sales, Without the Complexity."

Introduce Huurbaken's approach.

Explain that owners can explore a direct sale without having to organize viewings, advertise their property, or find a separate buyer.

Use a visually engaging layout with a large statement and short supporting paragraphs.

Do not invent years of experience, transaction volume, or company credentials.

#### How It Works

Present a simple three-step process.

01 — Tell Us About Your Property

Submit basic details about the building, location, and your preferred way to be contacted.

02 — Let's Explore the Possibilities

Huurbaken reviews the information and contacts the owner to discuss the property and circumstances.

03 — Receive a Personal Proposal

If the property is a suitable fit, discuss a potential purchase and next steps.

Use an elegant numbered layout rather than generic icon cards.

Include a CTA after the section.

#### Properties We Buy

Create a visually rich section covering:

- Rented apartments
- Multi-family residential buildings
- Residential portfolios
- Mixed-use buildings with residential components
- Individual houses with existing tenants

Use editorial photography and descriptive content.

Make it clear that every property is assessed individually.

CTA:
"Is Your Property a Fit?"

#### Why Sell Directly?

Explain potential advantages of a direct sale in a clear, honest manner.

Include:

- One direct point of contact
- No need to advertise publicly
- Existing tenancies can remain in place
- A personal discussion about the owner's situation
- A potentially simpler transaction process

Do not guarantee:

- Instant purchase
- Guaranteed offers
- Guaranteed highest price
- No fees under all circumstances
- Guaranteed completion dates

Avoid making unsupported financial or legal claims.

#### Owner Situations

Create a thoughtfully designed editorial section explaining situations in which owners might consider selling.

Examples:

- Inherited rented property
- Owners managing property from another city or country
- Landlords seeking to simplify their portfolio
- Owners considering retirement
- Multi-property owners exploring a sale
- Owners who prefer a discreet process

Use empathetic, neutral copy.

Do not portray tenants as a problem.

#### Lead Conversion Section

Create a strong visual conversion section using Deep Forest Green.

Headline:

"Every Property Has a Story. Let's Talk About Yours."

Supporting copy:

"Tell us a little about your property. We'll get in touch personally to explore whether a direct sale makes sense."

CTA:
"Start Your Property Inquiry"

Use a clean, high-contrast button and subtle decorative details.

#### FAQ Preview

Include 5–6 important questions.

Provide expandable accordion interactions.

Include a link to the full FAQ page.

#### Final CTA

Finish with a minimal, elegant section that reinforces confidentiality and invites owners to contact Huurbaken.

---

### B. How It Works — /how-it-works

Create a complete dedicated page explaining the sales process.

Sections:

1. Introduction
2. Submit your property details
3. Initial review
4. Personal conversation
5. Property assessment and due diligence
6. Potential purchase proposal
7. Contractual process and completion
8. Frequently asked questions
9. Conversion CTA

Clearly distinguish an initial inquiry from a binding offer.

Explain that any purchase depends on assessment, agreement, due diligence, and applicable legal requirements.

Use an elegant timeline or numbered editorial process.

---

### C. Properties We Buy — /properties

Create a dedicated page explaining Huurbaken's property interests.

Property categories:

- Apartment buildings
- Multi-family homes
- Rented individual properties
- Residential portfolios
- Mixed-use properties

For each category, include:

- Relevant architectural image
- Short descriptive content
- Typical property characteristics
- A CTA

Avoid implying that every property automatically qualifies.

Include a section explaining that owners can submit properties even when they are unsure whether the property fits.

---

### D. About Huurbaken — /about

Build a credible company introduction.

Explain:

- The company's approach to direct property purchases
- Its focus on long-term property ownership
- Its preference for clear communication
- Respectful handling of existing tenancies
- Its commitment to discretion and straightforward processes

Do not fabricate founders, offices, employees, transaction history, awards, or investment amounts.

Present the company as a fictional brand without inventing verifiable credentials.

Use editorial architecture photography and sophisticated typography.

---

### E. FAQ — /faq

Build a complete searchable or categorized FAQ page.

Topics:

- Does Huurbaken buy properties with tenants?
- What types of properties are considered?
- Can I sell an inherited rental property?
- Is the initial inquiry binding?
- What information should I provide?
- How does the property assessment work?
- Can I inquire about multiple properties?
- How is confidentiality handled?
- How long does the process take?
- What happens after submitting the form?
- Can I sell a property that requires renovation?
- Do I need to prepare documents before the first conversation?

Provide honest answers.

Avoid legal or financial guarantees.

Use accessible accordions.

---

### F. Contact — /contact

Create a dedicated contact page.

Include:

- Contact introduction
- Property inquiry form
- General inquiry form
- Email contact placeholder configured through environment variables
- Privacy notice
- Expected next-step explanation

Do not invent real company contact details.

Clearly mark configurable placeholders in the project.

---

### G. Property Inquiry — /sell-your-property

This is the most important conversion page.

Create a premium, multi-step property inquiry experience.

The form should feel simple, reassuring, and effortless.

#### Step 1 — Property Location

Fields:

- Country
- Postal code
- City
- Street address (optional)

#### Step 2 — Property Details

Fields:

- Property type
- Number of residential units
- Approximate building area
- Current occupancy status
- Approximate construction year (optional)
- Renovation status (optional)
- Number of properties (optional)

#### Step 3 — Owner Information

Fields:

- First name
- Last name
- Email address
- Telephone number (optional)
- Preferred contact method

#### Step 4 — Additional Information

Fields:

- Reason for considering a sale (optional)
- Expected timeline (optional)
- Additional message (optional)

#### Step 5 — Review and Submit

Display a clear summary.

Allow editing previous steps.

Provide consent checkbox for processing the inquiry in accordance with the privacy policy.

Do not bundle marketing consent with inquiry consent.

Include a privacy-policy link.

### Form UX

- Clear progress indicator
- Previous and next buttons
- Inline validation
- Friendly error messages
- Persistent entered values when navigating backward
- Keyboard navigation
- Mobile-friendly inputs
- Accessible labels
- Submission loading state
- Duplicate submission prevention
- Success confirmation
- Error recovery
- Server-side validation
- Spam protection

On completion, show:

"Thank you for contacting Huurbaken.

We've received your property inquiry. Our team will review the details and get in touch to discuss the next steps."

Do not claim an inquiry was sent unless the backend successfully receives it.

---

### H. Privacy Policy — /privacy

Create a clearly structured privacy policy page.

Use placeholder legal information for the fictional company and clearly document which details require review.

Include sections for:

- Data collected
- Purpose of processing
- Contact form processing
- Data retention
- Data sharing
- User rights
- Contact information
- Applicable GDPR considerations

Do not present placeholder legal content as verified legal advice.

---

### I. Legal Notice — /imprint

Create a German-style Impressum page.

Clearly mark required company information as configurable placeholders.

Do not invent a registered company, address, registration number, VAT number, or responsible person.

---

## 6. Language System

The website must support both Dutch and English.

Default language:
Dutch.

Alternative:
English.

Implement a fully working language switcher in the header and mobile menu.

Use localized routes:

- /nl
- /en
- /nl/how-it-works
- /en/how-it-works
- /nl/properties
- /en/properties
- /nl/about
- /en/about
- /nl/faq
- /en/faq
- /nl/contact
- /en/contact
- /nl/sell-your-property
- /en/sell-your-property

Choose one canonical routing architecture and implement it consistently.

Requirements:

- Translate every visible UI element.
- Translate navigation.
- Translate forms.
- Translate validation errors.
- Translate buttons.
- Translate confirmation messages.
- Translate FAQ content.
- Translate metadata.
- Translate privacy and legal page templates.
- Maintain language when navigating.
- Persist language preference appropriately.
- Ensure language switching preserves the current page where possible.
- Set correct HTML lang attributes.
- Implement hreflang metadata.

Dutch content must be natural, professional Netherlands Dutch.

Do not use literal machine-translated phrasing.

Example Dutch hero:

Eyebrow:
UW VASTGOED, ONZE INTERESSE

Headline:
"Uw verhuurde woning.
Een nieuwe toekomst."

Supporting copy:
"Huurbaken koopt verhuurd vastgoed rechtstreeks van eigenaren. Persoonlijk, discreet en met aandacht voor uw situatie."

CTA:
"Bespreek uw vastgoed"

English equivalent:

"Your rented property.
A new opportunity."

Keep the tone equally premium in both languages.

---

## 7. Design System and UI Components

Use shadcn/ui as the foundational accessible component library.

Customize its appearance extensively to fit Huurbaken.

Required components:

- Button
- Navigation Menu
- Mobile Sheet
- Accordion
- Form
- Input
- Select
- Checkbox
- Textarea
- Progress
- Dialog
- Toast or Sonner
- Separator
- Skeleton
- Tooltip

Build custom reusable components:

- Header
- Footer
- Logo
- LanguageSwitcher
- HeroSection
- SectionHeading
- PropertyTypeSection
- ProcessTimeline
- EditorialImageSection
- CTASection
- FAQAccordion
- PropertyInquiryWizard
- FormProgress
- FormStep
- TrustStatement
- PageContainer

Use consistent design tokens.

Buttons should have:

- Refined typography
- Comfortable padding
- Clear hover state
- Subtle transition
- Strong focus indicator
- Appropriate contrast

Primary button:
Deep Forest Green background with ivory text.

Secondary button:
Transparent background, green border, green text.

Gold should be used sparingly.

---

## 8. Motion and Interaction

Use Framer Motion for tasteful interactions.

Examples:

- Subtle fade-in and upward reveal
- Slight image parallax where appropriate
- Gentle hover transitions
- Smooth accordion expansion
- Header transition on scroll
- Section entrance animations
- Button micro-interactions

Keep animations short and subtle.

Avoid excessive motion.

Respect prefers-reduced-motion.

Ensure animations do not interfere with accessibility or form usability.

---

## 9. Photography and Visual Assets

Use premium architectural photography.

Suitable subjects:

- Contemporary European apartment buildings
- Traditional German residential architecture
- Refined multi-family buildings
- Natural stone and brick facades
- Calm residential streets
- Architectural details
- Green courtyards
- Elegant interiors

Use royalty-free imagery from Unsplash or Pexels.

Choose consistent photography with:

- Warm natural light
- Neutral color grading
- Muted green and ivory tones
- Editorial framing
- Authentic residential architecture

Avoid:

- Generic business handshake photos
- Keys held in hands
- Overly luxurious mansions
- Artificial-looking AI architecture
- Inconsistent photography styles

Use optimized images with appropriate alt text.

Prefer Next.js Image.

Ensure images are responsive and do not cause layout shifts.

---

## 10. Footer

Create an elegant multi-column footer.

Include:

Brand:
Huurbaken

Short description:
"Direct property purchases. Personal conversations. A thoughtful process."

Navigation:

- How It Works
- Properties
- About
- FAQ
- Contact

Legal:

- Privacy Policy
- Impressum

Language selector.

Copyright notice.

Do not add fake social accounts.

---

## 11. SEO

Implement complete technical SEO.

Include:

- Unique title tags
- Unique meta descriptions
- Canonical URLs
- Hreflang
- Open Graph metadata
- Twitter metadata
- Sitemap
- Robots.txt
- Semantic heading hierarchy
- Structured internal links
- Image alt attributes
- Organization schema only with accurate information
- Breadcrumb schema where appropriate

Suggested homepage title:

Huurbaken | Directe aankoop van verhuurd vastgoed

English:

Huurbaken | Direct Buyers of Rented Property

Avoid keyword stuffing.

---

## 12. Performance

Optimize for excellent Core Web Vitals.

Requirements:

- Server components by default
- Client components only when necessary
- Lazy-load below-the-fold images
- Optimize image sizes
- Avoid unnecessary JavaScript
- Avoid large animation libraries beyond what is needed
- Use font optimization
- Prevent layout shifts
- Optimize mobile loading
- Avoid unnecessary API requests

Target:

- Lighthouse Performance: 90+
- Accessibility: 95+
- Best Practices: 95+
- SEO: 95+

These are targets, not fabricated test results.

---

## 13. Accessibility

Aim for WCAG 2.2 AA.

Implement:

- Keyboard navigation
- Visible focus indicators
- Semantic HTML
- Proper labels
- Accessible dialogs
- Accessible accordions
- Correct contrast
- Screen-reader-friendly validation
- Logical tab order
- Accessible language selector
- Reduced-motion support
- Touch-friendly controls
- Error summaries where appropriate

---

## 14. Backend and Lead Management

Implement a functional inquiry submission backend.

Create an inquiry endpoint or server action.

Use Zod for validation.

Requirements:

- Validate all submitted data server-side.
- Sanitize appropriate fields.
- Prevent spam.
- Add rate limiting.
- Protect against duplicate submissions.
- Keep secrets in environment variables.
- Never expose private credentials in frontend code.

Use a configurable email integration.

Preferred:
Resend or SMTP through a server-side provider.

Store inquiry details only if a properly configured database is available and privacy requirements are addressed.

Do not silently discard submissions.

If email or storage is not configured, provide a clear setup guide and development fallback.

Add:

.env.example

Document the necessary environment variables.

---

## 15. German Market Considerations

The company is fictional but operates conceptually in Germany.

Keep the copy appropriate for the German real estate context.

Be respectful toward existing tenants.

Do not suggest that tenants can be removed automatically because a property is sold.

Avoid unverified claims about tax benefits, legal processes, purchase guarantees, or financial outcomes.

Clearly explain that an inquiry is non-binding and that a potential transaction requires appropriate contractual and legal steps.

Provide placeholders for legal review.

---

## 16. Responsive Design

Design mobile-first.

### Mobile

- Compact header
- Accessible navigation drawer
- One-column layouts
- Full-width CTAs where appropriate
- Comfortable form inputs
- Easy multi-step navigation
- No horizontal overflow
- Optimized photography
- Readable typography

### Tablet

- Balanced two-column layouts
- Proper image scaling
- Comfortable section spacing

### Desktop

- Editorial split layouts
- Spacious typography
- Controlled maximum widths
- Rich photography
- Refined asymmetrical compositions

Test at:

- 360px
- 390px
- 768px
- 1024px
- 1440px
- 1920px

---

## 17. Repository Structure

Use a clean and maintainable structure.

Example:

src/
  app/
    [locale]/
      page.tsx
      about/
      how-it-works/
      properties/
      faq/
      contact/
      sell-your-property/
      privacy/
      imprint/
    api/
  components/
    layout/
    sections/
    forms/
    ui/
  i18n/
  lib/
  messages/
    nl.json
    en.json
  schemas/
  styles/

public/
  images/
  logos/
  favicon.svg

Include:

- README.md
- .env.example
- package.json
- TypeScript configuration
- ESLint configuration
- Deployment instructions

---

## 18. Final Deliverables

Build the actual functioning website, not just a design mockup.

Deliver:

1. Complete responsive website
2. Fully working Dutch and English language switching
3. All requested pages
4. Functional multi-step inquiry form
5. Server-side validation
6. Configurable inquiry email integration
7. Original Huurbaken logo assets
8. SVG favicon
9. Documented brand colors
10. Documented fonts
11. SEO configuration
12. Accessibility-conscious components
13. Git-ready repository
14. Deployment-ready application
15. Complete README
16. Environment variable documentation
17. Live HTTPS deployment

---

## 19. Execution Instructions

Work independently and complete the project end-to-end.

Do not stop after creating a homepage.

Do not produce only a wireframe.

Do not leave navigation links broken.

Do not use placeholder buttons that do nothing.

Do not create fake testimonials or fake company statistics.

Do not leave language switching partially implemented.

Do not fake form submission success.

Do not use generic template styling.

First establish the design system, then implement reusable components and pages.

Build the homepage first, followed by the conversion flow, secondary pages, localization, and backend.

Run the application.

Test every route.

Test language switching.

Test form validation and submission.

Test mobile navigation.

Test responsiveness.

Check for console errors.

Run linting and production build.

Fix all critical errors before deployment.

Use sensible defaults without asking unnecessary questions.

If external credentials are unavailable, implement the integration cleanly with documented setup instructions.

### Final Goal

Deliver a beautiful, credible, sophisticated, conversion-focused European real estate website that looks like a real premium company commissioned a professional design studio and engineering team.

The finished website should make property owners feel comfortable sharing their property details and initiating a confidential conversation with Huurbaken.