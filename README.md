# ftbtensemble.com

Website and press kit for **First Thought / Best Thought Ensemble**. It's plain HTML and CSS with no build step, so GitHub Pages can host it for free.

```
index.html        Home
about.html        Biography, history, performers, repertoire, venues
live.html        Upcoming + past performances (programs, performers, instrumentation)
recordings.html   Bandcamp embeds + liner notes
contact.html      Contact, booking, press kit (copyable bios)
404.html          Not-found page
assets/css/style.css
assets/js/slash.js  Spins the "/" in the name now and then (keep <span class="slash">/</span> in the header and home title)
assets/fonts/     Routed Gothic (SIL Open Font License; keep RoutedGothic-OFL.md with the files)
assets/img/       Favicon; put photos here
CNAME             Custom domain for GitHub Pages
```

## Preview locally

```sh
python3 -m http.server 8000
# open http://localhost:8000
```

## Common edits

- **Venmo link**: in the footer of every page, replace `<span class="todo">TODO: Add Venmo link</span>` with `<a href="https://venmo.com/u/YOUR-HANDLE">Venmo</a>`.
- **TODOs**: placeholders for copy still to be written look like `TODO: Add … here`. Search the files for `TODO` to find them all.
- **Add an upcoming show**: in `live.html`, copy the block marked `SHOW TEMPLATE` and paste it under *Upcoming*, in place of the season message. Set the `id` and `datetime` to the date (`YYYY-MM-DD`), and list each performer as `Name, instrument` (or just the name if the instrument isn't known). When the show is over, move it to the top of its year's section.
- **New year of shows**: add a `<section class="section" id="y2027">` with `<h2>2027</h2>` above the 2026 section, and a matching link in the jump links at the top of the page.
- **Home page**: after a show happens, update the *Live* excerpt in `index.html` so it matches the latest program.
- **Venues**: if a show is at a new venue or adds a date to an existing one, update the *Venues* list in `about.html` (and the short list on the home page).
- **Add photos**: put images in `assets/img/photos/` and replace the dashed photo slot in `about.html` (the HTML comment there shows the code to use).
- **Add a recording**: copy the `<section>` block in `recordings.html`. Get the album ID from Bandcamp (Share/Embed, then Embed this album) and replace `album=2488021486` in the iframe `src`.
- **Header and footer**: these are repeated in each HTML file, so an edit to one has to be made in all five pages (find and replace works well).

## Deploy to GitHub Pages

1. Create a GitHub repository (for example, `ftbt-website`) and push these files to the `main` branch.
2. In the repository, open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, then select `main` and `/ (root)`.
3. **Custom domain** (after buying `ftbtensemble.com`):
   - At your domain registrar, add DNS records:
     - `A` records for `@` pointing to `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
     - A `CNAME` record for `www` pointing to `<your-github-username>.github.io`
   - In **Settings → Pages**, enter `ftbtensemble.com` as the custom domain. Once the DNS check passes, tick **Enforce HTTPS**.
   - It's also worth verifying the domain under your GitHub account's **Settings → Pages**, which keeps anyone else from claiming it.

> If you want to publish **before** buying the domain, delete the `CNAME` file first. Otherwise GitHub will redirect visitors to a domain that doesn't exist yet. Add the file back (or set the domain in Settings) once the domain is live.
