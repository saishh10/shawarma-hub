# Shawarma Hub website (React + Vite)

## Run
```
npm install
npm run dev      # local dev server
npm run build    # production build in /dist
npm run preview  # preview the build
```

## Deploy
Upload the repo to Vercel or Netlify (build command `npm run build`, output `dist`), or upload the `dist` folder to any static host.

## Where to change things
- `src/data.js`: menu items and prices, phone number, WhatsApp number, map and Instagram links, gym plan days and discounts.
- `src/assets/`: logo and photos (replace with the client's real photos, keep the same file names).
- `src/index.css`: all styling and colours (CSS variables at the top).
- `src/components/`: Hero (plan widget), HowItWorks, Calculator, Gallery, Menu, Visit, Cart, GymPage, Motion (scroll reveal + count-up).

## Notes
- Gym plan discounts (10% for 15 days, 15% for 30 days) and the other delivery time options are placeholders (default is 12 pm afternoon) to confirm with the client.
- WhatsApp orders go to the same number as the phone: 8928686823.
