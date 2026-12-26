// Starter content. Universities, academics, scholarships and news are FICTIONAL samples:
// replace them (in the admin panel or here) before the site goes live.
const img = (n) => `/images/${n}.jpg`

export const LEVELS = ['Foundation', 'Bachelor', 'Master', 'PhD']
export const INTAKES = ['January', 'February', 'May', 'September', 'October']
export const SUBJECTS = ['Business', 'Computer Science', 'Engineering', 'Medicine & Health', 'Law', 'Arts & Design', 'Natural Sciences', 'Social Sciences']
export const NEWS_CATEGORIES = ['Embassy Announcement', 'Student Visa', 'Immigration Policy', 'Student Regulations', 'Admissions', 'Financial Requirements', 'Deadlines']

const countries = [
  {
    id: 'united-kingdom', name: 'United Kingdom', flag: '/flags/gb.svg', image: img('uk'),
    intro: 'Historic universities, one-year master’s degrees and a truly global student community.',
    overview: 'The United Kingdom combines centuries of academic tradition with modern, research-led teaching. Courses are focused and comparatively short: most bachelor’s degrees in England take three years, and most taught master’s degrees take one.',
    why: ['Shorter degrees can reduce total living costs', 'Qualifications recognised worldwide', 'Large and established international student community', 'Strong links between universities and industry'],
    programmes: ['Business and Finance', 'Computer Science', 'Law', 'Engineering', 'Creative Arts'],
    admission: ['Recognised school-leaving certificate or bachelor’s degree', 'Evidence of English language ability', 'Personal statement', 'Academic references'],
    tuition: 'Fees are set by each university and vary by subject. Laboratory and clinical courses usually cost more than classroom-based ones.',
    visa: ['Confirmation of Acceptance for Studies (CAS) from a licensed sponsor', 'Valid passport', 'Proof of funds for tuition and living costs', 'Tuberculosis test result, for residents of listed countries'],
    process: ['Shortlist courses and check entry requirements', 'Apply through UCAS (undergraduate) or directly to the university (most postgraduate courses)', 'Accept your offer and pay any deposit', 'Receive your CAS and apply for the Student visa'],
    intakes: ['September', 'January'], featured: true, status: 'published',
  },
  {
    id: 'canada', name: 'Canada', flag: '/flags/ca.svg', image: img('canada'),
    intro: 'Welcoming cities, respected colleges and universities, and spectacular nature.',
    overview: 'Canada offers high teaching standards across universities, colleges and polytechnics, with study available in English and French. Education is run by the provinces, so rules and application routes differ by region.',
    why: ['Wide choice of academic and applied programmes', 'Multicultural campuses and cities', 'Co-op programmes that combine study with paid work', 'Study in English or French'],
    programmes: ['Information Technology', 'Health Sciences', 'Engineering', 'Business Administration', 'Environmental Science'],
    admission: ['Academic transcripts', 'English or French language test', 'Statement of purpose', 'References, for graduate courses'],
    tuition: 'Fees depend on the province, institution and programme. Colleges are often less expensive than research universities.',
    visa: ['Letter of acceptance from a designated learning institution', 'Provincial or territorial attestation letter, where required', 'Proof of financial support', 'Biometrics and, if requested, a medical exam'],
    process: ['Choose a designated learning institution', 'Apply directly or through the provincial portal', 'Receive your letter of acceptance', 'Apply online for a study permit'],
    intakes: ['September', 'January', 'May'], featured: true, status: 'published',
  },
  {
    id: 'germany', name: 'Germany', flag: '/flags/de.svg', image: img('germany'),
    intro: 'World-class engineering and research, with low or no tuition at many public universities.',
    overview: 'Germany is known for engineering, science and applied research. Many public universities charge no general tuition fee, only a semester contribution, although some states and programmes do charge international students.',
    why: ['Low or no tuition at many public universities', 'Strong engineering and research culture', 'Growing range of English-taught master’s degrees', 'Central location in Europe'],
    programmes: ['Mechanical Engineering', 'Computer Science', 'Automotive Engineering', 'Natural Sciences', 'Economics'],
    admission: ['Recognised higher education entrance qualification', 'German or English language certificate, depending on the course', 'Certified copies and translations of documents', 'APS certificate, for applicants from certain countries'],
    tuition: 'Many public universities charge only a semester contribution. Private universities and some public programmes charge full tuition.',
    visa: ['University admission letter', 'Proof of financial resources, commonly a blocked account', 'Health insurance', 'Valid passport and academic documents'],
    process: ['Check that your qualification is recognised', 'Apply through uni-assist or directly to the university', 'Arrange proof of funds and health insurance', 'Apply for the national student visa at the German mission'],
    intakes: ['October'], featured: true, status: 'published',
  },
  {
    id: 'italy', name: 'Italy', flag: '/flags/it.svg', image: img('italy'),
    intro: 'Home to some of the world’s oldest universities, and a leader in art, design and architecture.',
    overview: 'Italy brings together a remarkable cultural heritage and a broad public university system. Fees at public universities are often linked to family income, and regional scholarships support many students.',
    why: ['Income-based fees at many public universities', 'Regional scholarships for eligible students', 'Outstanding for design, fashion and architecture', 'Increasing number of English-taught degrees'],
    programmes: ['Architecture', 'Fashion and Design', 'Medicine', 'Engineering', 'History of Art'],
    admission: ['School-leaving certificate or bachelor’s degree', 'Declaration of value or comparability statement, if requested', 'Italian or English language certificate', 'Entrance test, for some programmes'],
    tuition: 'Public university fees are often calculated from family income. Private universities set their own fees.',
    visa: ['Pre-enrolment through the Universitaly portal', 'Proof of accommodation', 'Proof of financial means', 'Health insurance'],
    process: ['Apply to the university', 'Complete pre-enrolment on Universitaly', 'Apply for a type D study visa', 'Request a residence permit after arrival'],
    intakes: ['September'], featured: true, status: 'published',
  },
  {
    id: 'hungary', name: 'Hungary', flag: '/flags/hu.svg', image: img('hungary'),
    intro: 'Affordable European degrees, respected medical schools and the charm of Budapest.',
    overview: 'Hungary offers a wide choice of English-taught degrees at moderate cost. It is particularly well known for medicine, and for the government-funded Stipendium Hungaricum scholarship.',
    why: ['Moderate tuition and living costs', 'Well-known English-taught medical degrees', 'Stipendium Hungaricum scholarship programme', 'Member of the Schengen Area'],
    programmes: ['Medicine', 'Dentistry', 'Computer Science', 'Agricultural Sciences', 'International Relations'],
    admission: ['School-leaving certificate or bachelor’s degree', 'English language certificate', 'Entrance exam or interview, for some courses', 'Motivation letter'],
    tuition: 'Fees vary by programme. Medicine and dentistry cost noticeably more than most other subjects.',
    visa: ['Letter of admission', 'Proof of accommodation', 'Proof of financial means', 'Health insurance'],
    process: ['Choose an English-taught programme', 'Apply online to the university', 'Pay the required fees and receive your admission letter', 'Apply for a residence permit for studies'],
    intakes: ['September', 'February'], featured: true, status: 'published',
  },
  {
    id: 'malaysia', name: 'Malaysia', flag: '/flags/my.svg', image: img('malaysia'),
    intro: 'A modern, multicultural hub with English-taught degrees and international branch campuses.',
    overview: 'Malaysia is one of Asia’s established study destinations. Students can choose from public universities, private universities and branch campuses of overseas institutions, with many courses taught in English.',
    why: ['Affordable living costs', 'Many courses taught in English', 'Branch campuses of international universities', 'Diverse culture and food'],
    programmes: ['Business', 'Information Technology', 'Hospitality and Tourism', 'Engineering', 'Islamic Finance'],
    admission: ['Academic transcripts', 'English language test', 'Passport copy', 'Research proposal, for research degrees'],
    tuition: 'Fees differ widely between public universities, private universities and branch campuses.',
    visa: ['Offer letter from an approved institution', 'Visa approval through Education Malaysia Global Services (EMGS)', 'Medical screening', 'Health insurance'],
    process: ['Apply to an approved institution', 'The institution submits your EMGS application', 'Receive your visa approval letter', 'Travel and complete the student pass process'],
    intakes: ['February', 'May', 'September'], featured: true, status: 'published',
  },
]

