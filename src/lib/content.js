// What the admin can edit, and the wording and photos used until it does.
// Each field is [key, label, type, options]. Types: line, text, image, stars, list.
const header = [
  ['eyebrow', 'Small heading', 'line', { optional: true }],
  ['title', 'Heading', 'line'],
  ['intro', 'Intro', 'text', { optional: true }],
];
const photo = [
  ['image', 'Photo', 'image'],
  ['alt', 'Photo description (for screen readers)', 'line', { optional: true }],
];

export const SECTIONS = {
  hero: {
    label: 'Hero',
    fields: [
      ['title', 'Headline (one line per row)', 'text'],
      ['intro', 'Intro', 'text'],
      ['note', 'Small note at the bottom', 'line', { optional: true }],
      ['before', 'Before photo, wide screens', 'image'],
      ['beforeMobile', 'Before photo, phones (upright)', 'image'],
      ['beforeAlt', 'Before photo description', 'line', { optional: true }],
      ['after', 'After photo, wide screens', 'image'],
      ['afterMobile', 'After photo, phones (upright)', 'image'],
      ['afterAlt', 'After photo description', 'line', { optional: true }],
    ],
  },
  services: {
    label: 'Services',
    fields: [
      ...header,
      ['items', 'Services (also the choices in the enquiry form)', 'list', {
        one: 'service',
        fields: [
          ['tag', 'Small label', 'line', { optional: true }],
          ['title', 'Name', 'line', { max: 80 }],
          ['description', 'Description', 'text'],
        ],
      }],
    ],
  },
  portfolio: {
    label: 'Portfolio',
    fields: [
      ...header,
      ['items', 'Projects', 'list', {
        one: 'project',
        fields: [['title', 'Title', 'line'], ['subtitle', 'Caption', 'text', { optional: true }], ...photo],
      }],
    ],
  },
  barbados: {
    label: 'Barbados in Focus',
    fields: [
      ...header,
      ['featureTag', 'Main photo: small label', 'line', { optional: true }],
      ['featureTitle', 'Main photo: title', 'line'],
      ['featureText', 'Main photo: caption', 'text', { optional: true }],
      ['featureImage', 'Main photo', 'image'],
      ['featureAlt', 'Main photo description', 'line', { optional: true }],
      ['items', 'Side cards', 'list', {
        one: 'card',
        fields: [
          ['tag', 'Small label', 'line', { optional: true }],
          ['title', 'Title', 'line'],
          ['description', 'Description', 'text'],
          ...photo,
        ],
      }],
    ],
  },
  reviews: {
    label: 'Reviews',
    fields: [
      ...header,
      ['items', 'Reviews', 'list', {
        one: 'review',
        fields: [['name', 'Client name', 'line'], ['stars', 'Stars', 'stars'], ['quote', 'Review', 'text']],
      }],
    ],
  },
  about: {
    label: 'The Approach',
    fields: [
      ['eyebrow', 'Small heading', 'line', { optional: true }],
      ['title', 'Heading', 'line'],
      ['body', 'Text (leave an empty line between paragraphs)', 'text'],
      ['storyTitle', 'Story label', 'line', { optional: true }],
      ['story', 'Story', 'text'],
      ['image', 'Portrait', 'image'],
      ['alt', 'Portrait description', 'line', { optional: true }],
      ['caption', 'Name under the portrait', 'line'],
    ],
  },
  faq: {
    label: 'FAQ',
    fields: [
      ['eyebrow', 'Small heading', 'line', { optional: true }],
      ['title', 'Heading', 'line'],
      ['items', 'Questions', 'list', {
        one: 'question',
        fields: [['question', 'Question', 'line'], ['answer', 'Answer', 'text']],
      }],
    ],
  },
  contact: {
    label: 'Contact',
    fields: [
      ...header,
      ['thanksTitle', 'After sending: heading', 'line'],
      ['thanksText', 'After sending: message', 'text'],
    ],
  },
  footer: {
    label: 'Footer',
    fields: [
      ['title', 'Name', 'line'],
      ['cta', 'Link to the enquiry form', 'line'],
      ['tagline', 'Tagline', 'text'],
      ['privacy', 'Privacy line', 'text'],
      ['copyright', 'Copyright line', 'line'],
      ['image', 'Background photo, wide screens', 'image'],
      ['imageMobile', 'Background photo, phones (upright)', 'image'],
    ],
  },
};

