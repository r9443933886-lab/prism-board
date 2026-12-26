# Prism Board

A colorful, responsive creative workspace built with HTML, CSS and vanilla JavaScript.

## Features

- Create, edit and delete projects
- Track progress and status with live summary counts
- Search and filter the project library
- Browse original, color-coded geometric artwork
- Save projects in browser local storage
- Responsive layout with keyboard-accessible controls

## Run locally

Open `index.html` in a modern browser. For a local web server, run:

```sh
python -m http.server 8080
```

Then visit http://localhost:8080.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page structure and project editor |
| `styles.css` | Responsive layout and visual design |
| `app.js` | Project management, filtering and persistence |

The initial projects are editable examples. Data stays in the current browser on the current device. Clearing browser storage removes saved projects.