const uni = (id, name, country, city, image, fee, ranking, levels, subjects, intakes, deadline, featured) => ({
  id, name, country, city, image: img(image), logo: '', fee, ranking, levels, subjects, intakes, deadline, featured, status: 'published',
  about: `${name} is a sample university profile created to demonstrate this website. Replace this text with a verified introduction to the institution, its campus and its academic strengths.`,
  programmes: subjects.flatMap((s) => levels.filter((l) => l !== 'Foundation').slice(0, 2).map((l) => `${l} in ${s}`)),
  admission: ['Completed previous qualification with transcripts', 'English language test result', 'Personal statement or motivation letter', 'Valid passport'],
  applyUrl: 'https://example.com',
})

const universities = [
  uni('thamesbridge-university', 'Thamesbridge University', 'united-kingdom', 'London', 'campus-1', 24500, 84, ['Foundation', 'Bachelor', 'Master', 'PhD'], ['Business', 'Law', 'Computer Science'], ['September', 'January'], '2027-01-29', true),
  uni('northmere-university', 'Northmere University', 'united-kingdom', 'Leeds', 'columns', 18900, 210, ['Bachelor', 'Master'], ['Engineering', 'Arts & Design'], ['September'], '2027-06-30', false),
  uni('lakehurst-polytechnic', 'Lakehurst Polytechnic', 'canada', 'Toronto', 'campus-2', 21000, 156, ['Bachelor', 'Master'], ['Computer Science', 'Engineering'], ['September', 'January', 'May'], '2027-02-15', true),
  uni('rheinwald-technical-university', 'Rheinwald Technical University', 'germany', 'Cologne', 'campus-3', 700, 62, ['Bachelor', 'Master', 'PhD'], ['Engineering', 'Natural Sciences', 'Computer Science'], ['October'], '2027-07-15', true),
  uni('pontevero-university', 'Pontevero University', 'italy', 'Bologna', 'library', 3200, 190, ['Bachelor', 'Master', 'PhD'], ['Arts & Design', 'Social Sciences'], ['September'], '2027-04-20', true),
  uni('dunahegy-university', 'Dunahegy University', 'hungary', 'Budapest', 'books', 7800, 305, ['Bachelor', 'Master'], ['Medicine & Health', 'Social Sciences'], ['September', 'February'], '2027-05-31', true),
  uni('seri-langit-university', 'Seri Langit University', 'malaysia', 'Kuala Lumpur', 'lecture', 5600, null, ['Foundation', 'Bachelor', 'Master'], ['Business', 'Computer Science'], ['February', 'May', 'September'], '2027-03-31', true),
]

