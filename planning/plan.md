# Project Plan

## What I want to build

I plan to expand my Midterm registration page into a simple, responsive portal for Universum International College. The site will give visitors a quick introduction to the college, its study programs, admissions, and campuses. It is a browser-only demonstration, so form details will not be sent or stored.

**Author:** Bahaeddin AbuAwad

## Who the site is for

The main audience is prospective bachelor's and master's students. Parents, school counselors, and other visitors should also be able to find the basic information they need without searching through several unrelated pages.

## What visitors should be able to do

1. Browse programs and narrow the list by name, faculty, or study level.
2. Check the 2026/2027 admissions dates, application steps, and common questions.
3. Try the registration form. It is only for practice; details are not saved or submitted.

## Page structure

```text
index.html
  |
  +-- programs.html
  +-- admissions.html
  +-- register.html
  +-- contact.html
```

The home page links to the other four pages. They all share the same header, navigation, footer, stylesheet, and JavaScript.

## Design choices

I will keep the look of my Midterm project and build on it with a mobile-first layout, clear page landmarks, a skip link, and a navigation menu that works on smaller screens. I chose one searchable program catalog instead of separate faculty pages so visitors can compare programs in one place and I can avoid repeating the same code.

The sketches below show how I planned the home page on a phone and on a desktop.

## Home page sketch at 360px

```text
+------------------------------+
| Logo | College identity | Menu |
| Open mobile navigation       |
+------------------------------+
| H1: Shape your future        |
| Intro paragraph              |
| [Explore programs]           |
| [View admissions]            |
| Campus banner + caption      |
+------------------------------+
| 3 simple tasks               |
| 1 Explore programs           |
| 2 Check admissions           |
| 3 Try registration           |
+------------------------------+
| Quick highlight cards        |
+------------------------------+
| Footer disclaimer            |
+------------------------------+
```

## Home page sketch at 1280px

```text
+----------------------------------------------------------------+
| Logo | Universum International College | Student Registration Portal |
+----------------------------------------------------------------+
| Home | Programs | Admissions | Register | Contact             |
+----------------------------------------------------------------+
| H1: Shape your future at Universum                             |
| Intro paragraph                                               |
| [Explore programs]  [View admissions]                         |
+----------------------------------------------------------------+
| Full-width campus banner (1416 x 354) + caption               |
+----------------------------------------------------------------+
| 3 simple tasks:    Card 1 | Card 2 | Card 3                    |
+----------------------------------------------------------------+
| Quick highlights:  Card 1 | Card 2 | Card 3                    |
+----------------------------------------------------------------+
| Footer disclaimer                                              |
+----------------------------------------------------------------+
```