export const DEFAULTS = {
  hero: {
    title: 'Spaces to love.\nProperties to trust.',
    intro: 'Luxury interior design and attentive property management, thoughtfully brought together for the perfect Barbados living.',
    note: 'Illustrative concept',
    before: '/assets/space-before.jpg',
    beforeMobile: '/assets/space-before-m.jpg',
    beforeAlt: 'An unfinished double-height hall: bare stone, raw stair treads, a single bulb and paint buckets',
    after: '/assets/space-after.jpg',
    afterMobile: '/assets/space-after-m.jpg',
    afterAlt: 'The same hall finished: coral stone, a floating timber stair with glass, amber pendants, urns and an olive tree',
  },
  services: {
    eyebrow: 'WHAT WE DO',
    title: 'Every detail, beautifully considered.',
    intro: 'From first impression to everyday upkeep, discover support shaped around your space and your priorities.',
    items: [
      { tag: '01 / DESIGN', title: 'Luxury interior design', description: 'Thoughtful concepts for spaces that feel personal, inviting and distinctly yours.' },
      { tag: '02 / CARE', title: 'Property management', description: 'Coordinated care for residential and vacation properties, tailored to your needs.' },
      { tag: '03 / STYLE', title: 'Furnishing & styling', description: 'Furniture, finishing touches and cohesive styling for lived-in elegance.' },
      { tag: '04 / PREPARE', title: 'Property preparation', description: 'Practical preparation to make your property feel polished and welcoming.' },
      { tag: '05 / WELCOME', title: 'Guest-ready turnovers', description: 'Turnover coordination and preparation between guest stays.' },
      { tag: '06 / MAINTAIN', title: 'Maintenance coordination', description: 'Help organising property upkeep and following through on the details.' },
      { tag: '07 / CONNECT', title: 'Owner support', description: 'A point of contact for owners seeking a more considered way to organise design and property-care needs in Barbados.' },
    ],
  },
  portfolio: {
    eyebrow: 'THE PORTFOLIO',
    title: 'A sense of place.',
    intro: 'The settings and moods that inspire our work. Images are illustrative and do not show completed projects or listed properties.',
    items: [
      { title: 'Coastal living', subtitle: 'Pool, terrace and open sea, kept simple so the view comes first.', image: '/assets/curated-1.jpg', alt: 'Curved pool and terrace overlooking a deep blue sea' },
      { title: 'Considered interiors', subtitle: 'Warm leather, pale fabrics and natural light, layered for everyday comfort.', image: '/assets/curated-2.jpg', alt: 'Sunlit living room with a leather sofa, white armchairs and tall plants' },
      { title: 'Outdoor moments', subtitle: 'Shade, seating and poolside space for slow afternoons.', image: '/assets/curated-3.jpg', alt: 'Yellow sun loungers and an umbrella beside a swimming pool' },
    ],
  },
  barbados: {
    eyebrow: 'BARBADOS IN FOCUS',
    title: 'The island, the interiors, the experience.',
    intro: 'Shoreline, architecture and living spaces, brought together in one view. Images are illustrative.',
    featureTag: 'COASTLINE • FROM ABOVE',
    featureTitle: 'Life by the water',
    featureText: 'Golden sand, white surf and deep green water: the colours that shape coastal living.',
    featureImage: '/assets/editorial-beach.jpg',
    featureAlt: 'Aerial view of waves meeting a sandy, tree-lined beach',
    items: [
      { tag: 'EXTERIOR · ILLUSTRATIVE', title: 'Material & mood', description: 'Timber ceilings, white walls and still water in a clean, modern frame.', image: '/assets/editorial-thumb1.jpg', alt: 'White modern house with timber ceilings beside a pool' },
      { tag: 'INTERIOR · ILLUSTRATIVE', title: 'The arrival', description: 'Generous seating, natural textures and greenery to come home to.', image: '/assets/editorial-thumb2.jpg', alt: 'Living room with a grey sofa, leather stools and wide windows' },
    ],
  },
  reviews: {
    eyebrow: 'CLIENT PERSPECTIVE',
    title: 'Reviews',
    intro: 'In the words of the people whose spaces we have shaped.',
    items: [
      { name: 'ALISON BROWNE-ELLIS', stars: 5, quote: 'Adara was excellent! Very accommodating and professional. She learnt and adapted to my personal style very quickly and didn’t let that limit her own creativity and suggestions.' },
      { name: 'CHRISTI-ANN WALCOTT', stars: 5, quote: 'Thank you again for your professionalism, patience and how accommodating you were. I truly appreciate it and you did an amazing job.' },
    ],
  },
  about: {
    eyebrow: 'THE APPROACH',
    title: 'An eye for beauty. Attention to what matters.',
    body: 'We bring design thinking and practical property support together for people who live in, own, or welcome guests to Barbados homes.\n\nOur approach begins with listening: understanding your space, priorities and the level of support you need, then shaping a clear path forward.',
    storyTitle: 'MY STORY —',
    story: 'From a child I always found architecture fascinating, I was always a creative who thrived working with my hands. This drew me to pursuing my Associates Degree in Fine Arts at the Barbados Community College.',
    image: '/assets/founder.jpg',
    alt: 'Adara Yarde · Founder & Director of Desire Collective Barbados',
    caption: 'ADARA YARDE • Founder & Director',
  },
  faq: {
    eyebrow: 'GOOD TO KNOW',
    title: 'Frequently asked questions',
    items: [
      { question: 'Can I enquire about design without property management?', answer: 'Yes. Share what you have in mind, and we can discuss a design focused scope.' },
      { question: 'Do you support vacation properties?', answer: 'Yes, vacation property care, preparation and guest-ready turnover coordination can be discussed according to your needs.' },
      { question: 'What should I include in my first enquiry?', answer: "Tell us the service you are interested in, your property's area and the outcome you are hoping for." },
      { question: 'How is a project or service scope agreed?', answer: 'Begin with a consultation request. The owner can then outline the proposed scope, timing and we will go through the next steps.' },
    ],
  },
  contact: {
    eyebrow: 'BEGIN A CONVERSATION',
    title: 'Let’s talk about your space.',
    intro: 'Tell us a little about your project or property. This is a consultation request, not a confirmed appointment.',
    thanksTitle: 'Thank you for reaching out.',
    thanksText: 'Adara Yarde and the Desire Collective studio will review your space details and contact you directly.',
  },
  footer: {
    title: 'Desire Collective Barbados',
    cta: 'Send a consultation request',
    tagline: 'Premium interior design and property care in Barbados.',
    privacy: 'Privacy: details you send through the consultation form are used only to reply to your enquiry. This site sets no tracking cookies.',
    copyright: '© Barbados Luxury Living • Desire Collective Barbados',
    image: '/assets/footer-stairs.jpg',
    imageMobile: '/assets/footer-stairs-m.jpg',
  },
};

