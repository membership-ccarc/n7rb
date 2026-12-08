# How to post news

Each news post is one file in this folder. The News page lists them newest first.

## Add a post

1. Copy `_template.md` and rename the copy `YYYY-MM-DD-short-name.md`,
   for example `2027-01-15-january-hike-recap.md`.
   Use lowercase letters, numbers, and dashes only.
2. Change the `date` and `title` between the `---` lines at the top.
3. Replace the sample text below them with your post.
4. Commit and push. The site updates in a minute or two.

The short name in the filename becomes the post's link:
`2027-01-15-january-hike-recap.md` → `n7rb.org/news#january-hike-recap`.
Don't rename an old post's file, or links to it will stop working.

## The top of the file

```
---
date: 2027-01-15
title: Your Headline Here
image: nerds-on-a-hike
---
```

- `date`: always written YYYY-MM-DD. The page shows it as "January 15, 2027".
- `title`: the headline. If it contains a colon, put the whole title in
  double quotes: `title: "Nerds on a Hike: Join Us January 9"`.
- `image` (optional): a picture beside the headline. Today the only choice is
  `nerds-on-a-hike` (the badge). Leave the line out for no picture.

## Writing the post

| You type | You get |
|---|---|
| A blank line between paragraphs | Separate paragraphs |
| `**When:** 10:00 AM` | **When:** 10:00 AM |
| `[Facebook page](https://www.facebook.com/CCARCHelena/)` | A link |
| `[Email us](mailto:membership@ccarc-info.org)` | An email link |
| `[Read the newsletter →](/newsletters/newsletter-2027-01.pdf)` | A link to a file on our site |
| `## What to Expect` | A subheading |
| Lines starting with `- ` | A bulleted list |

Links to other websites and to PDFs open in a new tab automatically.

## Adding a photo

1. Put the photo in `public/news/`, named with lowercase letters, numbers,
   and dashes, like `public/news/january-hike-summit.jpg`. Use a JPEG or PNG
   about 1,400 pixels wide; full-size phone photos load slowly.
2. On its own line in the post, between blank lines, write:

```
![Who and what is in the photo](/news/january-hike-summit.jpg "Optional caption shown under the photo")
```

The part in square brackets describes the photo for people using screen
readers, so say who and what is in it. The caption in quotes is optional.
If the photo file is missing, the site won't publish the change.

## If something's wrong

If a post is missing its date or title, or the date isn't YYYY-MM-DD, the
site won't publish the change. The old version stays up, and the build log
on Vercel names the file and what to fix.

## Hiding a post

Rename the file so it starts with an underscore, like
`_2027-01-15-draft.md`. Files starting with `_` never appear on the site,
which also makes it a way to save a draft.
