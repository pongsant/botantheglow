# botanbeauty

A responsive redesign of theglow.me with English and Thai content, locally hosted original photography, Home, About and Waitlist pages.

Run locally with Python 3:

```sh
python3 -m http.server 3000
```

Open http://localhost:3000. No build or package installation is needed.

The waitlist posts all five visitor fields (first name, email, service interest, preferred language, and optional referrer) to FormSubmit, which emails botanglow.skin@gmail.com. Subject: “botanbeauty — New waitlist signup”. Reply-To uses the visitor’s email. The form uses the service’s default CAPTCHA and confirmation page, a table email template, and a hidden spam trap. No mail client is needed. A botanbeauty autoresponse thanks the registrant in their selected preferred language and includes the submitted details. It is sent by FormSubmit; this does not configure a custom botanbeauty sender address. Autoresponse requires CAPTCHA to stay enabled and a standard POST (not AJAX). The site shows a security-check handoff message, and FormSubmit redirects successful submissions back to the waitlist page, opening a thank-you dialog with a checkmark and email update message.

Before launch: host the site over HTTP/HTTPS, submit the form once, and click the activation link FormSubmit sends to botanglow.skin@gmail.com. Check Spam if needed. Inbox activation and end-to-end delivery are not yet verified. FormSubmit processes the visitor data; the form discloses this before submission. Documentation: https://formsubmit.co/documentation and https://formsubmit.co/help.

Existing first-200-member benefits are retained from the source website.

The original live Squarespace website has not been changed. Publish these files with any static web host when ready. Google Fonts supplies Montserrat and Noto Sans Thai, with system fallbacks.

The homepage slideshow includes two photos (5 seconds each) and a silent 9-second MP4 trimmed from IMG_0967.MOV. Export verified at approximately 9 seconds with zero audio tracks. Video plays inline, resets on entry, and pauses in background tabs.

Homepage video upgraded to original portrait 4K (2160 × 3840), using botan-care-video-4k.mp4. Export retains the silent nine-second clip.

Pending owner information: add the LINE profile link to all footers; this link has not been supplied yet.

The automatic confirmation includes a public PDF download link chosen by the form’s preferredLanguage field: Thai → assets/guides/skin-secrets-th.pdf, English → assets/guides/skin-secrets-en.pdf. Publish both PDFs with app.js before testing delivery. These are download links, not email attachments.

English signups receive both the English skin guide and Botan Training Guide (assets/guides/botan-training-en.pdf) in the same automatic email. Thai signups receive both the Thai skin guide and Thai Botan Training Guide (assets/guides/botan-training-th.pdf) in the same automatic email.

Media quality audit: homepage video and skin-care video are native portrait 4K (2160 × 3840). The LED-care photo now uses a 3071 × 4096 export from the larger original; its original aspect ratio is retained. Body video is restored to native 1080 × 1920. Waitlist video is already at its original 720 × 1280. Smaller original photos retain their source resolution; they have not been artificially enlarged. Gold-dress portrait already uses its full 3213 × 5712 original. Video previews now use full-resolution frames where upgraded sources are available.

Submission diagnostic: on 2026-12-15, the live page and script returned HTTP 200, while FormSubmit GET and native POST tests returned HTTP 403 with a Cloudflare security challenge. Browser reproduction and the user’s exact error are still needed. The form now supplies an explicit canonical _url and _next and includes a contact fallback; these settings cannot resolve an upstream security block. Standard POST and CAPTCHA remain enabled to preserve automatic guide emails.
