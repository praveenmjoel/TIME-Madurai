import { heroBanner } from '../lib/components.mjs';
import { COMPANY, OWNERSHIP_LINE } from '../lib/company.mjs';

const C = COMPANY;
const UPDATED = 'November 2026';

const h2 = t => `<h2 class="text-navy font-bold text-xl md:text-2xl mt-10 mb-3">${t}</h2>`;
const p = t => `<p class="text-navy/65 text-base leading-relaxed mb-4">${t}</p>`;
const ul = items => `<ul class="list-disc pl-6 text-navy/65 text-base leading-relaxed mb-4 space-y-1.5">${items.map(i => `<li>${i}</li>`).join('')}</ul>`;

const entityCard = `
<div class="rounded-2xl border border-navy/10 p-6 my-6 bg-navy/[0.02]">
  <div class="text-navy font-semibold mb-2">${C.name}</div>
  <div class="text-navy/65 text-sm leading-relaxed">
    ${C.address}<br>
    Phone: <a class="underline" href="tel:${C.phoneTel}">${C.phoneDisplay}</a><br>
    Email: <a class="underline" href="mailto:${C.email}">${C.email}</a><br>
    GSTIN: ${C.gstin}
  </div>
</div>`;

function legalPage({ slug, title, description, eyebrow, heroTitle, subtitle, content }) {
  const canonical = `/${slug}/`;
  const body = `
${heroBanner({ eyebrow, title: heroTitle, subtitle })}
<section class="max-w-3xl mx-auto px-6 md:px-12 py-14">
${content}
<p class="text-navy/40 text-xs mt-10">Last updated: ${UPDATED}</p>
<p class="text-navy/50 text-sm mt-4 border-t border-navy/10 pt-4">${OWNERSHIP_LINE}</p>
</section>`;
  return {
    slug, title, description, canonical,
    courseLabel: 'JEE/NEET',
    breadcrumb: [{ label: 'Home', href: '/' }, { label: heroTitle }],
    schema: [],
    body,
  };
}

export const aboutPage = legalPage({
  slug: 'about',
  title: 'About Us | T.I.M.E. Madurai',
  description: `T.I.M.E. Madurai is operated by ${C.name}, an Authorised Licensee of ${C.licensor}, the owner of T.I.M.E.`,
  eyebrow: 'who we are',
  heroTitle: 'About T.I.M.E. Madurai',
  subtitle: 'Competitive-exam coaching and guidance for students across Madurai and southern Tamil Nadu.',
  content: `
${p(`T.I.M.E. Madurai provides coaching and admission guidance for CAT, JEE, NEET, CLAT, CUET and bank exams to students in Madurai and nearby districts.`)}
${h2('Who owns and operates this website')}
${p(`${C.name} owns and operates this website and the T.I.M.E. Madurai centre. ${C.name} is an <strong>Authorised Licensee of ${C.licensor}</strong>, the owner of the T.I.M.E. brand (Triumphant Institute of Management Education).`)}
${entityCard}
${h2('What we do')}
${ul([
  'Classroom and live coaching for competitive entrance exams',
  'T.I.M.E. study material and AIMCAT mock test series, as provided under our licence',
  'Free counselling calls to help students and parents choose a programme',
  'Free informational guides on exams, counselling and admissions on this website',
])}
${h2('Get in touch')}
${p(`Visit our <a class="underline" href="/contact/">Contact page</a> or call <a class="underline" href="tel:${C.phoneTel}">${C.phoneDisplay}</a>.`)}`,
});

export const contactPage = legalPage({
  slug: 'contact',
  title: 'Contact Us | T.I.M.E. Madurai',
  description: `Contact T.I.M.E. Madurai (${C.name}) at ${C.address}. Phone ${C.phoneDisplay}, email ${C.email}.`,
  eyebrow: 'talk to us',
  heroTitle: 'Contact Us',
  subtitle: 'Call, email or visit our Anna Nagar centre in Madurai.',
  content: `
${entityCard}
${h2('Ways to reach us')}
${ul([
  `Phone / WhatsApp: <a class="underline" href="tel:${C.phoneTel}">${C.phoneDisplay}</a>`,
  `Email: <a class="underline" href="mailto:${C.email}">${C.email}</a>`,
  `Visit: ${C.address}`,
  'Free counselling call: use the "Book a session" button on any page and we will call you back',
])}
${p('We aim to respond to enquiries within one working day.')}
${h2('Grievances')}
${p(`For complaints about privacy, billing or services, email <a class="underline" href="mailto:${C.email}">${C.email}</a> with the subject "Grievance". We acknowledge within 2 working days and aim to resolve within 30 days.`)}`,
});

