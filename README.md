# Portfolio

Exported from [this design](https://www.magicpatterns.com/os/aMc79ptm6w8mmNz9uLAWt9?file=ea7WEpb4r4xhBrKfK3aijf) on [Magic Patterns](https://magicpatterns.com).

## Getting started

1. `npm install`
2. `npm run dev`

## Contact form (EmailJS)

Create an EmailJS email service and a template addressed to the portfolio contact email. The template uses these variables:

- `{{from_name}}` for the sender’s name
- `{{reply_to}}` for the sender’s reply address
- `{{subject}}` for the selected subject
- `{{message}}` for the message body

Copy `.env.example` to `.env.local`, fill in the service ID, template ID, and public key from EmailJS, then restart the Vite dev server. The public key is intended for browser use; do not put an EmailJS private key in this frontend project.
