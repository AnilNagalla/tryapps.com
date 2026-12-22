# tryapps.com — Open Apps Lab

Official holding company website and application directory for **Open Apps Lab**, hosted at `https://tryapps.com`.

All applications featured on `tryapps.com` are owned and built by **Open Apps Lab**.

## Featured Applications

| Application | Domain | Description |
| --- | --- | --- |
| **PDF Clad** | https://pdfclad.com | Document studio to edit, combine, convert, redact, annotate, protect, and email PDFs. |
| **DocuClad** | https://docuclad.com | Enterprise eSignature and agreement workflow platform with audit trails and templates. |
| **The Wonder Lab** | https://wonderlab.cloud.run | Applied innovation and interactive discovery lab incubated by Open Apps Lab. |
| **Games Arcade** | https://games.openappsai.com | 12 live browser-native games originally launched on openappsai.com. |

## Local Development

```bash
npm run check
npm start
```

The server listens on `http://localhost:8080` (configurable via `PORT`).

## Deployment (Google Cloud Run)

```bash
gcloud run deploy tryapps \
  --source . \
  --project project-de13c063-1963-4887-a62 \
  --region us-central1 \
  --allow-unauthenticated
```

Health check endpoint: `GET /healthz`
