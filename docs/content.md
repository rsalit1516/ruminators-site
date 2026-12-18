# Editing the site's content

The words, links, video and photos on the site live in [`content/`](../content/) as JSON files.
To change something, edit the file, open a PR into `develop`, and check it on staging.

Upcoming gigs are **not** here. They come from the setlists app.

| To change | Edit |
|---|---|
| Band name, tagline, "Welcome to the show" intro | `content/band.json` |
| Home page wording and the six collage photos | `content/home.json` |
| Members: name, instrument, photo, optional `bio` | `content/members.json` |
| Contact and booking text | `content/contact.json` |
| Facebook, Instagram and YouTube links | `content/links.json` |
| Featured video and playlist | `content/videos.json` |
| Gallery photos, in display order | `content/photos.json` |

## JSON in one minute

- Text goes in straight double quotes: `"name": "Jon Gaiman"`.
- Put a comma between items, but not after the last one.
- For quotes and apostrophes *inside* the text, use curly ones (“ ” ’).

If something is wrong, the tests and build fail with a message that names the file and the field:

```
content/members.json is invalid:
✖ Too small: expected string to have >=1 characters
  → at [2].instrument
```

Entries are counted from 0, so `[2]` is the third one.

## Videos

`featured.id` is the 11 characters after `watch?v=` in a YouTube link. For
`https://www.youtube.com/watch?v=4BiFoDGr-f8` it is `4BiFoDGr-f8`. It can be on any channel, and
`title` is what the Music page shows under it.

`playlistId` is the channel's automatic "uploads" playlist, so new videos appear on their own. It is
the channel id with the leading `UC` changed to `UU`.

## Adding a photo

1. Prepare it. This resizes it, converts it to WebP, and removes hidden data such as the GPS
   location phones record:

   ```bash
   npm run add-photo -- "C:/path/to/photo.jpg" gallery/jon-keys
   ```

   For a member's square portrait, add the crop's left edge, top edge and size in pixels:

   ```bash
   npm run add-photo -- "C:/path/to/photo.jpg" members/jon --square 500,130,700
   ```

2. Add it to `content/photos.json`:

   ```json
   {
     "id": "jon-keys",
     "src": "/images/gallery/jon-keys.webp",
     "width": 1350,
     "height": 1011,
     "alt": "Jon Gaiman playing keyboards",
     "credit": "Photographer’s name"
   }
   ```

   - `width` and `height` are the prepared photo's size. `add-photo` prints them.
   - `alt` describes the photo for people who can't see it.
   - `credit` is the photographer. Leave it out only if the photo isn't a professional's. The
     photographers let the band use their work on condition that they're credited.

3. To use it in the home page collage, put its `id` in `hero.collage` in `content/home.json`. The
   collage takes exactly six, in this order: top left, top right, **middle (the full band)**, bottom
   left, bottom center, bottom right.

### Before you add one

- **This repo is public**, and a photo stays in its history even after it's deleted. Never commit an
  original straight from a phone.
- Make sure the photographer is happy for the band to use it. Brian Sugerman and Mitch Levine have
  agreed, with attribution. Don't crop their signatures out of gallery photos.
- Artwork already in the band's existing photos (backdrop, drum head) is fine. Don't introduce new
  trademarked images, such as Grateful Dead skulls or bears.
