// Starting wording, photos and lists. The admin panel saves changes to site_settings in the
// database, and anything saved there replaces the value here.
export const DEFAULT_LISTS = {
  topics: ['Embassy Announcement', 'Student Visa', 'Immigration Policy', 'Student Regulations', 'Admissions', 'Financial Requirements', 'Deadlines'],
  subjects: ['Business', 'Computer Science', 'Engineering', 'Medicine & Health', 'Law', 'Arts & Design', 'Natural Sciences', 'Social Sciences'],
  levels: ['Foundation', 'Bachelor', 'Master', 'PhD'],
  intakes: ['January', 'February', 'May', 'September', 'October'],
  feeLimits: ['5000', '10000', '20000', '30000'],
}

export const DEFAULTS = {
  ...DEFAULT_LISTS,

  countriesText: 'Choose a destination to see its universities, entry requirements, costs and visa steps.',
  universitiesText: 'Search by country, subject, degree level, tuition fee and intake.',
  newsText: 'Embassy announcements, visa changes, admissions news and deadlines.',
  visaText: 'What you will usually need, by destination.',
  spotlightText: 'Researchers, professors and scientists whose work is making a difference around the world.',
  resourcesText: 'Guides, scholarships and deadlines to help you plan your application.',
  visaNotice: 'Visa rules change often. Always confirm the current requirements with the official embassy or immigration authority before you apply or pay.',

  consultTitle: 'Talk through your plans',
  consultText: 'Tell us where you would like to study and what you need help with. We can guide you on destinations, applications and visa preparation.',
  consultImage: '/images/friends.jpg',
  newsletterTitle: 'Get study abroad updates by email',
  newsletterText: 'Embassy news, scholarships and deadlines, straight to your inbox.',

  contactText: 'Send us your question and tell us where you would like to study.',
  contactImage: '/images/students.jpg',

  aboutText: 'An international education platform for students planning to study abroad.',
  aboutImage: '/images/campus-1.jpg',
  aboutPhoto: '/images/friends.jpg',
  mission: 'To give students informative, reliable and up-to-date resources about studying abroad, all in one place.',
  vision: 'To become a trusted platform for students who are planning to pursue higher education abroad.',
  objectives: [
    'Explore: Help students explore study destinations and universities.',
    'Announce: Share embassy and visa announcements clearly.',
    'Explain: Explain admission requirements in plain language.',
    'Celebrate: Highlight global research and academic achievement.',
  ],
  service1: 'Choosing a destination and course: Compare countries by cost, course length and intakes.',
  service2: 'Preparing application documents: Learn what admissions teams look for.',
  service3: 'Understanding student visa steps: See what each destination usually asks for.',
  service4: 'Finding scholarship opportunities: Check funding options and closing dates.',
  commitment: 'We believe that access to clear information should not depend on where a student comes from. We aim to point readers to official sources so they can make confident decisions.',

  privacy: [
    'This is placeholder text. Replace it with a policy reviewed for the countries you operate in.',
    'The final policy should explain what the contact and newsletter forms collect, why, how long it is kept, who can see it, and how analytics cookies are used.',
  ],
  terms: [
    'This is placeholder text. Replace it with your reviewed terms.',
    'The final terms should cover acceptable use, ownership of content, links to other websites and limits of responsibility.',
  ],
  disclaimer: [
    'University Insider provides general information only. It is not an embassy, immigration authority or university, and nothing here is legal or immigration advice.',
    'Requirements, fees and deadlines can change without notice. Always confirm details with the official source before applying or paying.',
    'The universities, academics, scholarships and news in this preview are fictional samples.',
  ],
}

// "Title: description" as [title, description]
export const splitTitle = (line) => {
  const i = line.indexOf(':')
  return i < 0 ? [line, ''] : [line.slice(0, i).trim(), line.slice(i + 1).trim()]
}
