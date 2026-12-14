# Angular Lab 5 - Routing Example

This project recreates the Angular routing practical shown in the supplied lab PDF.

## Requirements
- Node.js (LTS)
- npm

## Run the project
1. Extract the ZIP file.
2. Open the extracted `angular-routing-lab5` folder in VS Code.
3. Open Terminal in that folder.
4. Run:

   ```bash
   npm install
   npm start
   ```

5. Open `http://localhost:4200`.

## Routes
- `/home` - Product table
- `/about` - About page
- `/contact` - Contact page
- `/product-updates` - Product updates page
- `/product-offers` - Product offers page

## Main routing concept
`src/app/app.routes.ts` maps each URL path to its component. The `<router-outlet>` in
`app.component.html` displays the component selected by the current route. Links use
`routerLink` so navigation happens without a full page reload.
