// Site search, shared by the header suggestions and the results page.
// Each entry: type, list, path, title field, other fields to look in
const SOURCES = [
  ['Country', 'countries', '/countries/', 'name', ['intro', 'overview', 'programmes']],
  ['University', 'universities', '/universities/', 'name', ['city', 'subjects', 'programmes']],
  ['News', 'news', '/news/', 'title', ['excerpt', 'category']],
  ['Scholarship', 'scholarships', '/resources#', 'title', ['description', 'level']],
  ['Guide', 'guides', '/guides/', 'title', ['excerpt', 'topic', 'body']],
  ['Academic', 'profiles', '/spotlight/', 'name', ['university', 'field', 'bio']],
]

export const searchWords = (q) => q.toLowerCase().split(/\s+/).filter(Boolean)

// Every word must appear somewhere. Matches in the title come first, best of all at its start.
export function searchSite(live, q) {
  const words = searchWords(q)
  if (!words.length) return []
  const phrase = words.join(' ')
  const countries = Object.fromEntries(live.countries.map((c) => [c.id, c.name]))
  return SOURCES.flatMap(([type, list, path, titleField, fields]) => live[list].flatMap((i) => {
    const title = i[titleField]
    const name = title.toLowerCase()
    const text = [title, i.country, countries[i.country], ...fields.flatMap((f) => i[f])].filter(Boolean).join(' ').toLowerCase()
    if (!words.every((w) => text.includes(w))) return []
    const rank = name.startsWith(phrase) ? 0 : words.every((w) => ` ${name}`.includes(` ${w}`)) ? 1 : words.every((w) => name.includes(w)) ? 2 : 3
    return [{ type, title, rank, to: path + i.id, image: i.flag || i.image || i.photo, flag: !!i.flag, text: i.excerpt ?? i.intro ?? i.bio ?? i.description ?? i.city }]
  })).sort((a, b) => a.rank - b.rank)
}