const MAX_ITEMS = 30;

function cleanFields(fields, input, uploadsUrl, where = '') {
  const out = {};
  for (const [key, label, type, { optional, max, one, fields: itemFields } = {}] of fields) {
    const value = input?.[key];
    const fail = (why) => {
      throw new Error(`${where}${label}: ${why}`);
    };

    if (type === 'list') {
      if (!Array.isArray(value) || !value.length) fail(`add at least one ${one}.`);
      if (value.length > MAX_ITEMS) fail(`use ${MAX_ITEMS} or fewer.`);
      out[key] = value.map((item, i) => cleanFields(itemFields, item, uploadsUrl, `${one} ${i + 1}, `));
    } else if (type === 'stars') {
      if (!Number.isInteger(value) || value < 1 || value > 5) fail('choose 1 to 5.');
      out[key] = value;
    } else {
      const text = typeof value === 'string' ? value.replace(/\r\n/g, '\n').trim() : '';
      const limit = max ?? (type === 'text' ? 2000 : 200);
      if (!text && !optional) fail('this can’t be empty.');
      if (text.length > limit) fail(`keep it under ${limit} characters.`);
      if (type === 'image' && !/^\/assets\/[\w.-]+$/.test(text) && !(uploadsUrl && text.startsWith(uploadsUrl))) {
        fail('upload a photo.');
      }
      out[key] = text;
    }
  }
  return out;
}

/** Returns only known fields, or throws an Error whose message can be shown to the admin. */
export function cleanSection(section, input, uploadsUrl) {
  if (!Object.hasOwn(SECTIONS, section)) throw new Error('Unknown section.');
  return cleanFields(SECTIONS[section].fields, input, uploadsUrl);
}
