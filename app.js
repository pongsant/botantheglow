const T=(en,th,tag='span',cls='')=>`<${tag} ${cls?`class="${cls}"`:''} data-en="${en.replaceAll('"','&quot;')}" data-th="${th.replaceAll('"','&quot;')}">${en}</${tag}>`;
const eyebrow=(en,th)=>T(en,th,'div','eyebrow');
const button=(en='Join the waitlist',th='ลงชื่อรอ')=>`<a class="button" href="join-wait-list.html#waitlist-form">${T(en,th)}</a>`;
const image=(i,alt,cls='')=>`<img src="assets/${typeof i==='number'?`photo-${i}`:i}.jpg" alt="${alt}" class="${cls}" ${i===0?'fetchpriority="high"':'loading="lazy"'}>`;
const storyText=()=>`${T("I grew up in my mother's spa in Bangkok, watching women walk in stressed and leave glowing. Beauty was never just about products there. It was about care, simple habits and knowing what your skin really needs.",'โบตั๋นเติบโตมากับสปาของคุณแม่ที่กรุงเทพฯ ได้เห็นลูกค้าที่เข้ามาด้วยความเหนื่อยล้ากลับออกไปอย่างสดใส ประสบการณ์เหล่านี้ทำให้โบตั๋นเข้าใจว่า ความงามไม่ได้ขึ้นอยู่กับผลิตภัณฑ์เพียงอย่างเดียว แต่เริ่มจากความใส่ใจ การดูแลตัวเองอย่างสม่ำเสมอ และการรู้ว่าผิวของเราต้องการอะไร','p')}${T("I spent five years as a flight attendant, taking care of people and keeping my own skin healthy through long flights, dry air and changing time zones. Today I'm a licensed esthetician in California and a certified fitness trainer.",'ตลอดห้าปีที่เป็นพนักงานต้อนรับบนเครื่องบิน โบตั๋นได้ดูแลผู้คน พร้อมกับเรียนรู้วิธีดูแลผิวของตัวเองเมื่อต้องบินไกล เจออากาศแห้ง และปรับตัวกับเขตเวลาที่ต่างกัน ปัจจุบันโบตั๋นเป็นผู้เชี่ยวชาญด้านการดูแลผิวที่มีใบอนุญาตประกอบวิชาชีพในรัฐแคลิฟอร์เนีย และเป็นเทรนเนอร์ฟิตเนสที่ผ่านการรับรอง','p')}${T('I started botanbeauty to give you what I wish everyone had: honest, personal advice from someone who looks at the whole you, not just one product.','โบตั๋นจึงเริ่ม botanbeauty เพื่อให้คุณมีคนช่วยแนะนำอย่างตรงไปตรงมา โดยมองทั้งสภาพผิว การใช้ชีวิต และเป้าหมายของคุณ แล้วหาวิธีดูแลที่เหมาะกับคุณจริง ๆ','p')}`;
const cta=()=>`<section class="cta">${eyebrow('Your next chapter','เริ่มต้นดูแลตัวเองอีกครั้ง')}${T('A little more you.<br><em>A little more glow.</em>','ดูแลตัวเองให้ดีขึ้น<br><em>มั่นใจในแบบของคุณ</em>','h2')}${T('Your beauty journey starts with a conversation. Let’s find what feels right for you.','เริ่มจากการพูดคุยกับโบตั๋น แล้วค่อย ๆ หาวิธีดูแลตัวเองที่เหมาะกับคุณไปด้วยกัน','p')}${button()}</section>`;
const home=()=>`<section class="editorial-hero" aria-label="Welcome to botanbeauty"><div class="editorial-photo"><img id="feature-photo" class="hero-media-layer" src="assets/photo-led-care-4k.jpg" alt="A quiet self-care moment with an LED face mask and a book" aria-hidden="true"><img id="feature-photo-second" class="hero-media-layer is-active" src="assets/photo-pilates.jpg" alt="A wellness moment in a Pilates studio" fetchpriority="high"><video id="feature-video" class="feature-video hero-media-layer" muted loop playsinline preload="metadata" poster="assets/botan-care-video-4k-poster.jpg" aria-label="A silent seaside wellness moment" aria-hidden="true"><source src="assets/botan-care-video-4k.mp4" type="video/mp4"></video><div class="photo-index"><span>01 / 03</span>${T('THE ART OF PERSONAL CARE','ใส่ใจการดูแล ในแบบที่เป็นคุณ')}</div><div class="photo-select" role="group" aria-label="Choose a photograph">${[['pilates','A wellness moment in a Pilates studio'],['video','A silent seaside wellness moment'],['led-care','A quiet self-care moment with an LED face mask and a book']].map(([i,alt],n)=>`<button type="button" data-photo="${i}" data-alt="${alt}" data-number="0${n+1}" aria-label="${alt}" aria-pressed="${n===0}"></button>`).join('')}</div></div><div class="editorial-panel">${eyebrow('Skin. Body. A little soul.','ผิว รูปร่าง และจิตใจ')}${T('Beauty, on<br><em>your terms.</em>','ความงาม<br><em>ในแบบของคุณ</em>','h1')}<div class="editorial-description">${T('You don’t need every beauty treatment.<br>Just the right ones for you.','คุณไม่จำเป็นต้องทำทุกทรีตเมนต์<br>แค่เลือกสิ่งที่ใช่สำหรับคุณ','p')}${button()}<a class="explore-link" href="#discover">${T('Discover botanbeauty','รู้จัก botanbeauty')}</a></div></div></section><section id="discover" class="editorial-intro">${eyebrow('A more personal kind of beauty','การดูแลที่เข้าใจคุณ')}${T('Less noise.<br>More <em>you.</em>','ดูแลให้น้อยลง แต่ตรงจุด<br><em>มั่นใจในแบบของคุณ</em>','h2')}${T("Personalized beauty guidance for your skin, body and confidence, from a licensed esthetician raised in her mother's spa in Bangkok.",'ให้โบตั๋นช่วยวางแผนดูแลผิวและรูปร่างให้เหมาะกับคุณ ด้วยประสบการณ์จากสปาของคุณแม่ที่กรุงเทพฯ และความรู้ในฐานะผู้เชี่ยวชาญด้านการดูแลผิวที่มีใบอนุญาต','p')}<a class="text-link" href="about.html">${T('Our story','เรื่องราวของเรา')}</a></section><div class="ribbon">${T('Thai-inspired care','การดูแลที่ได้แรงบันดาลใจจากความเป็นไทย')}<i>✧</i>${T('Licensed esthetician','ผู้เชี่ยวชาญด้านการดูแลผิวที่มีใบอนุญาต')}<i>✧</i>${T('Skin, body & balance','ผิว รูปร่าง และความสมดุล')}<i>✧</i>${T('Made for you','เหมาะกับคุณโดยเฉพาะ')}</div><section class="section rituals-section"><div class="section-heading"><div>${eyebrow('The art of caring for yourself','ใส่ใจตัวเองในทุกวัน')}${T('Glow from <em>within.</em>','เปล่งประกายจาก<em>ภายใน</em>','h2')}</div>${T('Feel more like yourself with simple, thoughtful everyday care.','ค่อย ๆ ดูแลตัวเองทีละนิด ด้วยวิธีง่าย ๆ ที่ทำได้จริงในทุกวัน','p')}</div><div class="rituals">${[['skin-ritual','01 · SKIN','01 · ผิว','Care for your skin','ดูแลผิวให้สุขภาพดี','Understand your skin. Build a routine that feels right for you.','เข้าใจผิวของตัวเอง แล้วเลือกวิธีดูแลที่เหมาะกับคุณ'],['body-ritual','02 · BODY','02 · รูปร่าง','Care for your body','การดูแลรูปร่าง','Thoughtful guidance for your body, your goals and your confidence.','วางแผนดูแลรูปร่างให้เหมาะกับเป้าหมายและไลฟ์สไตล์ เพื่อให้คุณมั่นใจขึ้น'],['nourish-your-soul','03 · SOUL','03 · จิตใจ','Nourish your soul','เติมพลังให้จิตใจ','Slow down. Reconnect. Find balance for your mind, body and soul.','พักจากความวุ่นวาย แล้วกลับมาเติมพลังให้ร่างกายและจิตใจ']].map(([i,a,b,c,d,e,f])=>`<article><div class="ritual-image">${i==='skin-ritual'?'<video class="ritual-video" autoplay muted loop playsinline preload="metadata" poster="assets/skin-ritual-upgraded-poster.jpg" aria-label="Healthy skin ritual"><source src="assets/skin-ritual-upgraded.mp4" type="video/mp4"></video>':i==='body-ritual'?'<video class="ritual-video" autoplay muted loop playsinline preload="metadata" poster="assets/body-ritual-upgraded-poster.jpg" aria-label="Body wellness ritual"><source src="assets/body-ritual-upgraded.mp4" type="video/mp4"></video>':image(i,c)}${T(a,b)}</div>${T(c,d,'h3')}${T(e,f,'p')}</article>`).join('')}</div></section>${cta()}<section class="section story home-founder">${image('botan-portrait','Botan, founder of botanbeauty','story-photo botan-portrait')}<div>${eyebrow('The heart behind botanbeauty','เบื้องหลัง botanbeauty')}${T('A personal touch.<br><em>A lifetime of care.</em>','ดูแลด้วยความเข้าใจ<br><em>ใส่ใจจากประสบการณ์</em>','h2')}${T("Hi, I’m Botan. I grew up in my mother's spa in Bangkok, where I learned that beauty begins with care, simple habits and understanding yourself.",'สวัสดีค่ะ โบตั๋นเติบโตมากับสปาของคุณแม่ที่กรุงเทพฯ จึงได้เรียนรู้ตั้งแต่เด็กว่า การดูแลตัวเองเริ่มจากความใส่ใจ สิ่งเล็ก ๆ ที่ทำเป็นประจำ และความเข้าใจในตัวเอง','p')}${T('Today, I bring that same care to personalized beauty guidance for your skin, body and confidence.','วันนี้โบตั๋นอยากส่งต่อความใส่ใจนั้น ด้วยคำแนะนำเรื่องผิวและรูปร่างที่เหมาะกับคุณ เพื่อให้คุณดูแลตัวเองได้อย่างมั่นใจ','p')}<div class="signature">Botan</div><a class="text-link" href="about.html">${T('A little more about me','อ่านเรื่องราวของโบตั๋น')}</a></div></section>`;
const about=()=>`<section class="page-hero"><img class="page-hero-media" src="botanphoto/ourstoryimg.PNG" alt="Botan practicing yoga overlooking the New York City skyline" fetchpriority="high"><div class="page-hero-content">${eyebrow('Who we are','เกี่ยวกับเรา')}${T('Calm your soul.<br><em>Elevate your glow.</em>','พักใจให้สบาย<br><em>ดูแลตัวเองให้สดใส</em>','h1')}${T('At botanbeauty, wellness is more than appearance. True beauty begins with balance, confidence and the way you care for yourself from within.','สำหรับโบตั๋น การดูแลตัวเองไม่ได้มีแค่เรื่องรูปลักษณ์ แต่รวมถึงความสมดุล ความมั่นใจ และความรู้สึกดี ๆ ที่มีต่อตัวเองด้วย','p')}<a class="button" href="#meet-botan">${T("Meet Botan","รู้จักโบตั๋น")}</a></div></section><section class="section story founder-hero" id="meet-botan"><div>${eyebrow('Our story','เรื่องราวของเรา')}${T('Hi, I’m <em>Botan.</em>','สวัสดีค่ะ<br><em>โบตั๋นค่ะ</em>','h2')}${storyText()}<div class="signature">Botan</div></div><img src="botanphoto/593DB426-408C-4D45-BBFA-ACEAF9976383.JPG" alt="Botan in a gold dress beside a decorated Christmas tree" class="story-photo botan-portrait" loading="lazy"></section><section class="section story philosophy-spread">${image(3,'The story behind botanbeauty','story-photo')}<div class="prose">${eyebrow('Our philosophy','แนวคิดของเรา')}${T('Quiet luxury.<br><em>Everyday glow.</em>','เรียบง่าย แต่ใส่ใจ<br><em>ดูแลให้สดใสในทุกวัน</em>','h2')}${T('botanbeauty is a welcoming space for personal guidance on skin, body and everyday self-care. In private online consultations, we look at your current routine, lifestyle and goals together, then find practical ways to care for yourself that fit your life.','โบตั๋นอยากให้ botanbeauty เป็นพื้นที่ที่คุณพูดคุยเรื่องผิว รูปร่าง และการดูแลตัวเองได้อย่างสบายใจ ผ่านการปรึกษาออนไลน์แบบส่วนตัว โบตั๋นจะชวนคุณดูวิธีดูแลตัวเองที่ทำอยู่ ไลฟ์สไตล์ และเป้าหมายของคุณ เพื่อวางแผนที่เหมาะกับชีวิตจริงและทำต่อได้ในระยะยาว','p')}${T('Our approach is simple: slow down, reconnect with yourself, and create routines that make you feel good both inside and out.','แนวทางของโบตั๋นเรียบง่ายค่ะ ให้เวลากับตัวเองมากขึ้น ค่อย ๆ หาวิธีดูแลที่เหมาะกับคุณ แล้วทำให้เป็นส่วนหนึ่งของทุกวัน เพื่อให้รู้สึกดีทั้งกายและใจ','p')}</div></section>${cta()}`;
const waitlist=()=>`<section class="page-hero"><video class="page-hero-media" autoplay muted loop playsinline preload="metadata" poster="assets/waitlist-hero-poster.jpg" aria-hidden="true"><source src="assets/waitlist-hero.mp4" type="video/mp4"></video><div class="page-hero-content">${eyebrow('Your journey starts here','เริ่มดูแลตัวเองไปด้วยกัน')}${T('Less guesswork.<br><em>More you.</em>','ไม่ต้องลองผิดลองถูก<br><em>เริ่มดูแลให้ตรงกับคุณ</em>','h1')}${T('You don’t need more products. You need a plan made for you. Join the waitlist for personalized beauty guidance with Botan.','บางครั้งคุณอาจไม่ได้ต้องการผลิตภัณฑ์เพิ่ม แค่ต้องการรู้ว่าอะไรเหมาะกับตัวเอง ลงชื่อรอเพื่อรับข่าวการเปิดให้บริการปรึกษาเรื่องผิวและรูปร่างกับโบตั๋น','p')}<a class="button" href="#waitlist-form">${T("Join the waitlist","ลงชื่อรอ")}</a></div></section><section class="section" style="padding-top:15px"><div class="section-heading"><div>${eyebrow('Sound familiar?','เคยรู้สึกแบบนี้ไหม?')}${T('A shelf full of products.<br><em>Still searching for answers.</em>','สกินแคร์เต็มชั้น<br><em>แต่ยังไม่รู้ว่าอะไรเหมาะกับเรา</em>','h2')}</div></div><div class="steps">${[['Your bathroom shelf is full of products, and you’re not sure any of them are working.','มีสกินแคร์เต็มชั้น แต่ยังไม่แน่ใจว่าตัวไหนเหมาะกับผิวหรือใช้แล้วได้ผล'],['You’ve tried every trend, but your skin still isn’t where you want it to be. You get advice from everyone, and it all says something different.','ลองมาหลายเทรนด์ แต่ผิวยังไม่เป็นอย่างที่หวัง คำแนะนำจากแต่ละคนก็แตกต่างกัน'],['You want a routine that fits your real life, not a 12-step routine you’ll never follow.','อยากดูแลตัวเองแบบที่ทำได้จริง ไม่ต้องมีสกินแคร์ถึง 12 ขั้นตอนจนทำตามไม่ไหว']].map(([a,b])=>T(a,b,'p')).join('')}</div></section><section class="section plans"><div class="section-heading"><div>${eyebrow('Simple, personal, made for you','เข้าใจง่าย ดูแลเป็นส่วนตัว เหมาะกับคุณ')}${T('Your path to <em>feeling good.</em>','เริ่มต้นดูแลตัวเอง<br><em>ให้รู้สึกดีขึ้นทุกวัน</em>','h2')}</div></div><div class="steps">${[['Tell me about yourself','เล่าให้โบตั๋นฟัง','A short questionnaire about your skin, your routine, your lifestyle and your goals.','ตอบแบบสอบถามสั้น ๆ เกี่ยวกับผิว วิธีดูแลตัวเอง ไลฟ์สไตล์ และเป้าหมายของคุณ'],['We meet online','พบกันออนไลน์','We talk about your current routine, your goals and what you need help with.','พูดคุยกับโบตั๋นเรื่องผลิตภัณฑ์ที่ใช้อยู่ สิ่งที่อยากปรับ และเรื่องที่ยังไม่แน่ใจ'],['Get your Beauty Blueprint','รับแผนความงามเฉพาะคุณ','Your personal plan: what to keep, what to change, and what to skip.','รับแผนดูแลตัวเองที่บอกชัดว่าอะไรควรทำต่อ อะไรควรปรับ และอะไรที่ยังไม่จำเป็น']].map(([a,b,c,d],i)=>`<article><div class="step-number">0${i+1}</div>${T(a,b,'h3')}${T(c,d,'p')}</article>`).join('')}</div></section><section class="section"><div class="section-heading">${T('Ways to work <em>with me.</em>','เลือกการดูแล<em>ที่เหมาะกับคุณ</em>','h2')}</div><div class="steps">${[['Online Beauty Consultation','ปรึกษาความงามออนไลน์','30 MINUTES · ONLINE','30 นาที · ออนไลน์','Quick, expert answers to your top beauty questions, and clear next steps.','พูดคุยเรื่องที่คุณอยากรู้เกี่ยวกับการดูแลตัวเอง พร้อมคำแนะนำที่นำไปใช้ต่อได้'],['The Complete Beauty Blueprint','แผนความงามฉบับสมบูรณ์','PERSONALIZED GUIDANCE','คำแนะนำเฉพาะบุคคล','A questionnaire, a full online consultation and a written plan for your skin, body and daily routine.','เริ่มจากแบบสอบถาม ตามด้วยการปรึกษาออนไลน์แบบเต็มรูปแบบ พร้อมแผนดูแลผิว รูปร่าง และการดูแลตัวเองในแต่ละวันที่จัดทำให้คุณโดยเฉพาะ'],['3-Month Personalized Beauty Program','โปรแกรมความงามเฉพาะคุณ 3 เดือน','3 MONTHS · ONE-ON-ONE','3 เดือน · ดูแลแบบส่วนตัว','Three months of personal guidance, regular check-ins and adjustments to help you work toward your goals.','โบตั๋นจะให้คำแนะนำ ติดตามความคืบหน้า และช่วยปรับแผนตลอด 3 เดือน เพื่อให้คุณค่อย ๆ ไปถึงเป้าหมาย']].map(([a,b,c,d,e,f],i)=>`<article class="plan">${i===1?T('MOST POPULAR','ยอดนิยม','span','popular'):''}${T(c,d,'small')}${T(a,b,'h3')}${T(e,f,'p')}<a class="text-link" href="#waitlist-form">${T('Join the waitlist','ลงชื่อรอ')}</a></article>`).join('')}</div></section><section class="section wait-section" id="join"><div>${eyebrow('A beautiful beginning','จุดเริ่มต้นที่สวยงาม')}${T('Become a<br><em>Founding Member.</em>','ร่วมเป็น<br><em>สมาชิกกลุ่มแรก</em>','h2')}${T('The first 200 people on the waitlist become Founding Members.','200 คนแรกที่ลงชื่อรอจะได้รับสิทธิ์สมาชิกกลุ่มแรก','p')}<figure class="member-image"><img src="botanphoto/IMG_0790.jpg" alt="Botan giving a client a facial treatment" loading="lazy"><figcaption>${T('A simpler routine. A more confident you.','ดูแลง่ายขึ้น มั่นใจมากขึ้น')}</figcaption></figure><ul class="benefits">${[['Right away','รับทันที','Both free guides: 5 Thai Skin Secrets for Glowing Skin and the Botan Training Guide','คู่มือฟรีทั้ง 2 เล่ม: 5 เคล็ดลับผิวสวยแบบไทย และคู่มือออกกำลังกายกับโบตั๋น'],['At launch','เมื่อเปิดตัว','A free 30-minute follow-up session with your Complete Beauty Blueprint','รับนัดติดตามผลฟรี 30 นาที เมื่อเลือกแพ็กเกจ The Complete Beauty Blueprint'],['First to know','รู้ก่อนใคร','Hear about the launch and prices before anyone else.','รับข่าวเปิดให้บริการและรายละเอียดราคาก่อนใคร']].map(([a,b,c,d])=>`<li>${T(a,b,'strong')}${T(c,d)}</li>`).join('')}</ul>${T('Founding Member offer is for the first 200 people who join the waitlist. Use it within 60 days after launch. One per person. Joining is free, and no payment is needed now.','สิทธิพิเศษสำหรับ 200 คนแรกที่ลงชื่อรอ ใช้สิทธิ์ได้ภายใน 60 วันหลังเปิดให้บริการ จำกัดคนละ 1 สิทธิ์ ลงชื่อได้ฟรี ยังไม่ต้องชำระเงิน','p','fine')}</div><form id="waitlist-form" class="wait-form" action="https://theglow.me/join-wait-list.html" method="POST"><input type="text" name="website" class="form-honeypot" tabindex="-1" autocomplete="off" aria-hidden="true">${T('Let’s get to know you.','มารู้จักกันนะคะ','h3')}${T('Leave your details to join the waitlist and receive your free guides by email.','ลงชื่อรอรับข่าวจากโบตั๋น พร้อมรับคู่มือฟรีทั้ง 2 เล่มทางอีเมล','p','fine')}<fieldset class="form-name"><legend>${T('Name','ชื่อ')}</legend><div class="name-fields"><div><label for="first-name">${T('First name (required)','ชื่อ (จำเป็น)')}</label><input id="first-name" name="firstName" autocomplete="given-name" required maxlength="100"></div></div></fieldset><label for="email">${T('Email (required)','อีเมล (จำเป็น)')}</label><input id="email" name="email" type="email" autocomplete="email" required maxlength="254"><label for="interest">${T('Which service interests you most? (required)','คุณสนใจบริการใดมากที่สุด? (จำเป็น)')}</label><select id="interest" name="interest" required><option value="" disabled selected data-en="Please select" data-th="กรุณาเลือก"></option><option value="Online Beauty Consultation" data-en="Online Beauty Consultation" data-th="ปรึกษาความงามออนไลน์"></option><option value="The Complete Beauty Blueprint" data-en="The Complete Beauty Blueprint" data-th="แผนความงามฉบับสมบูรณ์"></option><option value="3-Month Personalized Beauty Program" data-en="3-Month Personalized Beauty Program" data-th="โปรแกรมความงามเฉพาะคุณ 3 เดือน"></option></select><label for="preferred-language">${T('Preferred language for emails and guides (required)','ภาษาที่ต้องการรับอีเมลและคู่มือ (จำเป็น)')}</label><select id="preferred-language" name="preferredLanguage" required><option value="" disabled selected data-en="Please select" data-th="กรุณาเลือก"></option><option value="English" data-en="English" data-th="อังกฤษ"></option><option value="Thai" data-en="Thai" data-th="ไทย"></option></select><label for="referral">${T('Who referred you? (optional)','ใครแนะนำให้รู้จักโบตั๋น? (ไม่จำเป็น)')}</label><input id="referral" name="referredBy" type="text" maxlength="200"><button class="button" type="submit">${T('Join the waitlist','ลงชื่อรอ')}</button>${T('Your details will be sent to Botan through EmailJS so you can receive your guides and updates about the launch.','ข้อมูลของคุณจะถูกส่งถึงโบตั๋นผ่าน EmailJS เพื่อส่งคู่มือและแจ้งข่าวการเปิดให้บริการทางอีเมล','p','fine')}<p id="form-status" role="status" class="fine"></p><p class="fine">${T('Having trouble signing up?','หากลงชื่อไม่สำเร็จ')} <a class="text-link" href="mailto:botanglow.skin@gmail.com">${T('Email Botan','อีเมลหาโบตั๋น')}</a></p></form></section>`;
const path=location.pathname;const page=/about(?:\.html)?\/?$/.test(path)?'about':/join-wait-list(?:\.html)?\/?$/.test(path)?'waitlist':'home';
document.body.dataset.page=page;
document.getElementById('main').innerHTML=({home,about,waitlist})[page]();
document.querySelector(`[data-page="${page}"]`).setAttribute('aria-current','page');
document.getElementById('year').textContent=new Date().getFullYear();
let lang='en';try{lang=localStorage.getItem('glow-language')||'en'}catch{}if(/\/thai\/?$/.test(path))lang='th';
function setLanguage(value){lang=value==='th'?'th':'en';document.documentElement.lang=lang;document.querySelectorAll('[data-en][data-th]').forEach(el=>{el.innerHTML=el.dataset[lang]});document.querySelectorAll('[data-lang]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.lang===lang)));document.title=lang==='th'?'botanbeauty — ความงามในแบบของคุณ':`botanbeauty — ${page==='about'?'Our story':page==='waitlist'?'Join the waitlist':'Beauty, thoughtfully yours.'}`;try{localStorage.setItem('glow-language',lang)}catch{}}
document.querySelectorAll('[data-lang]').forEach(el=>el.addEventListener('click',()=>setLanguage(el.dataset.lang)));setLanguage(lang);

const EMAILJS_CONFIG={serviceId:'service_b23ih18',notificationTemplate:'template_djl7emw',welcomeTemplate:'template_l6vfdd2',publicKey:'EBUCJEVhy6PARq-hm'};
function waitlistEmailParams(values){
 const thai=values.preferredLanguage==='Thai';
 const language=thai?'th':'en';
 return {...values,
  referredBy:values.referredBy||'Not provided',
  welcome_subject:thai?'ขอบคุณที่ลงชื่อรอค่ะ — รับคู่มือฟรีจากโบตั๋น':'You’re on the list! Your free botanbeauty guides are here',
  welcome_message:thai
   ?`ขอบคุณคุณ${values.firstName}ที่ลงชื่อรอกับ botanbeauty ค่ะ! โบตั๋นดีใจที่ได้รู้จักคุณ รับคู่มือดูแลผิวและคู่มือออกกำลังกายฉบับภาษาไทยได้จากลิงก์ด้านล่าง

✨ คู่มือ 5 เคล็ดลับผิวสวยแบบไทย
https://theglow.me/assets/guides/skin-secrets-th.pdf

💪 คู่มือออกกำลังกายกับโบตั๋น
https://theglow.me/assets/guides/botan-training-th.pdf

โบตั๋นจะแจ้งข่าวเมื่อเปิดให้บริการ พร้อมอัปเดตและรายละเอียดการจองทางอีเมล แล้วพบกันเร็ว ๆ นี้นะคะ!

ด้วยความใส่ใจ
โบตั๋น 🤍
botanbeauty`
   :`Welcome to the Botan Beauty family,

I'm so happy you're here. As a little thank-you for joining the waitlist, here are your free English guides: my skin-care secrets and my personal training guide.

✨ Skin Secrets Guide
https://theglow.me/assets/guides/skin-secrets-en.pdf

💪 Botan Training Guide
https://theglow.me/assets/guides/botan-training-en.pdf

You'll be the first to know when we launch. I'll email you with updates and booking details as soon as they're ready.

Can't wait to glow with you!

With love,
Botan 🤍
botanbeauty`,
  skin_guide_url:`https://theglow.me/assets/guides/skin-secrets-${language}.pdf`,
  training_guide_url:`https://theglow.me/assets/guides/botan-training-${language}.pdf`
 };
}
async function sendWaitlistEmail(templateId,params){
 const controller=new AbortController();
 const timeout=setTimeout(()=>controller.abort(),25000);
 try{
  const response=await fetch('https://api.emailjs.com/api/v1.0/email/send',{
   method:'POST',headers:{'Content-Type':'application/json'},signal:controller.signal,
   body:JSON.stringify({service_id:EMAILJS_CONFIG.serviceId,template_id:templateId,user_id:EMAILJS_CONFIG.publicKey,template_params:params})
  });
  if(!response.ok)throw new Error(`Email service returned ${response.status}`);
 }finally{clearTimeout(timeout);}
}
function showWaitlistSuccess(){
 const dialog=document.createElement('dialog');
  dialog.className='submission-dialog';
  dialog.setAttribute('aria-labelledby','submission-title');
  dialog.setAttribute('aria-describedby','submission-description submission-email-tip');
  dialog.innerHTML=`<div class="submission-check" aria-hidden="true"><svg viewBox="0 0 48 48" fill="none"><path d="m13 24 8 8 15-16" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></div>${T('Thank you!','ขอบคุณค่ะ!','h2','submission-title').replace('<h2 ','<h2 id="submission-title" ')}${T('You’re on the botanbeauty waitlist! Check your inbox for your free guides and look out for updates from Botan.','ลงชื่อรอกับ botanbeauty เรียบร้อยแล้วค่ะ แวะเช็กอีเมลเพื่อรับคู่มือฟรี แล้วรอฟังข่าวจากโบตั๋นได้เลยนะคะ','p').replace('<p ','<p id="submission-description" ')}<aside class="submission-email-tip" id="submission-email-tip"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></svg><div>${T('Can’t find your guides?','ยังไม่เจออีเมลคู่มือใช่ไหมคะ?','strong')}${T('Check your Spam or Junk folder. If our email is there, mark it as “Not spam” so future updates are easier to find.','ลองดูในโฟลเดอร์สแปมหรือจดหมายขยะนะคะ หากพบอีเมลจากโบตั๋น ให้กด “ไม่ใช่สแปม” เพื่อให้รับข่าวครั้งต่อไปได้สะดวกขึ้นค่ะ','p')}</div></aside><form method="dialog"><button class="button" autofocus>${T('Done','ปิด')}</button></form>`;
  document.body.appendChild(dialog);
  setLanguage(lang);
  dialog.showModal();
}
const waitlistForm=document.querySelector('.wait-form');
if(waitlistForm){
 let sending=false,notifiedSignature='';
 waitlistForm.addEventListener('submit',async event=>{
  event.preventDefault();
  if(sending||!waitlistForm.reportValidity())return;
  const status=document.getElementById('form-status');
  if(location.protocol==='file:'){
   status.textContent=lang==='th'?'กรุณาเปิด theglow.me เพื่อส่งแบบฟอร์ม หรือติดต่อ botanglow.skin@gmail.com':'Please open theglow.me to submit this form, or email botanglow.skin@gmail.com.';
   return;
  }
  const data=new FormData(waitlistForm);
  if(String(data.get('website')||'').trim())return;
  const values=Object.fromEntries(['firstName','email','interest','preferredLanguage','referredBy'].map(key=>[key,String(data.get(key)||'').trim()]));
  const signature=JSON.stringify(values),params=waitlistEmailParams(values);
  const button=waitlistForm.querySelector('button[type="submit"]');
  sending=true;button.disabled=true;waitlistForm.setAttribute('aria-busy','true');
  status.textContent=lang==='th'?'กำลังส่งข้อมูล กรุณารอสักครู่นะคะ…':'Sending your registration. Please wait…';
  try{
   if(notifiedSignature!==signature){
    await sendWaitlistEmail(EMAILJS_CONFIG.notificationTemplate,params);
    notifiedSignature=signature;
    // EmailJS permits one request per second.
    await new Promise(resolve=>setTimeout(resolve,1100));
   }
   await sendWaitlistEmail(EMAILJS_CONFIG.welcomeTemplate,params);
   status.textContent=lang==='th'?'ลงชื่อเรียบร้อยแล้วค่ะ ส่งอีเมลพร้อมลิงก์คู่มือให้แล้ว อย่าลืมเช็กโฟลเดอร์สแปมด้วยนะคะ':'You’re on the list! Your guide email has been sent. Please check your inbox and Spam folder.';
   waitlistForm.reset();notifiedSignature='';showWaitlistSuccess();
  }catch(error){
   if(notifiedSignature===signature){
    status.textContent=lang==='th'?'โบตั๋นได้รับข้อมูลแล้วค่ะ แต่ยังยืนยันการส่งอีเมลคู่มือไม่ได้ กดลงชื่ออีกครั้งเพื่อลองส่งอีเมลคู่มือใหม่ หรือติดต่อ botanglow.skin@gmail.com':'Your registration was received, but we couldn’t confirm the guide email was sent. Submit again to retry the guide email, or contact botanglow.skin@gmail.com.';
   }else{
    status.textContent=lang==='th'?'ยังยืนยันการลงชื่อไม่ได้ค่ะ ข้อมูลที่กรอกยังอยู่ กรุณาลองอีกครั้ง หรือติดต่อ botanglow.skin@gmail.com':'We couldn’t confirm your registration. Your details are still here. Please try again or email botanglow.skin@gmail.com.';
   }
  }finally{sending=false;button.disabled=false;waitlistForm.removeAttribute('aria-busy');}
 });
}

const photoButtons=Array.from(document.querySelectorAll('[data-photo]'));
if(photoButtons.length){
 const video=document.getElementById('feature-video');
 const layers=[document.getElementById('feature-photo-second'),video,document.getElementById('feature-photo')];
 const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
 let current=0,paused=motion.matches,timer,request=0;
 function playVideo(){video.muted=true;const playback=video.play();if(playback)playback.catch(()=>{});}
 function schedule(){clearTimeout(timer);if(!paused&&!document.hidden)timer=setTimeout(()=>showPhoto((current+1)%layers.length),20000);}
 async function showPhoto(index){
  const version=++request,target=layers[index];clearTimeout(timer);
  if(target===video){
   video.currentTime=0;
   if(!document.hidden)playVideo();
   if(video.readyState<2)await new Promise(resolve=>{
    const done=()=>{clearTimeout(fallback);video.removeEventListener('loadeddata',done);video.removeEventListener('error',done);resolve();};
    const fallback=setTimeout(done,5000);video.addEventListener('loadeddata',done,{once:true});video.addEventListener('error',done,{once:true});
   });
  }else if(target.decode){try{await target.decode();}catch{}}
  if(version!==request)return;
  current=index;
  layers.forEach((layer,i)=>{layer.classList.toggle('is-active',i===index);layer.setAttribute('aria-hidden',String(i!==index));});
  photoButtons.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)));
  document.querySelector('.photo-index>span').textContent=`${photoButtons[index].dataset.number} / ${String(layers.length).padStart(2,'0')}`;
  if(target!==video)setTimeout(()=>{if(layers[current]!==video)video.pause();},motion.matches?0:1500);
  schedule();
 }
 photoButtons.forEach((button,index)=>button.addEventListener('click',()=>showPhoto(index)));
 document.addEventListener('visibilitychange',()=>{if(document.hidden)video.pause();else if(layers[current]===video)playVideo();schedule();});
 motion.addEventListener('change',()=>{paused=motion.matches;if(paused)video.pause();schedule();});
 schedule();
}

