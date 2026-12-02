# Smart Wallet Demo Website

A responsive front-end website inspired by the screenshots supplied in the chat.

## Included
- Home dashboard layout
- Sample INR order list, sorting and minimum-amount search
- Home / Order / Team / Support navigation preview
- Game and Telegram links supplied by the site owner
- Mobile-first responsive styling

## Run locally
1. Extract the ZIP.
2. Open `index.html` in a browser.

For local development, you can also run:
```bash
python -m http.server 8000
```
Then open `http://localhost:8000`.

## Important before publishing
This is a front-end prototype. Order/payment buttons do not transfer money or initiate transactions. The figures are sample UI data, not verified earnings or live exchange rates.

For a production service, add:
- Secure backend authentication, password hashing, sessions and rate limiting
- Database-backed user, order and audit records
- A compliant payment provider and verified payment webhooks
- Server-side authorization and fraud prevention
- Privacy policy, terms, risk disclosures and customer support details
- Independent legal/compliance review for any financial, crypto or referral activity

Never collect users' UPI PIN, OTP, card PIN or wallet seed phrase.
