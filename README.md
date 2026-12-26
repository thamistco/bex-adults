# Adults around Bexhill

A one-page guide to adult activities around Bexhill-on-Sea, Hastings,
St Leonards, Eastbourne, Battle, Hailsham and nearby villages: sport,
social groups, classes, wellbeing, volunteering, community, faith and
mum friends.
Built as a standalone single file, in the style of the family
activities page. 409 listings as of 26 December 2026 (149 confirmed,
238 call first, 22 unverified).

## Files

| File | What it is |
| --- | --- |
| `index.html` | The whole page: styles, script and the activity data. |
| `images/` | Photos (16:9 WebP, at most 800 px wide), each from the provider's own site. |
| `manifest.webmanifest` | Web app manifest so the site can be installed as an app on a phone home screen. |
| `sw.js` | Service worker: caches the page, manifest, icons and photos so the installed app opens offline after the first visit. |
| `images/icon-192.png`, `images/icon-512.png`, `images/icon-maskable-512.png`, `images/apple-touch-icon.png` | App icons generated from the beach logo (192 and 512 for Android, a maskable 512 for adaptive icons, 180 for iPhone home screens). |

## Install as an app

The site can be added to a phone home screen and opens like an app
(standalone, no browser chrome) with the beach logo as its icon.
Android (Chrome): open the site, tap the three-dot menu, then "Add to
Home screen" (or "Install app" when offered). iPhone (Safari): open
the site, tap Share, then "Add to Home Screen". The service worker
caches the page on the first visit, so the app opens offline
afterwards. When `index.html` changes, bump the `CACHE` version in
`sw.js` so the next visit picks up the new version.

## How it works

Each activity is written once, in the `ACTIVITIES` list in `index.html`.
Each dated session is listed in that activity's `sessions`. Tabs:

- **Today** — today's sessions, with an Up next hero.
- **Week** — the next 7 days, grouped by day, then town, then time.
- **All** — every activity, grouped by town, with category and Free filters. Listings with no dated session (clubs, by arrangement) sit in their own "Always on / by arrangement" group at the end.
- **Saved** — starred activities, kept in the browser's local storage.

Cards show the next session time, venue, price, travel time from
Bexhill and a verification status. Tapping a card opens a detail sheet
with the full note, booking link or phone number, source and the date
it was checked. The detail sheet also has a Directions link (Google
Maps search for the venue address) and, where the session has a start
and end time, an Add to calendar link (Google Calendar). There is no
search box yet: the family page has none to copy, so search is a
proposal for a later pass.

Verification status: **Confirmed** means the day, time and price were
checked against the provider's own live source for the date shown.
**Call first** means phone to confirm before going. **Unverified**
means at least one detail could not be confirmed from the provider's
own source; the note names the gap. Nothing unverified is stated as
fact.

Listing order within a day: Bexhill, St Leonards, Hastings, nearby
villages, Eastbourne, Battle, Hailsham; within a town, by start time.

## Rules

- No church-run groups or activities. Secular groups that merely hire
  a church hall are fine and are named as such.
- Real photos only, from the provider's own site. No stock photos
  passed off as the venue, no guessed image URLs.
- Never put any person's real name, email, phone, home address or
  workplace into this page. Travel times are given from Bexhill; the
  travel origin is not published on the page.
- Pub venues are named plainly so readers can decide; they are not
  excluded.
- No bacon or pork-centred listings. Food listings flag pork and halal
  status where it is known or unverified; the Curry Club halal question
  is still open with the user.

## Look

Beach theme colour scheme (sea-blue accent #0f5e7a on pale sand
#f6f1e7 in light mode, bright sea aqua #7fd4e8 on deep sea #0b1f26 in
dark mode). The header carries an original inline-SVG logo: a deep
sea-blue rounded square with a sand sun over two waves and a sand
strip at the bottom. No stock logos, no copied branding.
Category label and town divider colours pass WCAG AA contrast (4.5:1)
on the card surface in both light and dark mode; the light and dark
values differ where one value cannot pass in both. The full audit
(72 checks, all passing) is re-run whenever a colour changes.

## Freshness

