
  # Application Wednesday

  AI-powered opportunity tracker for residencies, fellowships, grants, and fellowships. The original project is available at https://www.figma.com/design/UCyAl3mIGc7Tis5un66BVY/Application-Wednesday-UI-Design.

  ## Setup
  1) Copy `.env.example` to `.env.local` and set `VITE_COHERE_API_KEY` (already filled for this machine).  
  2) `npm install`  
  3) `npm run dev -- --host` then open the LAN URL on your Android device.

  ## Android / PWA
  - Manifest + icons + offline cache are included.  
  - In Chrome on Android: open the dev server/build URL → menu → *Install app* (Add to Home screen).  
  - A service worker caches the shell and falls back to `index.html` for offline route loads.

  ## AI analysis
  - Add an opportunity URL and tap **Analyze with AI**.  
  - The app fetches readable page text via `https://r.jina.ai/<url>` (for CORS) and sends it to Cohere Chat (`command-r-plus`).  
  - If the call fails or the key is missing, the UI falls back to sample data so you can keep testing.
  