// Progressive motion enhancements: content remains visible without browser support.
if(typeof window!=='undefined'&&typeof window.addEventListener==='function'){
 const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
 const header=document.querySelector('header');
 let scrollQueued=false;
 function syncScroll(){
  const top=window.scrollY||0;
  header.classList.toggle('is-scrolled',top>65);
  const distance=document.documentElement.scrollHeight-window.innerHeight;
  header.style.setProperty('--reading-progress',String(distance>0?Math.min(1,Math.max(0,top/distance)):0));
  scrollQueued=false;
 }
 window.addEventListener('scroll',()=>{if(!scrollQueued){scrollQueued=true;window.requestAnimationFrame(syncScroll);}},{passive:true});
 window.addEventListener('resize',syncScroll,{passive:true});syncScroll();
 if(typeof IntersectionObserver!=='undefined'){
  const observer=new IntersectionObserver(entries=>{
   entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('motion-visible');}else{entry.target.classList.remove('motion-visible');}});
  },{threshold:.1,rootMargin:'0px 0px -24px 0px'});
  const targets=document.querySelectorAll('.section, .editorial-intro, .cta, .page-hero-content > *, .editorial-panel > .eyebrow, .editorial-panel > h1, .editorial-description > *, .editorial-intro > *, .section-heading > *, .rituals > article, .story > *, .steps > article, .steps > p, .wait-section > *, .cta > *, .footer-top > *, .footer-bottom');
  targets.forEach((element,index)=>{
   element.classList.add('motion-item');
   if(element.matches('img,figure,.rituals > article'))element.classList.add('motion-media');
   element.style.setProperty('--motion-delay',`${(index%3)*100}ms`);
   if(reducedMotion.matches)element.classList.add('motion-visible');else observer.observe(element);
  });
  reducedMotion.addEventListener('change',()=>{if(reducedMotion.matches){targets.forEach(element=>element.classList.add('motion-visible'));observer.disconnect();}});
 }
}
