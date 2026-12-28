# joel-paul

My portfolio: https://wheezyturbo.github.io/joel-paul/

The name on the first screen is eight paper letters you can throw. Something always puts them back. The projects page is a mine shaft with a lift. Going to another page crumples this one up and drops it.

Next.js, React and TypeScript, written out as plain files. There is no server.

- [`source/`](source): the pages, words and drawings
  - `app/`: the pages
  - `content/`: the words, one file for each project
  - `components/art/`: the drawings, as SVG
  - `lib/letters.ts`: the letters, with [matter-js](https://github.com/liabru/matter-js) doing the falling
  - `lib/crumple.ts` and `components/Turn.tsx`: the crumple, a view transition with a canvas over it
- everything else: the built site, which GitHub Pages serves from here

```sh
cd source
npm install
npm run dev      # http://localhost:3000/joel-paul
npm run build && npm run check
npm run ship     # builds, then puts the result in the root
```

Shantell Sans is under the [SIL Open Font License](licences/OFL-shantell-sans.txt), and matter-js under the [MIT licence](licences/matter-LICENSE.txt).