const body = (topic) => [
  `This is sample copy showing how ${topic} would appear on University Insider. It does not describe a real announcement.`,
  'A finished article would explain what has changed, who is affected and from which date, and would link to the official source so that students can confirm the details themselves.',
  'Always check the relevant embassy, immigration authority or university website before you apply or make a payment.',
]
const story = (id, title, category, country, date, image, excerpt, featured = false) => ({ id, title, category, country, date, image: img(image), excerpt, body: body(excerpt.charAt(0).toLowerCase() + excerpt.slice(1).replace(/\.$/, '')), featured, status: 'published' })

const news = [
  story('sample-uk-visa-appointments', 'Additional student visa appointments announced for the spring intake', 'Embassy Announcement', 'united-kingdom', '2026-12-22', 'uk', 'An update on visa appointment availability for students.', true),
  story('sample-canada-permit-documents', 'Study permit checklist: what to prepare before you apply', 'Student Visa', 'canada', '2026-12-19', 'paperwork', 'A summary of study permit documents.'),
  story('sample-germany-funds', 'Proof-of-funds guidance refreshed for new applicants', 'Financial Requirements', 'germany', '2026-12-17', 'germany', 'A change to financial evidence guidance.'),
  story('sample-italy-pre-enrolment', 'Pre-enrolment for the new academic year: key steps explained', 'Admissions', 'italy', '2026-12-14', 'italy', 'An overview of the pre-enrolment process.'),
  story('sample-hungary-scholarship', 'Scholarship application window: dates to put in your calendar', 'Deadlines', 'hungary', '2026-12-11', 'hungary', 'A reminder about scholarship application dates.'),
  story('sample-malaysia-pass', 'Student pass renewals: how the process works', 'Student Regulations', 'malaysia', '2026-12-08', 'malaysia', 'A guide to student pass renewal rules.'),
  story('sample-uk-policy', 'What a policy review could mean for international graduates', 'Immigration Policy', 'united-kingdom', '2026-12-03', 'columns', 'An explainer on immigration policy for graduates.'),
]

