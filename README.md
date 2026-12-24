# dhruvarao10.github.io

My site and blog. Built with [Astro](https://astro.build), deployed to GitHub Pages on every push to `main`.

```sh
npm install
npm run dev        # http://localhost:4321, drafts visible
npm run build      # drafts left out
```

## Write a post

```sh
npm run new "My post title"
```

That makes `src/content/posts/my-post-title.md`. The file name is the URL. Fill in `description`, it shows in the list, in search results and in link previews. Delete `draft: true` and push when it is ready.

What works inside a post:

| Thing | How |
| --- | --- |
| Math | `$inline$` and `$$block$$`, rendered at build time |
| Code | fenced blocks, add ` title="train.py"` after the language for a file name |
| Notes | `text[^1]` and `[^1]: the note`. They sit in the margin on wide screens and at the end on phones |
| Images | put the file next to the post, then `![alt text](./plot.png)` |
| Interactive figures | name the post `.mdx` and import a component, see `springs.mdx` and `Chain.astro` |
| Devanagari, Kannada | just type it, the fonts load only when used |

The contents list and the link preview image are made automatically.

## Change the rest

- Projects on the home and Work pages: `src/data/work.ts`
- Links in the footer: `src/data/site.ts`
- Jobs: `src/data/jobs.ts`
- Bio: `src/pages/index.astro` (short) and `src/pages/about.astro` (long)
- Colours and type: the top of `src/styles/global.css`
