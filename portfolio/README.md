# Portfolio

A personal portfolio site in three hand-written files, no build step:

- `index.html`: all the content
- `styles.css`: the design (colour tokens at the top)
- `script.js`: menu, keyboard shortcuts, scroll effects

Open `index.html` in a browser to view it. Fonts load from Google Fonts.

## Editing

All copy is plain HTML in `index.html`. Search for `EDIT` to find the
personal bits worth rewriting first (intro line, bio, portrait).

- **Portrait:** replace the `<div class="portrait">…</div>` block with
  `<img class="portrait" src="me.jpg" alt="Portrait of Wei">`.
- **Projects:** each project is an `<article class="case">`. Copy one to add
  another. The stat chips are the `<li><b>number</b>label</li>` items.
- **Colours:** change the tokens in the `:root` block of `styles.css`. The two
  dark-mode blocks below it hold the dark palette.
- **Highlighter:** wrap any words in `<mark>` to give them the yellow swipe.

## Keyboard shortcuts

| Key | Action |
| --- | --- |
| `W` `S` `T` `A` `C` | Jump to Work, What I do, Toolbox, About, Contact |
| `M` | Open or close the menu |
| `D` | Switch light and dark |
| `?` | Show all shortcuts |
| `Shift` + `↑` | Back to top |
| `Ctrl` | Presses the big key in the hero |

## Publishing

The folder is self-contained. To serve it with GitHub Pages from this repo it
will be at `/portfolio/`; to make it your main site, copy these files to the
root of a repo named `<username>.github.io`.
