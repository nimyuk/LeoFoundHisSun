# Leo &amp; Yoonsun — April 15, 2027

A wedding website for Leo and Yoonsun, married on Thursday, April 15, 2027 at
[Sweeney Barn](https://sweeneybarn.com/) in Manassas, Virginia.

Plain HTML, CSS, and JavaScript. No build step, no package manager, no
dependencies to keep alive between now and the wedding — open `index.html` in a
browser and it works.

```
index.html            the landing page: names, countdown, the one RSVP button
story.html            Our Story, with the two sun portraits
venue.html            Venue & Travel: address, phone, photo, and the day's timeline
honeymoon.html        the honeymoon fund and its Venmo button
faq.html              questions and answers
rsvp.html             the RSVP form guests fill in
admin.html            your private dashboard (password Leo1234)

assets/css/styles.css palette, type, layout, shared across every page
assets/css/form.css   the RSVP form
assets/css/admin.css  the dashboard
assets/js/config.js   ← edit this first: date, RSVP ids, Venmo, contact
assets/js/main.js     countdown, nav, photo slots, Venmo button
assets/js/rsvp.js     the RSVP form
assets/js/admin.js    the dashboard
assets/wedding.ics    a calendar file — nothing links to it at the moment
assets/img/           photos (see the README in that folder)
```

Each page is a complete HTML file: there is no build step and no templating,
so the nav and footer are repeated in every one. Changing a nav item means
changing it in all eight files — `grep -l 'nav__menu' *.html` lists them.
That is the trade for a site that will still deploy untouched in 2027 with no
toolchain to maintain.

## Editing it

Almost everything you will want to change is in one of two places:

- **`assets/js/config.js`** — the date, the RSVP form URL, the RSVP deadline,
  and the contact email. Comments explain each field.
- **`index.html`** — all the words. Sections are separated by comment banners
  (`<!-- ===== SCHEDULE ===== -->`), and every block still holding invented
  content is marked `PLACEHOLDER` so you can grep for what needs your attention.

### Before you send this to anyone

Search the source for `PLACEHOLDER` and work through the list:

- [ ] **Our Story** — three paragraphs of invented backstory. Replace with yours.
- [ ] **Schedule times** — 4:00 pm arrival through a 10:30 pm send-off is a
      reasonable shape for the evening, but confirm against your venue contract.
- [ ] **Room block** — no block is set up yet; the three hotels listed are real
      and nearby, but unnegotiated.
- [ ] **Honeymoon fund** — set `honeymoon.venmo` in `assets/js/config.js` to
      your Venmo link or `@handle`. While it is blank the section shows a
      "coming soon" note instead of a broken button, so it is safe to publish
      now. There is also an optional second button (`otherLabel`/`otherUrl`)
      if you want to offer a choice.
- [ ] **Honeymoon destination** — one line in the `#honeymoon` section currently
      reads "to be revealed". Naming the place makes the ask land much better.
- [ ] **RSVP form** — see below.
- [ ] **Photos** — see `assets/img/README.md`.

## Wiring up the RSVP

Guests fill in `rsvp.html`, a form on this site styled like every other page.
It posts to a Google Form behind the scenes, so answers land in the same
Google Sheet and the admin dashboard needs no changes. Nobody is sent off to
docs.google.com.

1. Build the form at [forms.google.com](https://forms.google.com). Useful
   fields: name, attending yes/no, number in your party, meal choice, dietary
   restrictions, song request, and a free-text note.
2. In the form, click **Send**, then the `<>` embed tab, and copy the URL out of
   the `src="..."` attribute. Paste it into `rsvpFormUrl` in
   `assets/js/config.js`. That address is what identifies which form to post to.
3. Get the question ids: in the form, **three dots → Get pre-filled link**, type
   a throwaway answer into every question, press **Get link**, and copy it. The
   link contains one `entry.1234567890=your-answer` per question. Put each
   number into the matching field under `rsvpForm.entries` in `config.js`.
4. Make sure `attendingYes`, `attendingNo` and `meals` in `config.js` match
   your form's options **exactly**, character for character.

Until the entry ids are filled in, `rsvp.html` says the form is not ready yet
and offers the Google Form as a fallback, so the page is never broken.

### Two things to know about this approach

**Mark the questions optional in Google.** This page enforces what is required
itself. If Google also marks a question required and we do not send it, Google
rejects the whole submission.

**A rejected submission looks identical to an accepted one from here.** The
response comes back from Google's domain, so the browser will not let this site
read it — the page can tell that the request finished, not what it said. A
mistyped `entry` number, or a meal option that does not match its wording in
Google, will therefore show the guest a cheerful thank-you while recording
nothing, or recording a blank. **Send one test reply yourself and confirm it
appears in the Sheet** before giving the link to anyone.

Posting to a Google Form from your own page is not a documented, supported API.
It is widely used and has been stable for years, but Google could change it. If
replies ever stop arriving, blank out the `entries` values in `config.js` and
`rsvp.html` falls back to the Google Form immediately.

## The RSVP dashboard

`admin.html` is a private view of your responses, reached from the **Admin**
button in the public site's footer, or directly at:

```
https://nimyuk.github.io/LeoFoundHisSun/admin.html
```

The password is `Leo1234`.

It carries a `noindex` tag so it stays out of search results, but the footer
button means guests can find it. That is fine — the password screen is what
holds them off, and the dashboard has nothing in it to take (see below). To
make it discreet again, delete the `.footer__admin` paragraph from
`index.html`; the page keeps working at its URL.

### Read this before you rely on it

**The password is a curtain, not a lock.** This is a static site with no
server, so the password check runs in the visitor's browser — anyone who opens
View Source can read `assets/js/admin.js` and work out how to get past it. That
is a property of static hosting, not something a different implementation would
fix. A real login needs a server.

The page is built so that this does not matter: **it stores no guest data.**
Nothing about your RSVPs is committed to this repository or served from this
website. You load the CSV yourself, it is parsed in your browser, and it lives
in memory for that session. Someone who defeats the password finds an empty
dashboard and a file-upload box.

Your actual RSVP records sit in Google Sheets behind your Google account, which
is genuine authentication. That is where the real protection lives, and why the
weak gate here is an acceptable trade rather than a hole.

The password is stored as a salted SHA-256 digest rather than plain text, so
the literal string is not sitting readable in a public repository. To change
it, run this and paste the result into `PASSWORD_HASH` at the top of
`assets/js/admin.js`:

```sh
node -e "console.log(require('crypto').createHash('sha256').update('leo-yoonsun-2027::' + 'YOUR_NEW_PASSWORD').digest('hex'))"
```

### Using it

The quickest way is to connect the sheet once and let it keep itself current:

1. In the Google Sheet: **File → Share → Publish to web**.
2. Pick the responses sheet and the format **Comma-separated values (.csv)**.
3. Press **Publish**, copy the link, and paste it into the dashboard's
   **Connect** box.

After that the dashboard re-reads the sheet when you open it, whenever you
return to the tab, every three minutes while it is open, and on **Refresh
now**. **Replace data** disconnects it again.

**Publishing a sheet makes it readable by anyone holding that link**, with no
Google login. The link is saved in your browser's local storage and is
deliberately *not* put in `config.js` — committing it would hand the guest
list, emails included, to anyone who viewed the site's source. Treat the link
like a key, and use **Publish to web → Stop publishing** once the replies are
in.

If you would rather publish nothing, the manual path still works: **File →
Download → Comma Separated Values (.csv)** and drop the file on the page.

It shows headcount against your 60-seat plan, meal tallies, dietary needs and
allergies pulled out as a list for the caterer, song requests, and a
searchable table of every reply, plus a **Copy emails** button for whatever is
currently filtered.

Column names are auto-detected from your form's question wording. Detection is
a guess — dropdowns at the top let you correct any column it gets wrong, and a
correction is remembered and reapplied on later refreshes rather than being
guessed again.

Your party column holds a count and the names together, like
`3 — Ben Ortiz, Cara Willems`. The dashboard reads the leading number as the
seat count and ignores the rest.

Answers are classified as attending/declined by pattern, handling the phrasings
Google Forms produces ("Joyfully accepts", "Regretfully declines", "will not be
attending"). Anything it cannot classify confidently is counted as an **unclear
reply** and shown as its own stat rather than being guessed at — if that number
is not zero, look at those rows by hand.

There is a **remember on this device** checkbox. Leaving it off means
re-loading the CSV each visit; turning it on stores the data in your browser's
local storage. Leave it off on a shared computer.

## Publishing it

The plan is GitHub Pages, which is free and needs no build configuration. Two
settings changes, both in this repository's **Settings** tab:

**1. Make the repository public.** Pages will not serve a private repository
unless you pay for GitHub Pro. Go to **Settings → General → Danger Zone →
Change repository visibility → Make public**. GitHub will ask you to type the
repository name to confirm. This publishes the *source code*, which for a
wedding site is the same information the site itself shows anyone with the
link.

**2. Turn on Pages.** Go to **Settings → Pages**:

- Source: **Deploy from a branch**
- Branch: `claude/wedding-website-april-2027-e3ppvr` (already the default
  branch, so it should be preselected), folder **`/ (root)`**
- Click **Save**

Give it one to two minutes. The URL appears at the top of that same page:

```
https://nimyuk.github.io/LeoFoundHisSun/
```

Every push to that branch redeploys automatically — edit a file, commit, and
the live site updates within a minute.

### The URL comes from the repository name

A GitHub Pages project site is always served at
`<username>.github.io/<repository-name>/`. There is no separate setting for the
path — to change the URL you rename the repository, under
**Settings → General → Repository name**.

Renaming is safe: GitHub redirects the old repository URL, the old Pages URL,
and existing `git remote` URLs to the new name, so nothing breaks and no local
clone needs repairing. Two things do *not* follow automatically, and both are
already handled in this repository:

- the `og:image` URL in `index.html`, which must be absolute and therefore
  contains the repository name
- this README

If you rename the repository again, update those two together.

### Keeping it out of Google

`index.html` carries a `<meta name="robots" content="noindex, nofollow">` tag,
which is what actually keeps the site out of search results. There is
deliberately **no `robots.txt`** in this repository: on a GitHub Pages project
site the only `robots.txt` that counts lives at `nimyuk.github.io/robots.txt`,
which this repository does not control — and worse, a `Disallow` rule would
stop crawlers from ever reading the `noindex` tag that does the real work. The
meta tag alone is the correct tool here.

The site is unlisted, not secret. Anyone with the link can open it, so treat
the URL the way you would treat the invitation itself.

### The custom domain: leofoundhissun.com

Do these in order. Putting the `CNAME` file in before DNS resolves takes the
site offline until it catches up.

**1. Buy `leofoundhissun.com`** and turn on auto-renew. A lapsed domain breaks
every printed QR code at once.

**2. At the registrar, add five records.** Four `A` records on the bare domain
(host `@`), and one `CNAME` for `www`:

```
@      A       185.199.108.153
@      A       185.199.109.153
@      A       185.199.110.153
@      A       185.199.111.153
www    CNAME   nimyuk.github.io
```

Optionally also the four `AAAA` records for IPv6:
`2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`,
`2606:50c0:8003::153`.

These are GitHub's anycast addresses, confirmed by resolving
`nimyuk.github.io` itself. They rarely change, but if a page ever fails to
verify, resolve that host again and compare.

**3. Wait for DNS to spread** — usually minutes, occasionally an hour.

**4. On Settings → Pages**, enter `leofoundhissun.com` under **Custom
domain** and save. GitHub writes the `CNAME` file into this repository for
you; nothing needs committing by hand.

**5. Tick Enforce HTTPS** once the certificate provisions, which can take up
to an hour and is greyed out until DNS checks pass.

Afterwards the old `nimyuk.github.io/LeoFoundHisSun/` address redirects to the
new domain, so links already sent keep working — as long as this repository is
never renamed.

One thing in the site needs changing at that point: five pages hardcode
`https://nimyuk.github.io/LeoFoundHisSun/assets/img/share.jpg` as the
`og:image`, the thumbnail shown when the link is texted. Those should become
`https://leofoundhissun.com/assets/img/share.jpg`.

### Other hosts

Netlify, Vercel, and Cloudflare Pages all deploy this repository as-is with no
build command and will serve it while the repository stays private, if you
would rather not make it public.

## Notes on the build

- **Responsive** from 320px up; the nav collapses to a menu below 860px.
- **Accessible**: skip link, keyboard-operable menu, visible focus rings,
  semantic landmarks, and a real `<details>` accordion for the FAQ.
- **Degrades without JavaScript** — the countdown is the only thing lost, and
  the date is still stated plainly three times on the page.
- **Respects `prefers-reduced-motion`**, which switches off every animation.
- **Prints cleanly**, in case anyone wants the details on paper.
- The only external request is the Google Fonts stylesheet. If you would rather
  the site make no third-party requests at all, delete those two `<link>` tags
  in `index.html` — the fallback stack (Iowan Old Style / Georgia) is a
  deliberate near-match, not an accident.
