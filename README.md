# Sidveksa Webcraft Studio

## Run locally

```powershell
npm install
npm run dev
```

The site runs at `http://127.0.0.1:5173`. The WhatsApp API endpoint runs on `http://127.0.0.1:3001`.

## WhatsApp Cloud API

Copy `.env.example` to `.env` and set:

- `WHATSAPP_ACCESS_TOKEN`: Meta WhatsApp Cloud API access token
- `WHATSAPP_PHONE_NUMBER_ID`: WhatsApp Business phone number ID
- `WHATSAPP_TO_PHONE`: recipient number in international format

The contact form sends a text message to the configured recipient through `POST /api/contact/contact`.

## Production

```powershell
npm run build
npm start
```
