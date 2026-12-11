# botanbeauty

A responsive redesign of theglow.me with English and Thai content, locally hosted original photography, Home, About and Waitlist pages.

Run locally with Python 3:

```sh
python3 -m http.server 3000
```

Open http://localhost:3000. No build or package installation is needed.

The waitlist posts all nine visitor fields to FormSubmit, which emails botan.like@gmail.com. Subject: “botanbeauty — New waitlist signup”. Reply-To uses the visitor’s email. The form uses the service’s default CAPTCHA and confirmation page, a table email template, and a hidden spam trap. No mail client is needed.

Before launch: host the site over HTTP/HTTPS, submit the form once, and click the activation link FormSubmit sends to botan.like@gmail.com. Check Spam if needed. Inbox activation and end-to-end delivery are not yet verified. FormSubmit processes the visitor data; the form discloses this before submission. Documentation: https://formsubmit.co/documentation and https://formsubmit.co/help.

Existing first-200-member benefits are retained from the source website.

The original live Squarespace website has not been changed. Publish these files with any static web host when ready. Google Fonts supplies Montserrat and Noto Sans Thai, with system fallbacks.
