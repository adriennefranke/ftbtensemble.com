# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two audiences carry equal weight; neither is secondary when trade-offs come up.

- **Presenters and press:** venues, curators, arts organizations, and writers deciding whether to book, list, or cover the ensemble. They need a credible electronic press kit: who FTBT is, what it plays, where it has played, recordings, and copy-ready bios.
- **Listeners and the St. Louis community:** audience members and local music people following upcoming shows, revisiting past programs, and listening to recordings.

## Product Purpose

ftbtensemble.com is both the EPK and the public archive of First Thought / Best Thought Ensemble: a record of performances (programs, pieces, performers, instrumentation, venues), recordings, and people. Success means a presenter can assess and contact the ensemble without asking for more material, and a listener can find what is coming up and what has happened.

## Positioning

- **Indeterminate, open-ended repertoire.** FTBT plays scores that invite interpretation rather than fixed realization (Cage, Oliveros, Riley, Pisaro, Houben and the Wandelweiser collective), and favors attentiveness over overt virtuosity. Some works have to be reworked to be playable now (e.g. Cage's *Radio Music* transposed to the AM dial).
- **St. Louis rootedness.** A local ensemble of St. Louis musicians performing in St. Louis places: Dissonant Works, Council Circle in Forest Park, Christ Church Cathedral, the Kranzberg Arts Center.

## Operating Context

- The lineup rotates from program to program; directed by Duane Bridges.
- Announcements and programs go out on Substack and Instagram; recordings live on Bandcamp and are embedded on the site.
- Site content is maintained by hand by ensemble members (see README.md): new shows are added by copying an `<article class="show">`, recordings by copying a Bandcamp embed section. Header and footer are repeated in each page.

## Capabilities and Constraints

- **Plain static HTML/CSS, no build step.** Hosted free on GitHub Pages at the custom domain ftbtensemble.com (CNAME). Must stay hand-editable by non-developers.
- Pages: Home, About, Shows (upcoming + past), Recordings (Bandcamp embeds + liner notes), Get in Touch (booking, press, bios), 404.
- Footer carries socials (Instagram, Substack, Bandcamp) and a Venmo donation link.
- **Open:** Venmo handle (`REPLACE-WITH-VENMO-HANDLE` placeholder); founding story on About; missing instrumentation for some performers.

## Brand Commitments

- Name: **First Thought / Best Thought Ensemble**, short form **FTBT**.
- **All site copy must be human-written.** Never generate or invent copy. Use text taken from the ensemble's existing Instagram, Bandcamp, or Substack posts, or leave an explicit placeholder such as `TODO: Add [xyz] copy here`.
- The original brief (website-plan.md) describes an aesthetic direction; it was not reconfirmed as binding during init and is left to visual work to weigh.

## Evidence on Hand

- Ensemble description and bios: index.html, about.html, contact.html (short and long press bios).
- Six 2026 concerts with programs and performers: shows.html.
- Recording: John Cage, *Radio Music*, live at Dissonant Works, Sept 27 2026, released by Dulad Music Curators as *Contemporary Practices No. 03* (Bandcamp album 2488021486).
- 2026 performer roster and repertoire list: about.html.
- **Absent:** photographs (to be provided by the ensemble; keep placeholders until then, never use stock or generated imagery), press quotes, reviews, testimonials. Do not fabricate any of these.

## Product Principles

1. **Serve the presenter and the listener equally.** Every page should work as press kit and as archive.
2. **The record is the proof.** Real programs, pieces, performers, and venues carry credibility; never pad with invented claims or copy.
3. **Human words only.** Copy comes from the ensemble or stays a visible TODO.
4. **Stay simple to maintain.** Any change must keep the site static and copy-paste editable.
5. **Protect the music's character.** Indeterminacy, listening, and place are the ensemble's identity; the site should not misrepresent it as a conventional concert band.
