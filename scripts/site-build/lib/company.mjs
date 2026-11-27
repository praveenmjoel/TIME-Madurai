// Single source of truth for legal-entity details shown in footers and policy pages.
export const COMPANY = {
  name: 'Knowledge Hive Learning Services',
  licensor: 'Advanced Educational Activities Private Limited',
  address: '23, HIG, 80 Feet Road, Anna Nagar, Madurai 625020, Tamil Nadu, India',
  gstin: '33ABAFK4404H1ZT',
  email: 'info@timemadurai.com',
  phoneDisplay: '78680 06060',
  phoneTel: '+917868006060',
};

export const OWNERSHIP_LINE =
  `This website is owned by ${COMPANY.name}. ${COMPANY.name} is an Authorised Licensee of ${COMPANY.licensor}, the owner of T.I.M.E.`;

// Footer link row, HTML. `cls` lets each footer style match its page.
export function legalLinks(cls = 'text-white/45 text-xs hover:text-gold transition-colors') {
  return [
    ['/about/', 'About'], ['/contact/', 'Contact'],
    ['/privacy/', 'Privacy Policy'], ['/terms/', 'Terms &amp; Conditions'],
  ].map(([h, l]) => `<a href="${h}" class="${cls}">${l}</a>`).join('\n      ');
}

// Compact block appended to every footer.
export function legalFooterBlock() {
  return `
<div class="border-t border-white/5 mt-6 pt-6 text-center">
  <div class="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 mb-4">
      ${legalLinks()}
  </div>
  <p class="text-white/35 text-xs leading-relaxed max-w-3xl mx-auto">${OWNERSHIP_LINE}</p>
  <p class="text-white/25 text-xs mt-2">${COMPANY.address} &middot; GSTIN ${COMPANY.gstin} &middot; ${COMPANY.email}</p>
</div>`;
}
