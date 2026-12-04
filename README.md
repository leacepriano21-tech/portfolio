# Lea Fee A. Cepriano — Portfolio

**Live: https://leafeecepriano.vercel.app**

My personal portfolio site: who I am, what I work with, and the projects I've built, with screenshots of each one.

## Projects featured

| Project | Stack | Code |
|---|---|---|
| Inventory Management System | Python, Django, SQLite | [repo](https://github.com/leacepriano21-tech/inventory-management-system) |
| Food Ordering System | JavaScript, Node.js, Express, SQLite | [repo](https://github.com/leacepriano21-tech/food-ordering-system) |
| Barangay Information System | Next.js, React, CSS | [repo](https://github.com/leacepriano21-tech/barangay-information-system) |
| Bluetooth Plant-Watering Car | Arduino (C++), HC-05, L298N | [repo](https://github.com/leacepriano21-tech/bluetooth-plant-watering-car) |
| Bluetooth RC Car with Obstacle Stop | Arduino (C++), HC-05, HC-SR04, L298N | [repo](https://github.com/leacepriano21-tech/bluetooth-rc-car) |

## How it's built

- Plain **HTML, CSS and JavaScript**: no framework and no build step, so it loads fast and deploys anywhere.
- Light and dark themes follow the visitor's system setting.
- Responsive from phone to desktop; screenshots open in an accessible viewer (`<dialog>`, keyboard arrows, Esc).
- Screenshots were captured from each app running locally with its fictional demo data; the Arduino schematic and flowchart are hand-made SVGs.
- Hosted on **Vercel** as a static site; every push to `main` deploys automatically. `vercel.json` makes browsers revalidate images on each visit (so a replaced image never shows stale) and adds security headers: a Content-Security-Policy, no framing, and a minimal Permissions-Policy.

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
npx serve .
```

## Structure

```
index.html        page content
styles.css        layout, themes, components
script.js         mobile menu and screenshot viewer
assets/
  lea.webp        portrait
  shots/          app screenshots (inventory, food, barangay)
  arduino/        plant-watering car: schematic.svg and flow.svg
  arduino-rc/     RC car with obstacle stop: schematic.svg and flow.svg
  og.png          social preview image
  favicon.svg, apple-touch-icon.png
```

## License

Code: MIT, see [LICENSE](LICENSE). Portrait and personal content © 2026 Lea Fee A. Cepriano.

## Contact

[LinkedIn](https://www.linkedin.com/in/leafeecepriano/) · [GitHub](https://github.com/leacepriano21-tech)
