# Dofollow Nofollow Checker (Chrome extension)

**Link badges (main feature):** on every website, each link gets a green **DO** (dofollow) or red
**NO** (nofollow / sponsored / ugc) badge and outline, right on the link. Switch it on or off in
the popup or with `Alt+Shift+D`, and choose *Only DO / Only NO* and *External / Internal*.
The badges are drawn in a separate layer above the page: the site's layout, styles and clicks are
not touched, and only links currently on screen are measured.

Also included:

1. **Bulk checker** (full page): paste a list of backlink pages and your website. For every page
   it tells you whether the link to your site is **Dofollow**, **Nofollow** (including
   `sponsored` / `ugc`), **Mixed**, or **not found**, with the anchor text, the linked URL and the
   `rel` value. Excel / CSV export.
2. **Popup** (current tab): every link on the page you are looking at, split into dofollow /
   nofollow and external / internal, with an optional on-page highlight.

## Install

1. Open `chrome://extensions` (or `edge://extensions`).
2. Turn on **Developer mode** (top right).
3. Click **Load unpacked** and select this `dofollow-nofollow-checker` folder.
4. Pin the extension from the puzzle-piece menu.

After changing any file, click the reload icon on the extension's card.

## Bulk checker

Open it with **Bulk checker** in the popup.

- **Your website**: `example.com` matches the domain and its subdomains. A full URL
  (`example.com/page`) looks for links to that exact page first.
- **Pages to check**: one URL per line. For a different target per page, put it after the URL
  (`https://site.com/post   client-site.com`), which is also what you get when you paste two
  columns from a sheet. **Import CSV / Excel** (or drag and drop) picks the URL column by itself.
- Leave the website empty to only count dofollow / nofollow outbound links on each page.

The first run asks once for permission to load websites. Pages are fetched in the background
(8 at a time, 2 per website): no tabs open and nothing changes in your browsing. Results are saved
as they arrive, so you can close the tab and come back.

| Result | Meaning |
| --- | --- |
| Dofollow | Every link to your site passes authority |
| Nofollow | Every link has `nofollow`, `sponsored` or `ugc`, or the page itself is nofollow |
| Mixed | Some links are dofollow and some are not (click the row to see each one) |
| Link not found | The page loaded, but its HTML has no link to your site |
| Blocked / Error | The site refused the background request, or the page is down |

Also checked for each page: robots meta tag and `X-Robots-Tag` header (**page-level nofollow**
and **noindex**), redirects, HTTP status, and a canonical pointing to another domain.

**Deep check** appears when some pages are *not found*, *blocked* or failed. It opens just those
pages in a minimized window and reads the fully rendered page, which gets past most bot protection
and finds links added by JavaScript. It is slower, so it only runs when you click it.

## Popup

Click the toolbar icon (or `Alt+Shift+F`) on any page: the badge switch and its filters, link
counts, a searchable list of every link, and **Copy** / **CSV**.

## How links are classified

- `rel` is read case-insensitively, space or comma separated. `nofollow`, `sponsored` and `ugc`
  all count as nofollow, as Google treats them. `noopener` / `noreferrer` do not.
- A robots `nofollow` / `none` (meta tag, or `X-Robots-Tag` for all crawlers or Googlebot) makes
  every link on the page nofollow.
- Links inside HTML comments and `<noscript>` are ignored; relative links and `<base href>` are
  resolved; `mailto:`, `tel:`, `javascript:` and `#fragment` links are skipped.

## Tests

```
npm i --no-save jsdom
node tests/core.test.mjs
node tests/live.mjs https://en.wikipedia.org/wiki/Nofollow google.com
```
