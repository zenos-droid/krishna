# KR$NA — Artist Concept

An unofficial fan concept using a Kube-inspired red and white layout. It is not affiliated with or endorsed by KR$NA or RomeTheme.

## Run locally

```powershell
npm install
npm run dev
```

Use `npm run build` for a production build. `npm run preview` previews the static build. The contact API requires Vercel development or a Vercel deployment.

## Deploy to Vercel

Run `npx vercel --prod` from this folder or import the repository as a Vite project. The Vite frontend and `api/contact.ts` function deploy together. For email delivery, set `RESEND_API_KEY`, `CONTACT_TO` and optionally `CONTACT_FROM` in Vercel environment variables. Without configuration, the form reports that delivery is unavailable.

## Structure

- `src/components/KubeSite.tsx` contains navigation, carousel, biography, discography, shows, videos, gallery, news, store, contact and footer.
- `src/data/` contains editable artist, release, collaborator, video, gallery, event and social data.
- `src/kube.css` and `src/store-extra.css` contain responsive styling and stationary backgrounds for Disco, Shows and Store.
- `public/assets/manifest.json` records image sources and rights status.
- `api/contact.ts` handles contact submission.

## Sources and limitations

Artist links and releases are based on the official KR$NA YouTube channel, Spotify artist catalogue and Apple Music. Biography context is from Rolling Stone India. Video credits are from the linked official uploads. Unverified dates and events are omitted. The store links to official visuals; no verified merchandise checkout is included. Spotify and YouTube playback depends on availability in the visitor’s region.

Video thumbnails are sourced from public YouTube thumbnail endpoints. Public access does not grant a reuse license. Confirm permission with the rightsholders before publishing. The original graphic is a concept illustration. Fixed CSS backgrounds may behave differently on mobile Safari.

Sources: https://www.youtube.com/channel/UChDX4wagpTQS0aTm4eyhJaw , https://open.spotify.com/artist/5C1S9XwxMuuCciutwMhp5t , https://music.apple.com/us/artist/kr%24na/1462405977 , https://rollingstoneindia.com/krsna-interview-still-here-album/
