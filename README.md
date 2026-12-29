# Alice Kim — Personal Blog

My little corner of the internet. Built with [Astro](https://astro.build/) and deployed via GitHub Pages.

This blog is where I write about tech, projects I'm working on, and whatever else is on my mind. Feel free to look around — and [reach out](mailto:aliceykim0828@gmail.com) anytime! 🌱

🔗 **Live site:** [yehee.github.io](https://yehee.github.io)

## Adding a note

The home page lists everything newest first. The `category` decides which filter it shows under: `projects`, `books`, `movies` or `random`.

**Short note:** add an entry to the `notes` list in `src/data/notes.ts`.

```ts
{
	title: 'Book or project name',
	text: 'One or two sentences about it.',
	category: 'books', // or 'projects'
	date: '2027-01-15', // YYYY-MM-DD
	href: 'https://example.com', // optional link
},
```

**Longer post:** create a file such as `src/content/blog/my-book.md`. It gets its own page and appears on the home page automatically.

```md
---
title: 'Book or project name'
description: 'The short line shown on the home page'
category: 'books'
pubDate: '2027-01-15'
---

Write your post here.
```

Run `npm run dev` to preview, then commit and push.

## Project Structure

```text
├── public/
├── src/
│   ├── components/
│   ├── content/
│   ├── layouts/
│   └── pages/
├── astro.config.mjs
├── README.md
├── package.json
└── tsconfig.json
```

Blog posts live in `src/content/blog/` as `.md` or `.mdx` files. Each file becomes a route automatically. Static assets (images, fonts, etc.) go in `public/`.

## Commands

All commands are run from the root of the project:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |

## Get in Touch

- 📬 Email: [your@email.com](mailto:aliceykim0828@gmail.com)
- 💼 LinkedIn: [linkedin.com/in/yourprofile](https://linkedin.com/in/yehee)
- 🛠️ Projects: [yehee.github.io](https://yehee.github.io)

---

Built with [Astro](https://astro.build/) · Themed after the [Astro Starter Kit: Blog](https://github.com/withastro/astro/tree/main/examples/blog)