export const privacyPage = legalPage({
  slug: 'privacy',
  title: 'Privacy Policy | T.I.M.E. Madurai',
  description: `How ${C.name} collects, uses and protects personal information on timemadurai.com.`,
  eyebrow: 'your data',
  heroTitle: 'Privacy Policy',
  subtitle: 'What we collect, why we collect it, and the choices you have.',
  content: `
${p(`This website (timemadurai.com) is operated by ${C.name} ("we", "us"), an Authorised Licensee of ${C.licensor}. This policy explains how we handle personal information.`)}
${h2('Information we collect')}
${ul([
  'Details you submit in our enquiry and counselling forms: name, phone number, email (optional), exam you are preparing for, and any message you add',
  'Campaign and technical data: pages visited, device and browser type, approximate location, and advertising identifiers such as UTM parameters or click IDs',
])}
${h2('How we use it')}
${ul([
  'To call, WhatsApp or email you about the enquiry you made, and to provide counselling and coaching services',
  'To keep records of enquiries and enrolments, and to improve our website and programmes',
  'To measure the performance of our advertising',
])}
${p('We do not sell your personal information. We do not ask for card, bank or password details through our enquiry forms.')}
${h2('Who we share it with')}
${p(`Form submissions are stored in our customer-relationship systems operated for ${C.name} and its service providers (hosting, communication and analytics). We may share information with ${C.licensor} where needed to deliver T.I.M.E. programmes, and with authorities where required by law.`)}
${h2('Cookies and analytics')}
${p('We use Google Tag Manager and related analytics and advertising tags (such as Google Ads and Google Analytics), which use cookies to measure visits and ad performance. You can block or delete cookies in your browser settings, and manage Google ad personalisation at adssettings.google.com.')}
${h2('Retention and security')}
${p('We keep enquiry data for as long as needed for the purposes above, typically up to 3 years, and use reasonable technical and organisational safeguards. No online transmission is perfectly secure.')}
${h2('Your rights')}
${p(`You may ask to access, correct or delete your personal information, or withdraw consent to be contacted, by emailing <a class="underline" href="mailto:${C.email}">${C.email}</a>. This policy is intended to comply with India's Digital Personal Data Protection Act, 2023.`)}
${h2('Children')}
${p('Many of our students are minors. Enquiries for minors should be made by a parent or guardian, or with their consent.')}
${h2('Contact')}
${entityCard}`,
});

export const termsPage = legalPage({
  slug: 'terms',
  title: 'Terms & Conditions | T.I.M.E. Madurai',
  description: `Terms of use for timemadurai.com, operated by ${C.name}, an Authorised Licensee of ${C.licensor}.`,
  eyebrow: 'the fine print',
  heroTitle: 'Terms & Conditions',
  subtitle: 'Please read these terms before using this website or enrolling in a programme.',
  content: `
${p(`By using timemadurai.com you agree to these terms. The website is owned and operated by ${C.name}, an Authorised Licensee of ${C.licensor}, the owner of T.I.M.E.`)}
${h2('Information on this site')}
${p('Guides, cut-offs, dates, fees and rankings are provided for general information and drawn from public sources. They may change; always confirm with the official exam or counselling authority before acting. Nothing here is a guarantee of rank, selection or admission.')}
${h2('Programmes, fees and enrolment')}
${ul([
  'Programme details, fees, schedules and batch sizes are confirmed in writing at enrolment',
  "Results depend on the student's effort, attendance and aptitude; we do not guarantee any rank, percentile or admission",
  'Refund and transfer terms, if any, are as stated in the enrolment form or receipt',
])}
${h2('Intellectual property')}
${p(`T.I.M.E., AIMCAT and related marks and materials belong to ${C.licensor} and are used by ${C.name} under licence. Website content may not be copied or redistributed without permission.`)}
${h2('Acceptable use')}
${p('Do not misuse the site, submit false information, attempt unauthorised access, or use it for unlawful purposes.')}
${h2('Third-party links')}
${p('Links to official exam, counselling and scholarship portals are provided for convenience; we are not responsible for their content.')}
${h2('Liability')}
${p('To the extent permitted by law, we are not liable for indirect or consequential loss arising from use of this website.')}
${h2('Governing law')}
${p('These terms are governed by the laws of India. Courts at Madurai, Tamil Nadu have exclusive jurisdiction.')}
${h2('Business details')}
${entityCard}`,
});

export const LEGAL_PAGES = [aboutPage, contactPage, privacyPage, termsPage];
