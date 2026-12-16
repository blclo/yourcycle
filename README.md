# Cycle survey website

Static, bilingual (English by default, Spanish with the EN/ES switch) survey. It works on GitHub Pages and sends every answer to a Google Form, which stores them in a Google Sheet.

## Files

| File | What it is |
| --- | --- |
| `index.html`, `style.css`, `app.js` | The website. Questions and translations live in `app.js`. |
| `config.js` | Connects the site to your Google Form. Empty = test mode (answers are not saved). |
| `google-apps-script/create-form.gs` | Script that creates the Google Form and the response sheet, and prints the `config.js` content. |

## 1. Create the Google Form (2 minutes)

1. Open <https://script.google.com> and click **New project**.
2. Paste the content of `google-apps-script/create-form.gs` and save.
3. Choose the function `createSurveyForm` and click **Run**. Accept the permissions (Forms, Sheets).
4. Open the **Execution log**. Copy everything between `COPY FROM HERE` and `END` and paste it over the content of `config.js`.
5. The log also prints the form's edit link and the Google Sheet where answers will appear.

## 2. Publish on GitHub Pages

1. Create a repository (for example `cycle-survey`) and upload `index.html`, `style.css`, `app.js` and `config.js`.
2. In **Settings → Pages**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`.
3. After a minute the site is live at `https://<your-user>.github.io/cycle-survey/`.

## 3. Test it

Open the site, answer, submit, and check that a row appears in the Google Sheet. Grid answers appear as one column per row of question 8, and the last column says whether the visitor used English or Spanish.

## Things to know

- **Answers are stored in English** even if the visitor answered in Spanish, so the data is consistent. The "Survey language" column tells you which version they used.
- **Do not rename questions or options** in the Google Form, and do not mark them as required there. Google silently discards submissions that don't match the form, and the website cannot see that error. Required questions are enforced by the website.
- If you add a question, add it in `app.js` and in `create-form.gs` with the same `id`, then run the script again to get a new `config.js`.
- Before sharing widely, check the Google Form setting **Responses → Accepting responses** is on, and that the form is not restricted to your organization.
- The name and email questions collect personal data. The page says it is only used for the pilot invitation: keep that promise and delete emails on request.
