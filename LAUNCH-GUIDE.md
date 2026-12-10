# Launch guide and improvement plan

## 1. Before you go live (15 minutes)
1. Replace `YOUR-EMAIL@mibekpandey.com.np` in `contact.html` with a real inbox you check.
2. Confirm HTTPS works on both domains (GitHub repo > Settings > Pages > Enforce HTTPS).
3. Add a free **Cloudflare Web Analytics** token to `site-config.js` (see the file for where to find it).
4. Run `node check.js`, or look for a green tick in the GitHub Actions tab. It must say PASSED.
5. Open both sites on a phone and click through the menu, a lesson or tool, and the footer links.

## 2. Getting approved for Google AdSense
- There is no official minimum traffic, but approval depends on **original, useful content**. In practice, aim for 20 or more substantial pages (400+ words each, with examples) on the learn site before applying. Tool pages need the explanatory text they already have plus your own additions.
- Keep the About, Contact, Privacy and Terms pages (already included). Make sure Contact has a working email.
- Apply at adsense.google.com, add the site, paste the code Google gives you into the marked spot in `index.html` (and in `build.js` for the learn site's lesson pages), then run the build.
- Never click your own ads or ask others to, and do not place ads next to buttons, switches or tool controls (accidental clicks break policy).
- Visitors in the EEA, UK and Switzerland need a Google-certified consent message. In AdSense, open Privacy & messaging and publish the consent message.
- After approval, replace the placeholder in `ads.txt` with the line from your AdSense account.
- Expect a wait of days to a few weeks. If rejected, read the reason (usually low-value content or site not ready), improve the pages and reapply.

## 3. Growing the sites
1. Publish steadily: one or two lessons a week using write.html. Add Nepali versions, which few competitors have.
2. Give every lesson a worked example, a diagram or a practice question. Pages with real teaching value earn more over time.
3. Link lessons to tools and tools to lessons. End each lesson with "next lesson" and "try it" links.
4. Add both sites to Google Search Console (verify with a DNS TXT record in Cloudflare) and submit `sitemap.xml`. Do the same in Bing Webmaster Tools.
5. Share lessons in student groups, college communities and forums. Real links from schools and communities help most.
6. Watch which pages get impressions and clicks in Search Console, and improve those first.

## 4. Placing ads sensibly
Start with Auto ads, then add manual units: one below the first section of a lesson and one at the end. Keep the top of the page and the tool area clean. Too many ads lower both reader trust and earnings.

## 5. Monthly routine
- Run the checks and read the Actions log.
- Review analytics, Search Console and AdSense reports.
- Keep two-factor login on GitHub and Cloudflare. The sites have no passwords or databases to protect.
- Update the Privacy page whenever you add a new service such as another analytics tool.
- Back up the repositories (download the zip from GitHub once a month).

## 6. Next features worth building
A quiz bank per course with scores, printable cheat sheets, a glossary page, more Nepali lessons, a newsletter sign-up, and short video explanations from your own channel.
