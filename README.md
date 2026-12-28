# Universum International College Student Portal

**Author:** Bahaeddin AbuAwad  
**Course:** Introduction to Programming and Web Technology, AY 2026/2027  
**Live site:** https://bahaeddinabuawad.github.io/Final/  
**Repository:** https://github.com/BahaeddinAbuawad/Final

## Project

I built this site after making a registration page for my Midterm project. Its five pages introduce Universum International College with a Home page, a searchable ten-program catalog, example admissions information and FAQs, and registration and contact forms. The pages follow questions a prospective student might ask: what can I study, how does applying work, and what might a form ask? This is a student project, not an official college service; its program and campus details are examples.

I used semantic HTML, shared CSS, and plain JavaScript, with no framework or database.

## Design decision

I chose separate pages rather than one long page. A single page would avoid extra clicks and suit a short presentation, but scrolling through the catalog, admissions details, and forms would make each task harder to find. Separate pages keep sections focused and easy to link to; the same navigation makes moving between them simple. On phones, the menu adapts to the smaller screen, and keyboard users can skip to the content and close the menu with Escape.

## Problem and solution

During the development and testing of this project, I encountered an issue when the website initially returned a 404 error after being published on GitHub Pages. I investigated the issue by checking the GitHub Pages publishing settings and the published website URL. After the deployment became available, I tested the live website again and checked all five pages to make sure they loaded correctly and that the navigation links worked as expected.

This experience helped me understand the importance of checking deployment settings and testing a website after publishing, rather than relying only on local testing. I also tested the website on different screen sizes to ensure a consistent and responsive user experience.

## Evaluation

I checked all five pages at phone, tablet, and desktop widths, then tried navigation, filters, FAQs, and forms with sample values. JavaScript, HTML/CSS, browser, and Lighthouse results, along with screenshots, are in [`testing.md`](./testing.md) and `screenshots/`. After an earlier 404, all five published URLs returned HTTP 200 on 27 December 2026. These checks showed the demo works for its intended tasks, but it cannot provide official information or accept applications.

Search results, keyboard behavior, and form messages worked as expected. Since the site does not save submissions, its forms show the experience rather than a complete admissions process.

## Sources, image credits, and demo data

UNI's name and context were checked against its [official website](https://universum-ks.org/sq) and [application page](https://universum-ks.org/sq/apply/assisted). Program descriptions, dates, hours, and campus details are student-created examples, not official application guidance. I drew the stylized campus banner and simple UNI emblem for this demo; neither is an official campus photo or logo. The design extends my Midterm project.

## AI disclosure

I used GitHub Copilot in Visual Studio Code only for checking and proofreading purposes. Its use was limited to reviewing the project for possible issues and checking spelling, grammar, and language clarity in the documentation and presentation.

No AI tools were used to write, generate, or modify the HTML, CSS, or JavaScript code in this project. All implementation and coding work was completed independently by me.