const person = (id, name, designation, university, field, bio, achievements, featured = true) => ({ id, name, designation, university, field, bio, achievements, photo: '', featured, status: 'published' })
const profiles = [
  person('amara-lindqvist', 'Prof. Amara Lindqvist', 'Professor of Climate Science', 'Thamesbridge University', 'Climate modelling', 'Sample profile of a climate scientist studying how coastal cities adapt to rising seas.', ['Leads an international coastal research group', 'Published an open climate data toolkit']),
  person('tomasz-veraldi', 'Dr Tomasz Veraldi', 'Associate Professor', 'Pontevero University', 'Digital heritage', 'Sample profile of a researcher who uses 3D imaging to preserve historic buildings.', ['Created a digital archive of endangered sites', 'Recipient of a sample teaching award']),
  person('nadia-rahimzadeh', 'Prof. Nadia Rahimzadeh', 'Chair of Biomedical Engineering', 'Rheinwald Technical University', 'Medical devices', 'Sample profile of an engineer developing low-cost diagnostic tools for rural clinics.', ['Designed a portable diagnostic device', 'Mentors early-career engineers']),
  person('kelvin-osterhaus', 'Dr Kelvin Osterhaus', 'Senior Research Scientist', 'Lakehurst Polytechnic', 'Machine learning', 'Sample profile of a computer scientist working on trustworthy AI for education.', ['Built an open-source tutoring platform', 'Keynote speaker at academic conferences']),
  person('mei-suryani', 'Dr Mei Suryani', 'Lecturer and Researcher', 'Seri Langit University', 'Sustainable tourism', 'Sample profile of a social scientist studying community-led tourism.', ['Advises local community projects', 'Published a field guide for students'], false),
]

const scholarships = [
  { id: 'global-scholars-award', title: 'Global Scholars Award (sample)', country: 'united-kingdom', level: 'Master', value: 'Partial tuition', deadline: '2027-02-28', url: 'https://example.com', description: 'Sample listing for a merit-based award open to international master’s students.', featured: true, status: 'published' },
  { id: 'rheinwald-research-grant', title: 'Rheinwald Research Grant (sample)', country: 'germany', level: 'PhD', value: 'Monthly stipend', deadline: '2027-03-15', url: 'https://example.com', description: 'Sample listing for doctoral funding in science and engineering.', featured: true, status: 'published' },
  { id: 'danube-excellence-scholarship', title: 'Danube Excellence Scholarship (sample)', country: 'hungary', level: 'Bachelor', value: 'Full tuition', deadline: '2027-01-20', url: 'https://example.com', description: 'Sample listing for a full-tuition undergraduate scholarship.', featured: true, status: 'published' },
]

const guides = [
  { id: 'choose-a-destination', title: 'How to choose the right study destination', topic: 'Planning', date: '2026-12-10', image: img('canada'), excerpt: 'Compare cost, language, course length and lifestyle before you decide.', body: ['Start with your course rather than the country. Look for programmes that match your academic background and career plans, then compare where they are offered.', 'Next, work out the full cost: tuition, accommodation, insurance, visa fees and travel. A shorter course in a more expensive country can sometimes cost less overall.', 'Finally, think about daily life. Climate, language, distance from home and support for international students all affect how well you settle in.'], featured: true, status: 'published' },
  { id: 'write-a-personal-statement', title: 'Writing a personal statement that sounds like you', topic: 'Applications', date: '2026-12-05', image: img('students'), excerpt: 'Structure, tone and the mistakes admissions teams see most often.', body: ['Open with a specific reason for choosing the subject: a project, a problem or a question that caught your interest.', 'Use evidence. One well-explained example says more than a list of qualities.', 'Leave time to edit, and ask someone who knows you well whether it sounds like you.'], featured: true, status: 'published' },
  { id: 'prepare-visa-documents', title: 'Preparing your visa documents without the stress', topic: 'Visa', date: '2026-11-28', image: img('paperwork'), excerpt: 'Build a simple checklist and avoid last-minute surprises.', body: ['Begin with the official checklist for your destination, and note which documents need translation or certification.', 'Check that names and dates match exactly across your passport, transcripts and financial documents.', 'Keep a scanned copy of everything you submit.'], featured: true, status: 'published' },
]

const team = [1, 2, 3].map((n) => ({ id: `team-member-${n}`, name: 'Name to be added', role: 'Role to be added', bio: '', photo: '', status: 'published' }))

const settings = {
  heroTitle: 'Your Gateway to Global Education',
  heroText: 'Explore universities, international student updates and study abroad opportunities from one trusted platform.',
  heroImage: img('graduation'),
  breaking: ['Sample alert: spring intake applications are closing soon', 'Sample alert: check the latest visa document checklist before you apply'],
  logo: '',
  intro: 'University Insider brings together university information, scholarships, embassy updates and academic achievements for students planning to study abroad.',
  email: 'hello@example.com', phone: '+00 000 000 0000', whatsapp: '', address: 'Office address to be added',
  facebook: 'https://www.facebook.com/', instagram: 'https://www.instagram.com/', linkedin: 'https://www.linkedin.com/', youtube: 'https://www.youtube.com/',
}

export const seed = { countries, universities, news, profiles, scholarships, guides, team, inquiries: [], subscribers: [], settings }
