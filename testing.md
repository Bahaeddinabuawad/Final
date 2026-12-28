# Testing Report

**Author:** Bahaeddin AbuAwad  
**Project:** Universum International College student portal

## What I tested

I opened each page (`index.html`, `programs.html`, `admissions.html`, `register.html`, and `contact.html`) on GitHub Pages and on my computer. I checked them at phone, tablet, and desktop widths, tried the main controls, and looked through them in Chrome, Edge InPrivate, and a phone browser.

## Results

### Test cases

| # | Test | Input or procedure | Expected result | Result | Fix |
|---:|---|---|---|---|---|
| 1 | Responsive page matrix | Open each of the five pages at 360px, 768px, and 1280px | All pages fit the viewport and remain readable at each width | All 15 page/width combinations displayed correctly | Adjusted the home hero and information cards during development |
| 2 | Phone layouts | Review all five 738 × 1599 phone captures | Text is readable; controls are usable; no horizontal overflow | Text was readable; touch controls, scrolling, and overflow worked | None needed |
| 3 | Page navigation | Follow shared navigation links across all five pages | Each link opens its matching page | All links opened the right pages | None needed |
| 4 | Skip link | Activate “Skip to main content” | Focus and viewport move to the main content | Focus moved to the main content | None needed |
| 5 | Mobile menu | Open and close the menu on a narrow layout | Menu visibility and expanded state update correctly | Menu opened and closed; its state updated | None needed |
| 6 | Escape key | Open the mobile menu, press Escape, and check focus | Menu closes and focus returns to Menu | Menu closed and focus returned to Menu | Updated Escape handling to close the menu and restore focus |
| 7 | Program search | Search for “law” | Only matching programs remain visible | 2 programs shown | None needed |
| 8 | Faculty filter | Select Computer Science | Only Computer Science programs remain visible | 3 programs shown | None needed |
| 9 | Study-level filter | Select Bachelor | Only Bachelor programs remain visible | 6 programs shown | None needed |
| 10 | Combined filters | Select Computer Science and Bachelor | Results match both selected filters | 2 programs shown | None needed |
| 11 | Reset filters | Activate Reset filters after filtering | Search and filters clear and full catalog returns | Filters cleared and full catalog returned | None needed |
| 12 | Admissions FAQs | Open each of the three FAQ controls | Each control reveals its answer | All three answers appeared | None needed |
| 13 | Registration validation | Submit the empty registration form | Required-field and consent errors appear | Required-field and consent errors appeared | Grouped the consent checkbox with its validation message |
| 14 | Registration confirmation | Complete the form with synthetic sample values | Confirmation appears without transmitting or storing details | Confirmation appeared; no details were sent or stored | None needed |
| 15 | Contact empty form | Submit all four contact fields empty locally | Four inline errors appear and focus moves to Name | Four errors appeared; focus moved to Name | None needed |
| 16 | Contact invalid values | Enter an invalid email and a message shorter than 10 characters, then submit | Email and message errors appear and focus moves to Email | Both errors appeared; focus moved to Email | None needed |
| 17 | Contact valid form | Submit synthetic values with a valid email, topic, and message of at least 10 characters | Topic confirmation appears and says information was not saved or transmitted | Topic confirmation appeared and said nothing was saved or sent | None needed |
| 18 | Contact network | Inspect the captured Contact-page Network panel | Page and asset requests succeed; demo form sends no request | All five requests returned 200; the form sent no request | None needed |
| 19 | JavaScript syntax | Run `node --check js/main.js` | Command exits successfully without syntax errors | No syntax errors | None needed |
| 20 | Local markup and styles | Run the local Nu HTML Checker on all five pages and the CSS validator on the shared stylesheet | Both validators report no errors | Both checks exited with code 0 | Corrected invalid nesting in the Admissions markup |
| 21 | Browser checks | Load all five pages in Edge InPrivate; inspect Console and Issues | Pages load without console or Issues-panel problems | Pages loaded; Console and Issues were clear | Added autocomplete settings and rechecked the pages |
| 22 | Lighthouse | Run mobile and desktop audits on the home page | Each run scores 100 in Performance, Accessibility, Best Practices, and SEO | Both runs scored 100 in all four categories | None needed |
| 23 | GitHub Pages availability | Request the published root and the Programs, Admissions, Register, and Contact URLs | All five published page URLs return HTTP 200 | All five URLs returned HTTP 200 on 27 December 2026 | Checked Pages source and successful deployment, then retested all URLs |

I repeated the Contact form checks (15–17) locally on 27 December 2026, using made-up values. Submitting the form only displays a confirmation on the page; it does not send a message.

I also tested Escape by hand. A screenshot can show the menu closed, but it cannot show which key I pressed, so that result comes from my manual check.

### Deployment check

My first check reported HTTP 404 for the home page and Contact page. That result did not tell me whether the pages were missing, so I checked the Pages settings and the latest build and deployment. Pages is set to publish from the root of `main`, and the deployment had succeeded. I tried the home page and all four other URLs again on 27 December 2026; each returned HTTP 200. I could not reproduce the earlier 404, so I have kept the old screenshots separate from this current check.

### README Documentation Review

The README file was reviewed to ensure that the project information is clear, complete, and well-organized. The documentation was updated to provide a clearer explanation of the project, its main features, and the development process.

The Problem and Solution section was improved to describe the 404 error encountered after publishing the website on GitHub Pages, the checks performed to investigate the issue, and the retesting process used to confirm that all five pages loaded correctly.