Listings were last checked on 26 December 2026 (185 of the 361 existing
listings re-verified against fresh provider sources that day; the rest keep
their earlier verified dates where provider pages returned HTTP 429,
stale crawls or no extractable detail, with no downgrade on fetch failure
alone). That pass removed 1 listing (Bexhill Foodbank volunteering,
facilitated by Church Together in Bexhill and local churches, so
church-run under the no-church-run rule), added 49 new listings
(networking and business workshops in Hastings, Eastbourne and Bexhill,
Sussex Wildlife Trust fungi film and bird safari at Rye Harbour, Hastings
Fat Tuesday February events, Embroiderers' Guild workshops, Tanto Tango
Eastbourne (unverified for 2027), Beauport Park and Wellshurst golf,
Shipwreck Museum Hastings, Ramblers wellbeing walk St Leonards, Royal
Hippodrome front-of-house volunteering, Egerton Park, Bexhill and Battle
tennis, Bexhill, Hastings Priory and Battle cricket, Wealden Hub padel
and football, Hailsham short mat and outdoor bowls, Hampden Park and
St Leonards bowls, Eastbourne women's rugby, Hailsham and Hastings
boxing, martial arts in Bexhill, Eastbourne and Hailsham, Eastbourne
sailing, angling and squash, yoga, pilates and meditation in Bexhill,
Battle, St Leonards and Eastbourne, and the Gofrendly women's friendship
app), and corrected 66 listings (holiday-window sessions kept only where
provider-confirmed for 26 December to 3 January, past sessions pruned,
Bexhill Museum Boxing Day to 3 January opening reinstated, Bexhill Lions
2027 younger working-age Club Branch noted, food pork/halal flags added
where missing, and status changes where provider pages contradicted or
settled a listing). All mum-friends listings were kept: every provider
child age cap found was 5 years, adults-only or no cap stated, with
unclear caps kept and noted; no mum-friends listing was removed on age
grounds. Held for provider verification: Thursday Night Drinks Hastings
(no venue or sign-ups yet), a 55+ singles social club in Eastbourne
(poor age fit), and other unverified finds with named gaps. No general
20s/30s social group in the covered towns could be verified.
Earlier: listings were checked on 25 December 2026 (254 of the 340 existing
listings re-verified against fresh provider sources that day; the rest keep
their earlier verified dates where provider pages returned HTTP 429,
stale crawls or no extractable detail, with no downgrade on fetch failure
alone). That pass removed no listings, added 21 new listings (pole walking
in Alexandra Park, Table Talk networking lunch in St Leonards, Dark Skies
and Pies in Battle, pottery painting evenings in Eastbourne, the Rainbow
Alliance dining group, St Wilfrid's Hospice and Friends of Eastbourne
Hospital volunteering, Pevensey Bay sailing, Darkstar jiu jitsu,
Summerfields membership, Bexhill, Gildredge Park and Battle bowls clubs,
Eastbourne Borough, Hastings United and Bexhill United football, Stables
Theatre volunteering, Hampden Park tennis, Hellingly rugby, Hailsham
cricket and Hastings Rock and Fell Club), and corrected 101 listings
(mostly recurring sessions extended to about 29 January 2027 on
provider-confirmed patterns; also Hastings parkrun Christmas Day and New
Year's Day confirmed at 09:00, Hastings walking football Monday evenings
back from 4 January, the Hastings Chamber January meeting settled for
28 January at Studio 27, Eastbourne rugby training on 29 December added,
Hastings YMCA badminton venues and Wednesday start corrected, Bexhill
Chess Club reopening 5 January, De La Warr Art Sundays 17 January moved
earlier, Bexhill Seagirls WI January pro-rata price, Westerleigh Judo
venue settled at Pebsham Community Hub, Directors' Hub dated sessions,
Eastbourne lunch Meetup holiday sessions and January dinners, a second
Eastbourne Silent Book Club January session, and past sessions pruned).
All mum-friends listings were kept: every provider child age cap found was
5 years, adults-only or no cap stated, with unclear caps kept and noted.
Held for provider verification: a 55+ singles social club in Eastbourne
(poor age fit and a meeting-pattern conflict), the Bexhill Lions younger
Club Branch, Eastbourne Chamber Future Leaders, Men Walking and Talking
in St Leonards, a De La Warr Pavilion gig date and price, a Sussex
Wildlife Trust mosaic workshop, Hastings Fat Tuesday sub-event prices,
and other unverified finds with named gaps. No general 20s/30s social
group in the covered towns could be verified.
Earlier: listings were checked on 24 December 2026 (178 of the 327 existing
listings re-verified against fresh provider sources that day; the rest keep
their earlier verified dates where provider pages returned HTTP 429,
stale crawls or no extractable detail, with no downgrade on fetch failure
alone; the 23 December run produced verification reports but was not
applied, so this pass supersedes it). That pass removed 1 listing (Citadel
volunteer befrienders, run by a Christian charity recruiting through
churches, so faith-run under the no-church-run rule), added 14 new listings
(Bexhill After Dark 2027, Bayeux Tapestry immersive experience and
Flamenco from Spain in Eastbourne, Psychology of Carl Jung talk in
Hastings, Buskerteers Hastings Community Choir, Padel4all Eastbourne,
Compton Croquet Club, Sovereign Harbour Yacht Club club sailing, Royal
Eastbourne Golf Academy, Directors' Hub Eastbourne, Eastbourne Cricket
Club, Eastbourne Operatic and Dramatic Society, and Cancer Research UK
and RSPCA shop volunteering in Bexhill), and corrected listings including
provider-confirmed Christmas sessions added (Eastbourne rugby training
24 Dec, Hailsham wellbeing walk 31 Dec, Eastbourne lunch Meetup coffee
morning 28 Dec), unconfirmed sessions removed (Bexhill Museum 2-3 Jan,
Hastings chess 1 Jan, January sessions at the closed Bexhill Leisure
Centre sports hall, Hastings walking football evenings, January Meetup
over-50s dates not listed by the provider, Wave badminton 3 Jan, Men's
Shed Thursdays while eligibility conflicts, YouNique Tuesday Fitness
Pilates 5 Jan before its 12 Jan launch), status downgrades where provider
pages conflict or omit the date (several De La Warr Pavilion events,
Hastings Means Business, true-crime ghost hunt, Afterglow Hans Zimmer
price conflict, Bexhill sailing, BAW Open Studio, Willingdon Golf, Play
Netball Eastbourne, Bexhill wellbeing walk time conflict), upgrades to
confirmed (Rother Voluntary Action walk leaders, Seven Sisters Camera
Club, Terry Seabrook jazz trio), Hidden Beach New Year's Eve sold out
with no price shown, and past sessions pruned. All mum-friends listings
were kept: every provider child age cap found was 5 years, adults-only,
all ages or no cap stated, with unclear caps kept and noted. Held for
provider verification: Body Love Sketch Club life drawing in St Leonards
(no direct booking link or price settled), a board game museum cafe in
Hastings, Totz Klub in Battle and a St Leonards Family Hub stay and play,
and other unverified finds with named gaps. No general 20s/30s social
group in the covered towns could be verified.
Earlier: listings were checked on 22 December 2026 (157 of the 324 existing
listings re-verified against fresh provider sources that day; the rest keep
their earlier verified dates where provider pages returned HTTP 429,
stale crawls or no extractable detail, with no downgrade on fetch failure
alone). That pass removed 2 listings (the past Return of the Light lantern
workshop and procession, and a still-life drawing session whose only
provider date was past with no future date listed), added 5 new listings
(SOUND TABLE murmuration in Eastbourne, two Barnaby's Lounge Sunday jazz
lunches, beginners burlesque in Eastbourne and a Stick Qigong workshop in
St Leonards), corrected listings including the unconfirmed 31 December
Hailsham wellbeing walk and undated January Merlin's runs removed,
provider-listed Christmas Meetup events added, DLWP exhibitions extended
to 21 Feb 2027, Hastings Means Business and the true-crime ghost hunt
upgraded to confirmed, the RVA wellbeing walks downgraded to call first
over a Friday time conflict, and past sessions pruned. All mum-friends
listings were kept: every provider child age cap found was 5 years,
adults-only, all ages or no cap stated, with unclear caps kept and noted.
Held for provider verification: Bexhill After Dark, a board game museum
cafe in Hastings, Totz Klub in Battle and a St Leonards Family Hub stay
and play (both pass the child age rule but lack provider confirmation of
day and time), and other unverified finds with named gaps.
Earlier: listings were checked on 21 December 2026 (222 of the 321 existing
listings re-verified against fresh provider sources that day; the rest keep
their earlier verified dates where provider pages returned HTTP 429,
stale crawls or no extractable detail, with no downgrade on fetch failure
alone). That pass removed 3 past one-offs (Jazz Breakfast at BLODS, The
Big Christmas Sing-A-Long at De La Warr Pavilion and the Project Art
Works final exhibition, all 20 December), added 3 new listings (Wellbeing
Wednesdays at Art in the Park, East Hastings Family Hub 0 to 5 stay and
play, and Brahma Kumaris online meditation from the Eastbourne group),
corrected 50 listings (including Wave Active Christmas badminton dates
and prices, the unconfirmed 23 December Greek Night and 21 December
18:00 walking football sessions removed, Hidden Beach New Year's Eve
sold out with its price no longer shown, Sovereign Centre hours conflict
flagged, Battle Axes and Hailsham Ramblers addresses corrected, food
pork/halal flags added, and past sessions pruned), and kept all
mum-friends listings: every provider child age cap found was 5 years,
adults-only, all ages or no cap stated, with unclear caps kept and noted.
Held for provider verification: Bexhill After Dark, a board game museum
cafe in Hastings, and an 18-25 creative social that sits outside the
late-20s/early-30s age fit.
Earlier: listings were checked on 20 December 2026 (162 of the 312 existing
listings re-verified against fresh provider sources that day; the rest keep
their earlier verified dates where provider pages returned HTTP 429,
stale crawls or no extractable detail, with no downgrade on fetch failure
alone). That pass removed 4 past one-offs (South Downs Orienteers at
Friston, Tropicana Nights Christmas party, It's a Wonderful Life at the
Stables and Egerton Park adult tennis, all 19 December), added 16 new
listings (Eastbourne Silent Book Club, Return to Self movement class,
yoga and sauna at Wilmington, Active Hastings Creating a Healthier You,
Qigong and Tai Chi in St Leonards, two Barnaby's Lounge jazz nights,
Met Opera at Kino-Teatr, pickleball at Hillbrow and Shinewater,
Hastings Bike Project workshop, Hastings Philharmonic Choir, Amherst
Lawn Tennis Club, Hastings Rounders, Eastbourne Speakers Club and
No Strings Badminton at Bexhill Leisure Centre), corrected 104 listings
(including provider-confirmed Christmas sessions retained, unconfirmed
Christmas-week pattern sessions kept out, Hailsham Ramblers 24 and
31 December walks added from the provider page, Bexhill Museum exact
Christmas dates, restorative yoga time and price corrected, Thurs-Gays
and Sussex Wildlife Trust Castle Water upgraded, and past sessions
pruned), and kept all mum-friends listings: every provider child age cap
found was 5 years, adults-only or no cap stated, with unclear caps kept
and noted.
Earlier: listings were checked on 19 December 2026 (151 of the 307 existing
listings re-verified against fresh provider sources that day; the rest keep
their earlier verified dates where provider pages returned HTTP 429,
stale crawls or no extractable detail, with no downgrade on fetch failure
alone). That pass removed 1 past one-off (James Bond concert at De La Warr
Pavilion, 18 December), added 6 new listings (pickleball at Bexhill Leisure
Centre, Hastings YMCA badminton, restorative yoga at Yoga-Life Eastbourne,
A Night of Flamenco at Kino-Teatr, Sussex Wildlife Trust Winter Bird Safari
at Rye in January, and Thurs-Gays at PRIV Eastbourne), corrected 154
listings (including Eastbourne parkrun festive sessions provider-confirmed
for 25 and 26 December and 1 January, Abbot's Wood confirmed not running on
25 December or 1 January, Hidden Beach New Year's Eve marked sold out,
Battle martial arts closed until 4 January, Tropicana Nights and Bexhill
Library Knit and Natter upgraded to confirmed, Casa Coquina and De La Roar
downgraded to call-first, provider-confirmed Christmas sessions retained,
unconfirmed Christmas-week pattern sessions kept out, and past sessions
pruned), and kept all mum-friends listings: every provider child age cap
found was 5 years, adults-only or no cap stated, with unclear caps kept and
noted. A 55-plus social group and an 18-25 creative social found in
discovery were not added on age fit.
Earlier: listings were checked on 18 December 2026 (186 of the 303 existing
listings re-verified against fresh provider sources that day; the rest keep
their earlier verified dates where provider pages returned HTTP 429,
stale crawls or no extractable detail, with no downgrade on fetch failure
alone). That pass removed 2 listings whose one-off dates had passed
(Sussex Wildlife Trust Winter Bird Safari at Rye and Ghost Story Parlour
Hastings, both 17 December), added 6 new listings (DLWP Skills and Careers
Day at Sidley Hub, Active Hastings Lean In To It and Weight Management
Pilates, Umbrella Sussex Fabulous Fundraiser, YouNique Gong Bath in
Bexhill and Hastings Club Weekend U1800 Chess), corrected 63 listings
(including Hastings parkrun Christmas Day, Boxing Day and New Year's Day
sessions from the provider roster with a check-before-travelling note,
Nova Adult Classical Ballet downgraded to call-first after its booking
instance expired, Sussex Wildlife Trust Christmas litter pick upgraded to
confirmed and free, Hastings Mosque upgraded to confirmed, provider-
confirmed Christmas sessions retained, unconfirmed Christmas-week pattern
sessions kept out, and past sessions pruned), and kept all mum-friends
listings: every provider child age cap found was 5 years, adults-only or
no cap stated, with unclear caps kept and noted. A 55-plus singles club
found in discovery was not added, as it is clearly aimed at a much older
age range and its Wednesday pattern was contradictory.
Earlier: listings were checked on 17 December 2026 (151 of the 297 existing
listings re-verified that day, 2 removed, 8 added, 64 corrected).
Earlier still: listings were checked on 16 December 2026 (114 of the 289 existing
listings re-verified against fresh provider sources that day; the rest keep
their earlier verified dates where provider pages returned HTTP 429,
stale crawls or no extractable detail, with no downgrade on fetch failure
alone). That pass removed no listings, added 8 new listings (Run, Walk,
Talk in Alexandra Park, Race for Life Hastings 2027, Sussex Wildlife
Trust Christmas family litter pick at Rye, White Rock Archers have-a-go,
Phyre Fiesta salsa social 2027, Hastings Old Town Mama Circles, True
Crime Museum ghost hunt and Hastings Half Marathon 2027), corrected 85
listings (including Tropicana Nights downgraded to unverified on a ticket
price conflict, Nova Adult Commercial Dance sessions cleared after its
booking page expired with no January restart found, Eastbourne Rugby
corrected to three senior teams, Rother Ramblers provider-confirmed
20 December and 2 January walks added, Hastings Padel's unconfirmed dated
session removed, provider-confirmed Christmas sessions retained and
unconfirmed Christmas-week pattern sessions kept out, and past sessions
pruned), and kept all mum-friends listings: every provider child age cap
found was 5 years or no cap stated, with unclear caps kept and noted.
Earlier: listings were checked on 15 December 2026 (123 of the 271 existing
listings re-verified against fresh provider sources that day; the rest keep
their earlier verified dates where provider pages returned HTTP 429,
stale crawls or no extractable detail, with no downgrade on fetch failure
alone). That pass removed no listings, added 18 new listings (three De La
Warr Pavilion films in January 2027, Morchella at Crafted at Powdermills,
Friends of Alexandra Park gardening volunteering, Hastings Community
Network open mic, Eastbourne Fun for Over 50's Meetup, walking cricket in
Bexhill, Egerton Park adult tennis, Wave Active Sunday badminton and
Hampden Park darts, Battle Theatrical Society, Battle historical society
lecture, Battle Arts Group winter painting, Ticehurst Stay and Play,
Citadel befrienders, Sustenance community kitchen volunteers and Hastings
Museum Local Studies drop-in), corrected 99 listings (including Eastbourne
No Strings Badminton upgraded to confirmed, Hidden Beach New Year's Eve
marked sold out, Battle Community Cinema's 27 January film added, Hastings
Padel kept call-first with its possible temporary closure still not
provider-confirmed, provider-confirmed Christmas sessions retained and
unconfirmed Christmas-week pattern sessions kept out, and past sessions
pruned), and kept all mum-friends listings: every provider child age cap
found was 5 years or no cap stated.
Earlier: listings were checked on 14 December 2026 (157 of the 266 existing
listings re-verified against provider sources that day; the rest keep
their 6-13 December verified dates where provider pages returned HTTP 429,
stale crawls or no extractable detail, with no downgrade on fetch failure
alone). That pass removed 3 past one-offs (Sussex Wildlife Trust beginners
birding at Rye and the Sokyryntsi vertep, both 13 December, and Connecting
Christmas Souls Eastbourne, 13 December), added 8 new listings (Bayeux
Tapestry creative writing and singing workshop at Hastings Museum, Le
Grand Mardi Gras Ball at White Rock Theatre, EDGE exhibition at Hastings
Contemporary, Weight Loss Walk in Alexandra Park, Josienne Clarke and
Kate Garner's Vintage Songbook at De La Warr Pavilion, Crystal Creative
Salsa in Hastings, and Gals FC Bexhill women's football), corrected 110
listings (including Alexandra Park tennis and the St Michael's Hospice
Run upgraded to confirmed, a possible-closure warning on Hastings Padel
from a third-party source with provider confirmation still outstanding,
provider-confirmed Christmas sessions retained and unconfirmed
Christmas-week pattern sessions kept out, and past sessions pruned), and
kept all mum-friends listings: no provider child age cap below 24
completed months was found.
Earlier: listings were checked on 13 December 2026 (152 of the 245 existing
listings re-verified against provider sources that day; the rest keep
their 6-12 December verified dates where provider pages returned HTTP 429,
stale crawls or no extractable detail, with no downgrade on fetch failure
alone). That pass removed 5 past one-offs/ended series (Common Clay
festive ceramics, Over 30's Rewind Christmas ball, Silent Fitness mindful
motion, Trees in Winter at Alexandra Park and the Crown festive wreath
workshop, all 12 December), added 26 new listings (12 sport including
Highwoods and Sedlescombe golf, Hastings sailing, Hailsham tennis,
Eastbourne Rovers running/cycling, Eastbourne rugby/hockey/swimming
masters, Ramblers Wellbeing Walks Hailsham, Gullivers bowls taster and
Tackleway table tennis; 8 De La Warr Pavilion films/gigs January-April
2027; Project Art Works final exhibition, Business Boost networking
Eastbourne and Hailsham Theatres; Collage Club Eastbourne; Sussex
Wildlife Trust Winter Bird Safari and Rye Harbour work parties),
corrected 98 listings (including the De La Warr Pavilion exhibitions
extended to 21 February 2027, Leisure Leagues and Muma Matters upgraded
to confirmed, Padel People opening time, provider-confirmed Christmas
sessions for the Sussex Wildlife Trust Rye walk, Eastbourne Sports Park
and Hampden squash, and past sessions pruned), and kept all mum-friends
listings: no provider child age cap below 24 completed months was found.
Earlier: listings were checked on 12 December 2026 (127 of the 240 existing
listings re-verified against provider sources that day; the rest keep
their 6-11 December verified dates where provider pages returned HTTP 429,
stale crawls or no extractable detail, with no downgrade on fetch failure
alone). That pass removed 1 past one-off (Bexhill Museum Christmas
Gathering, 11 December), added 6 new listings (Bus Stop Studios Bayeux
embroidery workshop, Hastings French Lunch Club, DLWP Italian Job /
Great Escaper film double bill, Return of the Light lantern workshop and
procession, This Woman Runs Hastings, and BodiBlossom beginners
contemporary dance in Eastbourne), corrected 68 listings (including
provider-confirmed Christmas-window sessions for Body Junction induction
30 December, Beachy Head Ramblers 30 December and Eastbourne meditation
26 December, walking netball/football end times, Hastings walking
football and Towner yoga Christmas breaks, and past sessions pruned),
and kept all mum-friends listings: no provider child age cap below 24
completed months was found.
Earlier: listings were checked on 11 December 2026 (144 of the 231 existing
listings re-verified against provider sources that day; the rest keep
their 6-10 December verified dates where provider pages returned HTTP 429,
stale crawls or no extractable detail, with no downgrade on fetch failure
alone). That pass removed nothing, added 9 new listings (Hastings
Fishermen's Museum, Move Play Grow Hollington, Shinewater Sports Centre
gym, Bexhill Amateur Boxing Club beginners, Samaritans Hastings and Age UK
Bexhill shop volunteering, Connecting Christmas Souls Eastbourne, and two
Afterglow Orchestra concerts in Eastbourne in April 2027), corrected 55
listings (including No Strings Badminton evening changes, Ordinary Climbers
and Buzz Active tasters to call-first, Battle photographic sessions removed,
SWT Rye 28 December and Abbot's Wood 2 January holiday sessions removed as
unconfirmed, Silent Fitness to call-first, Hailsham Choral and Hillbrow to
confirmed, and the Eastbourne lunch Meetup dates), and pruned past sessions.
Mum-friends all kept: no provider child age cap below 24 completed months
was found (adults-only, no cap, all ages, or cap 0-5 years).
Earlier: listings were checked on 10 December 2026 (157 of the 220 existing
listings re-verified against provider sources that day; the other 62 keep
their 6-9 December verified dates where provider pages returned HTTP 429,
stale crawls or no extractable detail, with no downgrade on fetch failure
alone). That pass removed 1 past one-off (Unthanks in Winter at DLWP,
9 December), added 12 new listings (Abbot's Wood parkrun, Art in the Park
Grow Project, YOYO Arts Club and Just Jam at Alexandra Park, Sussex
Wildlife Trust Microscope and Mark-Making Mondays at Rye Harbour, It's a
Wonderful Life at the Stables Theatre, Eastbourne Chess Club, Maitreya
Kadampa meditation classes in Bexhill, Hillbrow badminton/table-tennis
social, No Strings Badminton Eastbourne, Battle low-impact martial arts
and FSB Connect Eastbourne networking), corrected 115 listings
(including provider-confirmed Christmas museum, DLWP exhibition, Ramblers
and Cooden Beach tennis sessions, unconfirmed Christmas-week pattern
sessions removed, the Sokyryntsi vertep downgraded to unverified with
price unpublished, the Over-30s Rewind ball upgraded to confirmed at £15,
and personal names/emails removed from notes), and pruned past sessions.
Mum-friends all kept: no provider child age cap below 24 completed months
was found (adults-only, no cap, all ages, or cap 0-5 years).
Earlier: listings were checked on 9 December 2026 (120 of the 210 existing
listings re-verified against provider sources that day; the other 89
keep their 6-8 December verified dates where provider pages returned
HTTP 429 or no extractable detail, with no downgrade on fetch failure
alone). That pass removed 1 past one-off (Bill Bailey at the Congress
Theatre, 8 December), added 11 new call-first listings (TCV Sussex
conservation volunteering, Sussex Wildlife Trust Hastings work
parties, Stables Theatre QUIZ auditions, Eastbourne Dance Space adult
classes, Eastbourne Astronomical Society stargazing, Hastings Mosque
daily and Jumu'ah prayer with the Friday congregation time left
unconfirmed, Falaise Indoor Bowls, Westerleigh Judokwai adult judo,
English Country Dance Hastings, Eastbourne Gilbert & Sullivan
Society and Phoenix Choir Eastbourne), corrected 76 listings
(including Nova ballet at £34.84 a month, the Hastings chess adult
fee unpublished so call-first, Pilates and Lattes last pre-Christmas
session 14 December, Jazz Breakfast time/price conflict downgraded to
unverified, and Under-5s Stay and Play Broomgrove upgraded to
confirmed), pruned past sessions, removed unconfirmed Christmas-week
pattern sessions, and flagged Christmas closures and pork/halal
status. Mum-friends all kept: no provider child age cap below
24 completed months was found (adults-only, no cap, or cap 0-5 years).
Earlier: listings were checked on 8 December 2026 (102 of 192 re-verified against provider sources that day; the rest keep their 6-7 December verified dates where provider pages could not be fetched). That pass removed the bacon-centred cycling listing, added 19 new listings (Meetup lunch and walking groups, Silent Fitness, Crown Hastings workshops, Ghost Story Parlour, Sussex Wildlife Trust Eastbourne talks, Trees in Winter, Padel People Sedlescombe, Under-5s Stay and Play Broomgrove, Hailsham photographic and choral societies, and volunteering with Bexhill Museum, Bexhill Lions, Tidy Up St Leonards, Emmaus, Battle Museum and the Bale House), corrected times/prices/dates across the file, flagged Christmas closures and pork/halal status, and rolled sessions forward. Earlier: listings were checked on 4 December 2026, in a second pass the same
evening that re-checked every listing against its provider's own live
source plus Facebook, and added 42 verified listings across the new
categories (volunteering, wellbeing, music, food and drink socials,
outdoor and adventure, professional networking, dance, crafts and
making). The January 2027 Bexhill College course times and fees are
now confirmed on the provider's course pages. A deeper pass later the
same evening worked through all 21 remaining open listings,
added 12 more (including Battle's first 3 listings and 5 in the
nearby villages), and left 8 unverified and 9 call-first (down
from 19 unverified and 2 call-first). The same pass fixed the colour
contrast: every text colour now passes WCAG AA in both light and
dark mode, verified by exact ratio checks and headless renders.
There is a daily update job (00:37, "Adults site daily update") that
re-verifies listings against provider sources and Facebook, updates
the local file and pushes it live to https://thamistco.github.io/bex-adults/
(repo thamistco/bex-adults). A later pass the same evening fixed Week-view
date scrolling (day headings now land clear of the sticky header and
day-chips row), switched the scheme from terracotta to the green
forestry palette with a re-run of the full WCAG AA audit (49 checks,
all passing), removed the bacon-centred listing, flagged pork on the
food listings, and added 11 pilates listings (The Body Junction,
YouNique, Vikki Jones across three Hastings venues, Active Hastings
Pilates and Lattes at two venues, plus Sea Breeze, Sportswise and Katy
Klemen as call-first or unverified). A gap-fix pass later the same
evening added 42 more listings after the user asked whether anything
else had been missed like pilates: the five confirmed misses (Cooden
Beach Golf Club, Eastbourne parkrun, Bexhill Chess Club, Hastings &
St Leonards Chess Club, The Sovereign Centre lane swimming) plus a
systematic audit of Ramblers groups, rugby, cricket (seasonal, left
out), camera clubs, film societies, bridge clubs, allotments and
gardening, ESCG Hastings courses, Towner Eastbourne, Bexhill Library
groups, netball, adult football, darts and snooker, angling, LGBTQ+
groups, comedy and improv, padel and pickleball. 22 of the 42 are
confirmed and 20 are call-first; nothing unverified was added. Left
out as dormant, seasonal or unverifiable: BATS (Bexhill Amateur
Theatrical Society, apparently dormant since 2016, and its old
£20/£10 fees belong to Brantham in Suffolk), Bexhill Cricket Club
until spring, Bexhill Film Society (no evidence it exists), three
camera clubs found only in directories, Senlac Bridge Club, allotments
(waiting lists only), Improv-on-Sea and Hastings Photographers' Club
(too thin to verify), and the over-50s/over-40s walking football
sides. The Cooden Tennis & Squash entry gained the racketball
newcomer route instead of a duplicate listing. A mum-friends pass
later the same evening added a new "Mum friends" category with its
own filter chip (teal label: #0e7490 light / #22d3ee dark, both
passing WCAG AA on the card surface) and 4 new listings: Peanut's
East Sussex Mums group (confirmed, active local posts), NCT
Eastbourne, Hastings and Rother walk and talks (call-first, no
current events on the branch page — check Facebook), Muma Matters
at Muma Nurture Eastbourne (call-first, provider time conflicts
with a listings site), and Baby Buddies breastfeeding peer support
at Sidley Family Hub (call-first, two sources give different
times). The existing Craft, Coffee and Cake listing at Sidley
Family Hub moved into the new category, keeping its id so saved
stars survive. Left out: Mush (the company is deadpooled, no
current local activity) and Mothers of Meads Association (only a
2013-founded Facebook group in directory listings, no current
activity verified); Totz Klub (church-run) and the Amaze SEND
parent group (SEND-specific) are excluded by the standing rules.
Overnight on 5 December the scheme was rethemed from green forestry
to beach colours (sea-blue accent on pale sand in light mode, bright
sea aqua on deep sea in dark mode) with a new beach logo (sun over
waves), and the full WCAG AA audit re-run (72 checks, all passing).

Daily update on 6 December 2026: all 159 listings re-verified against
provider sources and Facebook. 18 new listings added: BAW Open Studio
at Bexhill Museum, Guide in a Hide at Rye Harbour, free DLWP
exhibitions, Hidden Beach NYE Xtravaganza, Ukrainian Christmas puppet
theatre at St John's Centre, Hastings Writers' Café, free Sahaja Yoga
meditation in Eastbourne, Eastbourne Downs and Willingdon golf clubs,
Friends of Hastings Country Park, Phoenix Netball and Play Netball
Eastbourne, Alexandra Park pay-and-play tennis, Green Lawn Tennis
Club, Eastbourne Sports Park, Hampden Park squash, Battle Axes
women's walking football, and Eastbourne Indoor Bowls. 2 removed
(Hastings Kelp Christmas beach clean, past; Reading Friends Hastings,
discontinued). Corrections included the Rotary venue move to The
Relais, Nova commercial dance at £34.84 a month (not £45), the chess
club's 18:45 start, Bexhill walking football to 11:00, and the salsa
postcode. Crescendo Choir upgraded to confirmed; Battle Country
Market, Leisure Leagues Hastings Monday and Improv @ The Stables
dropped to unverified (no live source confirms them). Mum-friends all
kept: Muma Matters covers 0–4 years, Craft, Coffee and Cake is
adults-only, and Peanut and NCT state no child age cap. Held for now:
Darkstar Jiu Jitsu (timetable from a secondary source only),
Eastbourne Rowing Club and Sovereign Sailing Club (no verified times
or prices), Bexhill Bowling Club (seasonal, dormant until April), Over
30's Rewind and Tropicana Nights (no provider event page), Merlin's
Run Club (group link unverified), Jazz Breakfast at BLODS (secondary
source only), and the SWT wellbeing walk (weekday conflict between
sources).

A review audit on 5 December 2026 fixed weekday errors in six notes
(Hastings Contemporary life drawing is Saturdays, not Fridays;
Eastbourne Film Society's three 2027 dates were 2026 screenings;
Improv @ The Stables 22 Mar and 26 Apr 2027 are Mondays; Nutrilicious
11 Apr 2027 is a Sunday; South Downs Orienteers' Christmas score
27 Dec 2026 is a Sunday; Make and Mend's closure text was a year
stale), removed a private individual's name and funeral reference
from the Make and Mend note, replaced the dead Kent Federation link
for Bexhill Gardening Club with the club's own site, and checked
four other claimed dead links (Ashtanga, Hastings Padel, Katy
Klemen, Eastbourne Mosque activities page, BourneOut Cafe) — all
five load, so those listings were left alone. Seven listings were
added: Bexhill Museum, Hastings Museum and Art Gallery, Hastings
Rowing Club, volunteering via Hastings Voluntary Action and Rother
Voluntary Action, Sussex Wildlife Trust beginners birding at Rye
Harbour, and the Hastings over 40s Meetup group. No evening-only
walking group and no church-run group was added (none verified; the
standing church exclusion applies).

Daily update on 7 December 2026: every listing re-checked against
provider sources and Facebook where usable; 135 listings verified
that day and 57 rest on the 6 December check because provider pages
were rate-limited (HTTP 429) or otherwise unfetchable, with their
verified date left unchanged rather than guessed. 19 new listings
added: Sussex Wildlife Trust weekly wellbeing walk at Rye Harbour,
volunteering at De La Warr Pavilion, RNLI Hastings Launch Authority
volunteer, Hastings Area Chamber of Commerce monthly networking,
BLODS theatre society, Battle Pickleball Club, Over 30's Rewind
Hastings Christmas Ball, Tropicana Nights 80s daytime party, Jazz
Breakfast at BLODS Hall, Merlin's Run Club Eastbourne, St Michael's
Hospice Run 2027, Hailsham Queers Meetup, and seven De La Warr
Pavilion events whose prices were settled by a live check of the
provider pages that day: The Unthanks In Winter (9 Dec, £40), A
James Bond Concert Spectacular (18 Dec, from £31.50), The Big
Christmas Sing-A-Long (20 Dec, from £35, likely older skew), Suzy
Eddie Izzard's Hamlet (27 Dec, from £37; curry night add-on price
and halal status not stated), The New Cut (27 Jan, £11.50), De La
Roar Comedy Club (29 Jan sold out, 26 Feb £16) and Maz O'Connor &
Charlotte Carpenter (31 Jan, £15.50). Of the 19, 9 are confirmed,
6 call first and 4 unverified and labelled as such. 2 removed as past
one-offs: A Soulful Christmas at DLWP and the Bexhill Lions Santa
Dash, both 6 December. Main corrections: Leisure Leagues Hastings
Monday was wrong in time, price and address and is now confirmed
from the provider's county page (Mondays 18:30-19:30, 26 Enys Road,
£6 a player / £34 a team); the Friends of Hastings Country Park
17 January session was a wrong-year date and was removed (the 2026
programme ended 5 December, no 2027 programme published); Battle
Community Cinema's unconfirmed 30 December session was removed;
Westham and Herstmonceux WI January dates were corrected to their
Thursday/Wednesday patterns; dead club websites for O'Sullivan's
snooker and Bexhill Sea Angling Club were repointed to the WPBSA
and Tribe listings; Bexhill Museum and Bexhill Leisure Centre
Christmas hours were added; and listings whose prices or times
conflicted between sources (among them Hollington Judo, two choirs,
several pilates listings, Hastings & Bexhill Rugby, Eastbourne
Photographic Society and Cooden Beach Golf Club) were dropped to
call first with the conflict stated in the note. Past sessions were
pruned everywhere and no unverified Christmas-week sessions were
added. Mum-friends all kept: no verified child age cap below the
threshold was found in any of the four; the Muma Matters cap is not
stated on the provider page as checked that day, so it is recorded
as unclear and the listing kept. Held for now: Darkstar Jiu Jitsu, Eastbourne Rowing
Club and Sovereign Sailing Club (still no verified times/prices),
Bexhill Bowling Club (seasonal), and groups aimed at people in
their 20s and 30s, where no general local group was found to list.

Age fit: listings are chosen with adults in their late 20s and early
30s in mind. Where a group is clearly aimed at a much older age range,
the listing says so plainly (e.g. U3A, aimed at people no longer in
full-time employment). No ages or personal details appear anywhere on
the page. Mum-friends listings are also only kept while their stated
child age range still applies: a listing is removed once its age cap
is below the age of the child it serves. Baby Buddies at Sidley Family
Hub (capped at 0–1 year) was removed on 5 December 2026 for this
reason.
