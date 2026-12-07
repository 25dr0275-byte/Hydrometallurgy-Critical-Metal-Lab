# Hydrometallurgy and Critical Metal Processing Laboratory — website

Public website of the Hydrometallurgy and Critical Metal Processing Laboratory, Department of Fuel, Minerals and Metallurgical Engineering, IIT (ISM) Dhanbad.

Live site (GitHub Pages): https://25dr0275-byte.github.io/Hydrometallurgy-Critical-Metal-Lab/

It is a plain static site: HTML, one CSS file and two small JavaScript files. There is no build step and nothing to install.

## Site map

| Page | File |
|---|---|
| Home | `index.html` |
| About Us (vision, mission, objectives) | `about.html` |
| Research Areas (8 themes, each with an anchor such as `research.html#ndfeb`) | `research.html` |
| Facilities | `facilities.html` |
| Publications (searchable, filter by year) | `publications.html` |
| People | `members.html` |
| Projects | `activities.html` |
| News | `news.html` |
| Contact and academic opportunities | `contact.html` |
| Image credits | `credits.html` |
| Not-found page | `404.html` |

`members.html` and `activities.html` keep their original file names so existing links keep working.

## Updating content (the everyday task)

**People, publications, projects, news, the lab email and the logo are all edited in one file: `assets/data.js`.** No HTML editing is needed.

On GitHub: open `assets/data.js` → click the pencil icon → edit → **Commit changes**. The site updates within a few minutes.

### Add a publication
Inside `publications: [ ... ]` add:
```js
{ year:2026, title:"Full paper title", authors:"S. Mitra, A. Author", venue:"Hydrometallurgy",
  volume:"225", pages:"106xxx", doi:"10.1016/j.hydromet.2026.xxxxx", url:"", type:"journal" },
```
The DOI becomes a link automatically. Entries are sorted by year.

### Add or update a person
Inside `people: [ ... ]`:
```js
{ group:"scholars", name:"Full Name", role:"PhD Research Scholar",
  interests:"Short list of research interests", photo:"assets/img/people/full-name.jpg",
  links:{ email:"name@iitism.ac.in", scholar:"https://scholar.google.com/...", orcid:"https://orcid.org/..." } },
```
`group` is one of `pi`, `scholars`, `team`, `associates`, `collaborators`. Put square photos (about 400×400 px, JPG) in `assets/img/people/`. Without a photo, initials are shown.

### Add news or a project
```js
news: [ { date:"2026-12-15", title:"Paper accepted in ...", text:"One-sentence summary.", link:"" } ]
projects: [ { title:"", funder:"", investigators:"", duration:"2026–2029", status:"Ongoing", summary:"" } ]
```

### Contact details and the official logo
In `site: { ... }` fill in `email`, `phone`, `room`. Once use of the official IIT (ISM) Dhanbad logo is approved, upload the official file to `assets/img/brand/` and set `logo:"assets/img/brand/iitism-logo.png"`. Never redraw or recolour the logo.

## Editing page text
Research descriptions, facility descriptions and the About page are written directly in the HTML files. Search for the sentence you want to change and edit it in place. The header and footer are repeated in every HTML file, so a change to the navigation must be made in all ten files.

## Images
- `assets/img/research/*.svg` — original vector illustrations made for this site (schematic scientific artwork, not photographs).
- Photographs of metals, minerals, magnets, batteries and e-waste are openly licensed images from Wikimedia Commons, loaded from Wikimedia's servers. Their sources and licences are listed on `credits.html`; keep that page when changing photos.
- `assets/img/og-image.jpg` — preview image shown when the site is shared on social media.
- To use a photograph instead of an illustration, add an optimised JPG or WebP (under ~300 KB, about 1600 px wide) and change the `src` of the relevant `<img>`.
- Laboratory photographs should be real photographs of the lab, taken with permission. Do not present AI-generated images as photos of the facility.

Suggested prompts if you want AI-generated concept art (label it as illustrative on the page):
- Hero: "Cinematic macro photograph of polished rare earth metal fragments and glowing metallic particles suspended in a blue-teal solution, dark navy laboratory background, shallow depth of field, scientific editorial style, 16:9"
- Hydrometallurgy: "Jacketed glass leaching reactor with overhead stirrer in a modern laboratory, teal liquid, soft blue lighting, editorial science photography"
- NdFeB recycling: "Close-up of nickel-coated neodymium magnets and magnet fragments on a dark slate surface, cool blue rim light, studio product photography"
- Battery recycling: "Disassembled lithium-ion cells and black mass powder in laboratory glassware, dark background, blue accent lighting"
- AI in metallurgy: "Abstract visualisation of a predictive model surface over a metallurgical reactor schematic, navy and cyan, clean data-visualisation style"

## Design tokens
Colours and fonts are defined at the top of `assets/style.css` (`:root { ... }`). Fonts: Manrope (headings) and IBM Plex Sans (body), loaded from Google Fonts.

## Publishing (GitHub Pages)
Settings → Pages → Source: **Deploy from a branch**, branch **main**, folder **/(root)**. Every commit to `main` republishes the site.

## Before treating the site as official
- Ask Dr. Aarti Kumari to review her profile (taken from her official IIT (ISM) faculty page) in `assets/data.js`.
- Add verified designations, interests and photographs for all members.
- Add verified publications, projects, facilities/equipment and contact details.
- Obtain approval before using the official IIT (ISM) logo, institute branding or campus photographs.
- Have the laboratory and institute review all text before launch.

Unverified details are shown as clearly marked placeholders.