This review helped ensure that the README accurately reflects the actual project development and testing process.

### Layout and responsive design

I opened all five pages at widths of 360px, 768px, and 1280px. That made 15 page-and-size checks, and each layout displayed correctly. The mobile and desktop screenshots are in `screenshots/`.

I also looked over the five phone screenshots, captured at 738 × 1599. The text was readable, and touch controls, scrolling, and horizontal overflow all looked right on my phone.

### Page features and forms

- Searching for “law” on Programs showed 2 results. The Computer Science filter showed 3, Bachelor showed 6, and using both filters showed 2.
- I opened all three Admissions FAQs and checked that each answer appeared.
- On Registration, I tried an empty form and one filled with sample details. The required-field and consent messages appeared; the screenshot with sample data has personal values covered.
- I tried resetting the filters, using the skip link, moving keyboard focus, and closing the mobile menu with Escape. Each worked as expected.
- I checked the screen-reader announcements for page labels, form messages, and other content.

### Browser and network checks

I opened all five pages in Edge InPrivate; the Console and Issues panel were clear. After fixing the autocomplete settings, I checked Chrome again and found no remaining issues. The older Dec 26 screenshots of Registration and Contact show the counts from before those fixes.

The Contact page’s Network panel showed five requests, and all returned status 200.

### Code and markup checks

I ran `node --check js/main.js`; it reported no syntax errors.

I checked all five HTML pages with the local Nu HTML Checker and checked the shared stylesheet with the CSS validator. Both passed with exit code 0. The hosted W3C validator was unavailable during its reported service incident, so I used the local checker instead. Its results are in `screenshots/vnu-local-validation-2026-12-26.png`; `screenshots/w3c-validator-status-incident-2026-12-26.png` shows the service outage, not a validation result.

### Lighthouse

I ran Lighthouse on the home page in mobile and desktop modes. Both runs scored 100 for Performance, Accessibility, Best Practices, and SEO. Agentic Browsing scored 2/2 in each run.

| Run | FCP | LCP | Screenshot |
|---|---:|---:|---|
| Mobile, Dec 26, 2026 | 1.2 s | 1.2 s | `screenshots/lighthouse-mobile-1.jpg` |
| Desktop, Dec 26, 2026 | 0.3 s | 0.3 s | `screenshots/lighthouse-desktop-1.jpg` |

## Fixes made during testing

- I adjusted the information cards so they fit better on small screens and in incomplete rows.
- I moved the campus banner below the home-page text and buttons and made it full width.
- I fixed invalid nesting in the Admissions markup and grouped the consent checkbox with its error message.
- I changed the mobile menu so Escape closes it and returns focus to Menu.
- I added autocomplete settings to the forms and filters, then resized the emblem to a transparent 160 × 160 PNG.

## Screenshot evidence

I saved the screenshots listed below in `screenshots/`.

**Responsive pages**

- 360px: `index-360.png`, `programs-360.png`, `admissions-360.png`, `register-360.png`, `contact-360.png`
- 768px: `index-768.png`, `programs-768.png`, `admissions-768.png`, `register-768.png`, `contact-768.png`
- 1280px: `index-1280.png`, `programs-1280.png`, `admissions-1280.png`, `register-1280.png`, `contact-1280.png`

**Desktop page loads and browser checks**

- `home-desktop-inprivate-console.png`, `home-desktop-console-clean.png`, `programs-desktop-console-clean.png`, `admissions-desktop-console-clean.png`, `registration-desktop-console-clean.png`, `contact-desktop-console-clean.png`
- `home-desktop-inprivate-console-clean.png`, `programs-desktop-inprivate-console-clean.png`, `admissions-desktop-inprivate-console-clean.png`, `registration-desktop-inprivate-console-clean.png`, `contact-desktop-inprivate-console-clean.png`

**Interactive checks and network**

- Program search and filters: `programs-search-law-results.png`, `programs-filter-computer-science.png`, `programs-filter-bachelor-degree.png`, `programs-filter-computer-science-bachelor.png`
- Admissions FAQs: `admissions-faq-required-documents.png`, `admissions-faq-international-applicants.png`, `admissions-faq-official-application.png`
- Registration form: `registration-validation-empty-form.png`, `registration-validation-sample-data-redacted.png`
- Contact page requests: `contact-desktop-network-requests.png`

**Phone pages**

- `home-mobile.png`, `programs-mobile.png`, `admissions-mobile.png`, `registration-mobile.png`, `contact-mobile.png`

**Other evidence**

- Earlier Chrome and Edge console captures: `console-clean.png`, `console-clean program.png`, `console-clean admissions.png`, `console-clean register.png`, `console-clean contact.png`, and the corresponding `console-clean edge ...` screenshots.
- Local HTML/CSS validation: `vnu-local-validation-2026-12-26.png`.
- Hosted W3C status incident: `w3c-validator-status-incident-2026-12-26.png`.
- Lighthouse summaries: `lighthouse-mobile-1.jpg`, `lighthouse-desktop-1.jpg`.

## Overall result

Everything listed above passed. The local HTML and CSS checks succeeded; because the hosted W3C validator was unavailable, I used the local result. The screenshots show the page layouts and selected features, and I checked the interactive controls myself.

## W3C HTML Validation

The official W3C HTML Validation Service was unavailable during the testing period due to a temporary service suspension. Therefore, I could not complete the online W3C validation. As an alternative, I used the local Nu HTML Checker to inspect the HTML files. The official W3C validation can be performed once the service becomes available again.

Reference: https://status.w3.org/