# Portfolio motion plan

The homepage galaxy introduces the skills. Professional Journey shows when Renu applied them. The next scenes should let a client see what an engagement could deliver.

## 1. Project case studies

Start with OSMS. Show a sample handwritten register on a tilted plane. As the reader scrolls through “What I built”, a scan line moves down the page. Recognized fields lift off the paper and settle into matching rows in the review grid. A deliberately ambiguous cell stays highlighted until the visitor picks a correction. The export preview then reflects the change.

Use fictional records labelled as sample data. Render the paper, recognition boxes and review table as separate CSS 3D layers. Keep the actual table and correction controls in HTML. Let visitors step through Scan, Review and Export with buttons, including when motion is disabled. Leave the project summary and external links available throughout.

Adapt this approach to two more case studies.

- **Chayan** — choosing a sample applicant question sends a pulse from the portal through n8n to a language model and back. Show a separate staff review path for document verification. Use prepared responses and label the demo clearly.
- **MPPSC** — lift bars from the rows of a sample applications table as the visitor changes the reporting period. Selecting a bar reveals the records behind that count. Keep totals consistent between the table and chart.

## 2. Work and services

On Work, arrange the selected project's input, process and result as three angled panels above the grid. Selecting another category changes the panels in place. A project link stays visible on the front panel. Collapse to a swipeable strip with previous and next buttons on phones.

On Services, let clients choose a starting point such as a scanned form or a spreadsheet. Animate a short SVG path through the relevant service to a matching case study. Keep the existing service descriptions visible and preserve the selected service when opening the contact page.

## 3. About and achievements

On About, build a small isometric desk with three selectable objects. A paper register opens Document AI, a monitor opens Analytics and a chat window opens Automation. Each links to the matching Professional Journey milestone. Use a fixed camera on phones and show text links beside the illustration.

On Achievements, fan certificate thumbnails into a shallow 3D stack. Selecting one brings it forward and opens the original image in a keyboard-accessible viewer. Keep dates and titles outside the image.

## 4. Writing and contact

On Writing, animate the category underline and reposition article previews when the filter changes. Give each article a thin reading-progress line. Keep the article body still.

On Contact, fold a project brief into an envelope when the visitor opens their email draft. Label the action “Open email draft” and keep the address and copy button available. Never imply an email was sent by the site.

## Delivery checks

- Prototype OSMS first. A visitor should be able to correct the sample value and see it in the export preview using only the keyboard.
- Use normal page scrolling. Keep the full-screen pinned treatment specific to Professional Journey.
- Load illustrations near the viewport and pause offscreen rendering. Use CSS transforms and SVG for these scenes before introducing a WebGL dependency.
- Check both themes, touch input, keyboard focus, reduced motion, 200% zoom and a narrow phone. Every scene should have a readable static state and work without hover.
