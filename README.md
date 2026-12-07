# Campusly Student Portal

A responsive, front-end-only student portal made with HTML, CSS, and vanilla JavaScript. It is ready to publish on GitHub Pages and does not require a server, backend, or database.

## Features
- Dashboard with GPA, course, attendance, and pending-task summary cards
- Weekly class schedule
- Grades overview
- Campus announcements
- Student profile with browser-local editing
- Responsive layout for desktop, tablet, and mobile
- Light/dark theme toggle
- Profile edits and theme preference saved with `localStorage`

## Run locally
Open `index.html` in a modern web browser. No build step is required.

## Publish with GitHub Pages
1. Create a new repository on GitHub.
2. Upload `index.html`, `style.css`, `script.js`, and this README to the repository's root folder.
3. Open the repository's **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)` folder, then click **Save**.
6. Wait for GitHub Pages to publish the site. Your site URL will appear in the Pages section.

## Customize the sample data
Edit the text in `index.html` to change the student name, subjects, schedule, grades, and announcements. Update the profile defaults in the profile form as needed.

## Important
This is a static demonstration website. All displayed student information and grades are fictional sample data. Profile edits are stored only in the current browser using `localStorage`; they are not synced between devices and are not private account authentication. Do not publish real student records or confidential information on a public GitHub Pages site.
