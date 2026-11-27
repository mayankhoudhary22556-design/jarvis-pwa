JARVIS AI CONNECTED BUILD

1) Extract this ZIP.
2) In your existing GitHub jarvis-pwa repository, upload/replace everything from this ZIP. The root must contain package.json, server.js and public/.
3) Commit changes.

DEPLOY ON RENDER
1. Sign in at https://render.com/
2. New + > Web Service.
3. Connect GitHub and select jarvis-pwa.
4. Runtime Node; Build command: npm install; Start command: npm start.
5. In Environment add:
   OPENAI_API_KEY = your secret OpenAI API key
   JARVIS_ACCESS_CODE = a long private passphrase you create
   OPENAI_MODEL = gpt-5.5 (optional; this is the default)
6. Save and deploy.
7. Open the Render HTTPS URL. It serves the JARVIS app and its AI backend.
8. On first chat, enter your JARVIS_ACCESS_CODE.

SECURITY
Never put the OpenAI key in GitHub, browser code, or chat. API use is billed separately from ChatGPT. Set usage limits/alerts on the OpenAI Platform. The access code is a basic personal gate, not full authentication for a public multi-user app. Render free services may sleep while idle. Install from the Render HTTPS URL using Chrome > menu > Install app.
