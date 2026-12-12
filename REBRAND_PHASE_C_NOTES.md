# Portfolio CJVFX — Phase A prep notes (do not deploy this file)

Copy of `portfolio_updated/` rebranded ziijhayvfx → ceejvfx / CJVFX.
Prepared only — nothing deployed.

## Done
- App names: CJ Hub, Hatch by CJVFX, Pack by CJVFX, Dupe by CJVFX, Wake by CJVFX (short Hatch/Pack/Dupe/Wake in running copy) (K-Task ZJ, Gx Galaxy unchanged) in index.html + script.js (cards, modal data, aria labels, copy).
- All GitHub links → github.com/ceejvfx; per-app repo links in the modal (Source on GitHub) → github.com/ceejvfx/cjhub|wake|dupe|hatch|pack (ktaskzj/gxgalaxy unchanged); downloads → ceejvfx/ceejvfx-apps releases; Person schema sameAs → https://github.com/ceejvfx (LinkedIn/Facebook unchanged).
- Icon files renamed: apps/cjhub.png, hatch.png, pack.png, dupe.png, wake.png (refs updated).
- Banners regenerated 1280×640 for the five CJVFX apps (apps/hub|hatch|pack|dupe|wake-banner.png): dark violet→blue gradient, stars, C2 mini, app icon, CJVFX wordmark, tagline, blue underline. Hub banner normalized from 1720×880 to 1280×640 like the others. ktask/gx banners kept as-is.
- Zero "ziijhay" strings left in html/js/css/json/xml/txt (verified by grep).

## Versions currently shown (current live, placeholder-free)
CJ Hub v0.11 · Wake v0.8 · Dupe v0.9 · Hatch v0.5 · Pack v0.5 · K-Task ZJ v0.6 · Gx Galaxy v0.12.
Download URLs use those tags: hub-v0.11, wake-v0.8, dupe-v0.9, hatch-v0.5, pack-v0.5, ktaskzj-v0.6, gxgalaxy-v0.12.

## Needs Phase A version numbers (update together when final)
When the rebrand builds land, bump in BOTH index.html (card `.app-ver` + download href) and script.js (`ver:` + `dl:`) for each app that gets a new build — expected at minimum the five CJVFX apps (CJ Hub, Wake/Dupe/Hatch/Pack by CJVFX), plus K-Task/Gx only if they also get builds. Also update: profile README featured list, storefront README, catalogue.json.

## Assumptions to confirm in Phase C
- APK filenames renamed: CJHub.apk, Wake.apk, Dupe.apk, Hatch.apk, Pack.apk (KTaskZJ.apk, GxGalaxy.apk unchanged). If release assets keep old filenames, fix hrefs.
- Release tag shapes unchanged (hub-vX, wake-vX, dupe-vX, hatch-vX, pack-vX, ktaskzj-vX, gxgalaxy-vX).
- Gx ad video URL updated to ceejvfx/ceejvfx-apps gxgalaxy-v0.12/GxGalaxy_Ad.mp4.
- In-app screenshots (apps/shots/*, *-screen.png) and ad videos (apps/ads/*.mp4) still show old ZiiJHay names/branding inside the images/video — recapture/re-render after Phase A builds if Carl wants them clean.
- Resume PDF (resume/carljustinedagohoy_cv.pdf) untouched — check it for old GitHub username/app names before deploying.
- Netlify URL / sitemap / og tags unchanged (portfolio-cjd.netlify.app).

## Workstream C update (Dec 11, mini mascot + K-Task rename)
- K-Task ZJ → K-Task by CJVFX in index.html + script.js (card, aria, modal name/about; short "K-Task" in running copy). Icon apps/ktask.png (old ktaskzj-icon.png removed), shots renamed apps/shots/ktask-{1,2,3}.png, video filename kept apps/ads/ktask-ad.mp4.
- All 7 portfolio banners regenerated 1280×640, consistent dark violet/blue family style, C2 MINI mascot prominent right (source ~/workspace/app_ads/ceejvfx/assets/img/mini.png), new mini icons top-left where available. Gx/K-Task old purple icon-tile banners replaced.
- New icons swapped in from ~/workspace/your_files/ceejvfx_icons/ (1024→512): cjhub/hatch/pack/ktask/dupe. Wake (192px placeholder only) and Gx (192px) had no new 1024 icon at build time — old portfolio icons kept.
- Social previews (11, 1280×640, mini prominent): ~/workspace/your_files/github_social_previews_ceejvfx_mini/ incl. ktask.png (header github.com/ceejvfx/ktask).
- Storefront ceejvfx/ceejvfx-apps: README K-Task by CJVFX + images/ktask.png icon; banners refreshed in images/ (hatch/pack/ktask/gx/dupe/wake). Commits: banners dc1acd1..b9b59d4, icon 36048af, README 3166e20.
- PENDING INTEGRATION: (1) download/repo URLs still ktaskzj-v0.7/KTaskZJ.apk + github.com/ceejvfx/ktaskzj in portfolio + storefront (repo list link too) — update when repo/tag/APK rename + new version confirmed; version chips currently Hub v0.12 Hatch v0.6 Pack v0.6 K-Task v0.7 Gx v0.13 Dupe v0.10 Wake v0.9. (2) Wake/Gx new icons if generated later (+ banner top-left icon). (3) Screenshots/ad videos still show old in-app branding/names inside media. (4) Netlify deploy + Pages push NOT done (parent). (5) Social previews need manual upload per repo (GitHub Settings) — files ready.
