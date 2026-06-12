# matthewkoscak.com

This is the code for my personal website and blog. It's a quiet, fast, single-column
site built with [Astro](https://astro.build). Posts are plain text files. The
published site is static HTML with essentially no JavaScript — no analytics, no
cookies, no tracking, no popups.

**You don't need to know how to program to run this site.** This guide explains
everything in plain English, step by step.

---

## The big picture (read this once)

- Every blog post is a single text file in the folder `src/content/blog/`.
- The **name of the file** becomes the web address. For example,
  `why-evals-fail.md` becomes `matthewkoscak.com/blog/why-evals-fail`.
- Each post starts with a small settings block (called "frontmatter") between
  two lines of `---`. That's where the title, date, description, tags, and
  draft on/off switch live.
- To put new writing on the internet, you **save** your file, then **commit and
  push** using Cursor's Source Control panel (explained below). That's it.

---

## 1. How to add a new post

1. In Cursor's file list on the left, open the folder `src/content/blog/`.
2. Find the file named `_template.md`. **Right-click it and choose "Copy", then
   right-click the folder and choose "Paste"** to make a duplicate. (The
   template's name starts with an underscore, which means it never gets
   published — it's just a starting point to copy.)
3. **Rename the copy** to whatever you want the web address to be. Use only
   lowercase letters and dashes instead of spaces. For example:
   `why-evals-fail.md`. Keep the `.md` at the end.
4. Open your new file and fill in the settings at the top:

   ```
   ---
   title: "Why evals fail"
   date: 2026-06-11
   description: "A one-sentence summary of the post."
   tags: ["work"]
   draft: true
   ---
   ```

   - **title** — the headline, in quotes.
   - **date** — written as YEAR-MONTH-DAY, like `2026-06-11`.
   - **description** — one sentence; used for Google and link previews.
   - **tags** — `["work"]`, `["personal"]`, or both: `["work", "personal"]`.
   - **draft** — leave it `true` while writing; change to `false` to publish.

5. Below the second `---`, **write your post** in plain text. Leave a blank line
   between paragraphs. (This is "Markdown" — for most writing you can ignore
   that word and just type normally.)
6. **Save** the file (`Cmd+S`).
7. When you're ready for the world to see it, change `draft: true` to
   `draft: false`, save again, then publish (see section 3).

### A few formatting basics (optional)

- A heading: start a line with `## `.
- **Bold**: wrap words in `**double asterisks**`.
- A link: `[the words people see](https://the-address.com)`.
- A code block (for YAML or Python): put three backticks ` ``` ` on their own
  line before and after the code.

---

## 2. How to preview the site on your own computer

You can see exactly what the site looks like before publishing anything.

1. Open the built-in terminal in Cursor: the menu **Terminal → New Terminal**.
2. The first time only, type this and press Enter to install the tools:

   ```
   npm install
   ```

3. Then, any time you want to preview, type this and press Enter:

   ```
   npm run dev
   ```

4. The terminal will print a web address, usually:

   **http://localhost:4321**

   Hold `Cmd` and click that link, or type it into your browser. You'll see your
   live-updating site. As you edit and save files, the browser updates by itself.
5. When you're done previewing, click in the terminal and press `Ctrl+C` to stop.

> Note: while previewing on your own computer you **will** see draft posts so you
> can check them. Drafts are still hidden from the real, published website.

---

## 3. How to publish (put your changes on the internet)

Publishing means sending your saved changes to GitHub. Here's the click-by-click
using Cursor's **Source Control** panel:

1. Click the **Source Control** icon in the far-left toolbar. It looks like a
   small branching/fork symbol. (Or press `Ctrl+Shift+G`.)
2. You'll see a list of the files you changed. This is normal.
3. In the message box at the top, type a short note about what you did, e.g.
   `Add post: why evals fail`.
4. Click the **Commit** button (the checkmark, or the button labeled "Commit").
   - If it asks whether to stage all changes, say **Yes**.
5. Click **Sync Changes** (or **Push**). This uploads everything to GitHub.
6. Done. If your site is connected to a host like Netlify, Vercel, or
   Cloudflare Pages, it will rebuild and your post appears at
   `matthewkoscak.com` within a minute or two.

That's the whole publishing workflow: **Save → Commit → Sync/Push.**

---

## 4. How to mark a post as draft vs. published

In the settings block at the top of any post, look for this line:

```
draft: true
```

- `draft: true` → the post is hidden from the live website. Use this while
  you're still writing.
- `draft: false` → the post is published and will appear on the site the next
  time you commit and push.

Change the word, save the file, then publish (section 3).

---

## 5. How to edit the homepage intro and the About page

- **Homepage intro** (the 2–3 sentence blurb under your name): open
  `src/pages/index.astro` and edit the sentence inside the paragraph near the
  top. It's clearly marked with a comment that says "Intro: edit these
  sentences." Save, then publish.
- **About page**: open `src/pages/about.astro` and replace the placeholder text
  in each section. The sections are already labeled. Save, then publish.
- **Your name, tagline, or email-list username**: open `src/consts.ts`. This one
  small file holds your site title, the site description, and your Buttondown
  username.

---

## 6. Connecting the email signup (Buttondown)

At the bottom of every post there's a one-line "Get new posts by email" form
that sends subscribers to [Buttondown](https://buttondown.com).

To turn it on:

1. Create a free Buttondown account and note your username.
2. Open `src/consts.ts`.
3. Replace `BUTTONDOWN_USERNAME` with your real username (keep the quotes).
4. Save and publish.

Until you do this, the form still appears but points at a placeholder.

---

## Quick reference

| I want to...              | Do this                                                       |
| ------------------------- | ------------------------------------------------------------- |
| Write a new post          | Copy `_template.md`, rename it, fill in the top, write        |
| Preview locally           | Terminal → `npm run dev` → open http://localhost:4321         |
| Publish                   | Source Control → type message → Commit → Sync/Push            |
| Hide a post               | Set `draft: true`                                             |
| Publish a draft           | Set `draft: false`                                            |
| Edit homepage intro       | `src/pages/index.astro`                                       |
| Edit About page           | `src/pages/about.astro`                                       |
| Change name / email setup | `src/consts.ts`                                               |

---

## For the curious: how it's organized

```
src/
  content/blog/      ← your posts live here (one .md file per post)
    _template.md     ← copy this to start a new post (never published)
  pages/             ← the site's pages (home, about, post pages, tags, RSS)
  components/        ← small reusable pieces (header, post list, email form)
  layouts/           ← the shared page shell
  styles/global.css  ← the single, commented stylesheet (colors, fonts)
  consts.ts          ← your name, tagline, Buttondown username
public/              ← files served as-is (favicon, robots.txt)
```

You can ignore all of this for day-to-day writing. The only folder you'll touch
regularly is `src/content/blog/`.
