# botanbeauty

A responsive redesign of theglow.me with English and Thai content, locally hosted original photography, Home, About and Waitlist pages.

Run locally with Python 3:

```sh
python3 -m http.server 3000
```

Open http://localhost:3000. No build or package installation is needed.

The waitlist sends five visitor fields (first name, email, service interest, preferred language, and optional referrer) through EmailJS using the connected Gmail service. The owner notification goes to botanglow.skin@gmail.com using template_djl7emw. The welcome email uses template_l6vfdd2 and includes both PDF links in the form’s selected language. Website display language does not control the guide language. Service and public key are configured in app.js; no private key belongs in the site.

Both templates are sent explicitly by the website. Leave the templates’ Auto-Reply/Linked Template settings empty to prevent duplicate emails. The success dialog appears only after both requests are accepted. If the owner notification succeeds but the welcome email fails, the entered values remain and retrying unchanged details resends only the welcome email. A provider acceptance response does not verify inbox delivery. The form uses a honeypot; configure the EmailJS domain allowlist for https://theglow.me (and https://www.theglow.me if used). Do not enable a CAPTCHA requirement in the dashboard without adding the matching widget and token to the website.

Run the site over HTTP/HTTPS. Publish app.js and all assets/guides PDFs together. Verify both templates and both languages in EmailJS Email History and actual inboxes before declaring delivery verified. See https://www.emailjs.com/docs/rest-api/send/.

Existing first-200-member benefits are retained from the source website.

The original live Squarespace website has not been changed. Publish these files with any static web host when ready. Google Fonts supplies Montserrat and Noto Sans Thai, with system fallbacks.

The homepage slideshow includes two photos (5 seconds each) and a silent 9-second MP4 trimmed from IMG_0967.MOV. Export verified at approximately 9 seconds with zero audio tracks. Video plays inline, resets on entry, and pauses in background tabs.

Homepage video upgraded to original portrait 4K (2160 × 3840), using botan-care-video-4k.mp4. Export retains the silent nine-second clip.

Pending owner information: add the LINE profile link to all footers; this link has not been supplied yet.

The automatic confirmation includes a public PDF download link chosen by the form’s preferredLanguage field: Thai → assets/guides/skin-secrets-th.pdf, English → assets/guides/skin-secrets-en.pdf. Publish both PDFs with app.js before testing delivery. These are download links, not email attachments.

English signups receive both the English skin guide and Botan Training Guide (assets/guides/botan-training-en.pdf) in the same automatic email. Thai signups receive both the Thai skin guide and Thai Botan Training Guide (assets/guides/botan-training-th.pdf) in the same automatic email.

Media quality audit: homepage video and skin-care video are native portrait 4K (2160 × 3840). The LED-care photo now uses a 3071 × 4096 export from the larger original; its original aspect ratio is retained. Body video is restored to native 1080 × 1920. Waitlist video is already at its original 720 × 1280. Smaller original photos retain their source resolution; they have not been artificially enlarged. Gold-dress portrait already uses its full 3213 × 5712 original. Video previews now use full-resolution frames where upgraded sources are available.

EmailJS is the only email integration used by the website.

Customer welcome template content must now be `<div style="white-space: pre-line; font-family: Arial, sans-serif; line-height: 1.7;">{{welcome_message}}</div>`. The welcome_message parameter contains the full email including both guide links and signature, so remove the separate URL paragraphs and signature from the EmailJS customer template to avoid duplication. Owner notification template is unchanged.
