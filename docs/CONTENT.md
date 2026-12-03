# Content & data

## src/data/site.ts (single source for site-wide info)
```ts
export const site = {
  name: 'Solution Cat Ltd.',
  tagline: '', // TBD
  description: 'Software company in Dhaka building Android, iOS and web apps — our own products used by 20M+ people, and custom apps for clients.',
  contact: {
    email: 'info@solutioncat.com',
    phone: '+8801786113355',
    address: '51/a/8, Civil Shelter, Flat B1, 1st Floor, Testuri Bazar Chalk, West Raja Bazar, Panthapath, Dhaka 1215',
    mapUrl: 'https://maps.google.com/?q=Solution+Cat+Limited+Dhaka',
  },
  socials: [ // brand hover color per icon
    { name: 'Facebook',  url: 'https://www.facebook.com/solution.cat',          color: '#1877F2' },
    { name: 'LinkedIn',  url: 'https://www.linkedin.com/company/solutioncat',    color: '#0A66C2' },
    { name: 'Instagram', url: 'https://www.instagram.com/solutioncatltd/',        color: '#E4405F' },
    { name: 'X',         url: 'https://twitter.com/thesolutioncat',              color: '#000000' },
  ],
  stores: {
    appStore:  'https://apps.apple.com/us/developer/solution-cat-limited/id987143880',
    playStore: 'https://play.google.com/store/apps/developer?id=Solution%20Cat%20Ltd',
  },
  stats: [
    { value: 20, suffix: '+', label: 'Apps' },
    { value: 20, suffix: 'M+', label: 'Users' },
    { value: 30, suffix: 'M+', label: 'Downloads' },
    { value: 8,  suffix: '',  label: 'Top-Chart Apps' },
  ],
  bookingUrl: import.meta.env.PUBLIC_BOOKING_URL || '', // optional
  credit: { label: '</ Salman >', url: 'https://salmansayeed.dev' },
};
```
Verify the Google Maps link points at the right pin (old site used an embed for "Solution Cat Limited").

## Collections (src/content.config.ts)
**products** — `src/content/products/<slug>.md`
- name, slug, platforms: ('android'|'ios'|'web')[], shortDescription, icon (image), cover/screenshot (image),
  appStoreUrl?, playStoreUrl?, webUrl?, featured: boolean, order: number, appStoreId? (for rating lookup), rating?, ratingCount? (manual for Play)
- body = long description (detail page)

**jobs** — `src/content/jobs/<slug>.md`
- title, department, type ('Full-time'|'Part-time'|'Internship'|'Contract'), location, experience, date? (posting date — sorting + JobPosting datePosted; build date if omitted), deadline?, open: boolean (false = not built), applyEmail? ("Prefer email?" line; default site.contact.email)
- body = description, responsibilities, requirements

**blog** — `src/content/blog/<slug>.md|mdx`
- title, description, date, updated?, author (reference → team), cover (image), tags: string[], draft: boolean
- computed: reading time

**team** — `src/content/team/<slug>.md`
- name, role, photo? (image, 4:5 — omit → initials avatar), order, leadership (boolean, default false → larger cards row), showOnTeam (boolean, default true; false = hidden from the About team grid but still usable as a blog author), socials (all optional: facebook, linkedin, github, email — only filled ones render an icon)

## Known products (from old site — verify links, get fresh icons/screenshots from store listings)
| App | Platform | Link |
|---|---|---|
| Photo Blur | iOS | https://apps.apple.com/us/app/photo-blur-background-effect/id1532687552 |
| No Crop Photo | iOS | https://apps.apple.com/us/app/no-crop-photo-video-editor/id1495623493 |
| Coloring Book | iOS | https://apps.apple.com/us/app/coloring-book-recolor-mandala/id1259167189 |
| Photo Collage | iOS | https://apps.apple.com/us/app/photo-collage-maker-live-stich/id998170761 |
| Mp3 Cutter | Android | https://play.google.com/store/apps/details?id=com.bluefishapp.mp3cutter |
| Video to Audio | Android | https://play.google.com/store/apps/details?id=com.bluefishapp.videotoaudio |
| Color Splash | Android | https://play.google.com/store/apps/details?id=com.bluefishapp.colorsplash |
Featured on home (4): Photo Blur, No Crop Photo, Coloring Book, Mp3 Cutter (until client says otherwise).

## Team (from old site — photos outdated, use placeholders)
Asif Amin — CEO · Asaduzzaman Khan — Managing Director · Amit Sarkar — iOS Developer · Mehedi Hasan — iOS Developer · Sabet Chowdhury — Android Developer · Meraj Rahman — UX/UI Designer · Rihan Habib — Software Tester

## Company facts
- Incorporated 2016 under the Companies Act (Act XVIII) of Bangladesh.
- Builds own free + subscription apps on App Store and Google Play; several top-charted on iOS.
- Also takes client projects (Android, iOS, web).
- Old site copy is weak/outdated (Lorem Ipsum blog posts, mismatched service text) — do not reuse verbatim; rewrite.
