/**
 * Creates the Google Form that receives the website's answers, plus a linked
 * Google Sheet, and prints the config to paste into config.js.
 *
 * How to run (2 minutes):
 *   1. Go to https://script.google.com -> New project.
 *   2. Replace the code with this file's content and save.
 *   3. Select the function "createSurveyForm" and click Run. Accept the permissions.
 *   4. Open View -> Logs (or Execution log) and copy everything between the markers
 *      into ../config.js.
 *
 * Question titles and answer options must stay in English: the website always
 * sends the English text, whatever language the visitor uses.
 */

var FEATURES = [
  'Knowing whether I ovulated this cycle',
  'Understanding the cause of my irregular cycle',
  'A weekly habit plan that helps me improve my case',
  'Uploading my lab results and getting them explained',
  'A report to bring to my doctor',
  'Safety alerts (e.g. many days without a period)',
  'Online doctor consultation',
  'Community with other women',
  'Predicting my next period',
  'Symptom tracking (mood, energy, acne)'
];

var TRUST_OPTIONS = ['Definitely yes', 'Probably yes', 'Not sure', 'Probably not', 'Definitely not'];

// id must match the ids used by the website (app.js)
var SURVEY = [
  { id: 'q1', type: 'radio', title: 'How old are you?',
    options: ['Under 20', '20-24', '25-29', '30-34', '35-39', '40 or over'] },
  { id: 'q2', type: 'radio', title: 'What is your cycle like?',
    options: ['Always regular', 'Sometimes irregular', 'Mostly irregular',
              "I don't have natural periods", "I use hormonal contraception and don't know"] },
  { id: 'q3', type: 'checkbox', title: 'Have you had any of these?',
    options: ['Irregular or absent periods', 'Very painful periods', 'Heavy bleeding', 'Severe PMS',
              'Acne or excess hair', 'Difficulty getting pregnant', 'PCOS diagnosis', 'None of these'] },
  { id: 'q4', type: 'radio', title: 'Do you use, or have you used, hormonal contraception?',
    options: ['Currently using', 'Stopped less than 1 year ago', 'Stopped more than 1 year ago', 'Never'] },
  { id: 'q5', type: 'paragraph', title: 'Do you use a cycle app? Which one, and what frustrates you most about it?' },
  { id: 'q6', type: 'checkbox', title: "When your cycle isn't normal, what do you do?",
    options: ['Nothing', 'Search online', 'See a doctor', 'Try supplements', 'Change habits'] },
  { id: 'q7', type: 'radio', title: "Have you ever felt a doctor didn't take you seriously about your cycle?",
    options: ['Yes', 'Somewhat', 'No'] },
  { id: 'q8', type: 'grid', title: 'How much would each feature interest you? (1 = not at all, 5 = very much)',
    rows: FEATURES, cols: ['1', '2', '3', '4', '5'] },
  { id: 'q9', type: 'checkbox', title: 'Which 1 or 2 of those would be essential for you?', options: FEATURES },
  { id: 'q10', type: 'checkbox', title: 'Which devices do you use?',
    options: ['Apple Watch', 'Oura', 'Garmin', 'Whoop', 'Basal thermometer', 'None'] },
  { id: 'q11', type: 'radio', title: 'How much daily effort would you accept?',
    options: ['Less than 1 minute', '1-2 minutes', '3-5 minutes', 'More if it gives me clear answers'] },
  { id: 'q12', type: 'radio', title: 'Would you use urine strips to confirm ovulation if the app explained why?',
    options: ['Yes', 'Maybe', 'No'] },
  { id: 'q13', type: 'checkbox', title: 'What worries you about sharing your cycle data?',
    options: ['Privacy', 'That my data is sold', 'That someone I know sees it', 'Nothing', 'Other'] },
  { id: 'trust_ai', type: 'radio', title: "Would you trust an AI's recommendations to try out new habits to help with your cycle?",
    options: TRUST_OPTIONS },
  { id: 'trust_doctors', type: 'radio', title: 'What if those recommendations were backed by medical studies and reviewed by doctors? Would you trust them then?',
    options: TRUST_OPTIONS },
  { id: 'q14', type: 'radio', title: 'How much would you pay per month for an app that tells you if you ovulate and what to change?',
    options: ['€0', 'Less than €5', '€5-10', '€10-20', 'More than €20'] },
  { id: 'q15', type: 'radio', title: 'Would you pay more if it included a doctor consultation?',
    options: ['Yes', 'No', 'It depends'] },
  { id: 'q16', type: 'paragraph', title: 'If you had a magic wand for your cycle, what would you want it to solve?' },
  { id: 'name', type: 'text', title: 'Happy to answer a few more questions later? Leave your name (optional).' },
  { id: 'q17', type: 'text', title: 'Would you like to try a pilot version? Leave your email (optional).' },
  { id: 'lang', type: 'text', title: 'Survey language (filled in automatically)' }
];

function createSurveyForm() {
  var form = FormApp.create('Cycle survey (responses from website)');
  form.setDescription('Responses are sent by the survey website. Do not edit question titles or options.');
  form.setCollectEmail(false);
  form.setAllowResponseEdits(false);
  form.setProgressBar(false);
  try { form.setRequireLogin(false); } catch (e) { /* only exists on Workspace accounts */ }

  var ss = SpreadsheetApp.create('Cycle survey responses');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());

  var items = {};
  SURVEY.forEach(function (q) {
    var item;
    switch (q.type) {
      case 'radio':
        item = form.addMultipleChoiceItem().setTitle(q.title).setChoiceValues(q.options);
        break;
      case 'checkbox':
        item = form.addCheckboxItem().setTitle(q.title).setChoiceValues(q.options);
        break;
      case 'paragraph':
        item = form.addParagraphTextItem().setTitle(q.title);
        break;
      case 'grid':
        item = form.addGridItem().setTitle(q.title).setRows(q.rows).setColumns(q.cols);
        break;
      default:
        item = form.addTextItem().setTitle(q.title);
    }
    // Required-ness is enforced by the website: a required item here would make
    // Google silently discard any submission that leaves it blank.
    item.setRequired(false);
    items[q.id] = item;
  });

  // Discover the "entry.NNN" id of every question (one per grid row).
  var entries = {};
  SURVEY.forEach(function (q) {
    var item = items[q.id];  // already a typed item (MultipleChoiceItem, GridItem...), which has createResponse
    var answer;
    switch (q.type) {
      case 'radio': answer = item.createResponse(q.options[0]); break;
      case 'checkbox': answer = item.createResponse([q.options[0]]); break;
      case 'grid': answer = item.createResponse(q.rows.map(function () { return q.cols[0]; })); break;
      default: answer = item.createResponse('x');  // text and paragraph
    }
    var url = form.createResponse().withItemResponse(answer).toPrefilledUrl();
    var ids = [];
    var re = /entry\.(\d+)=/g, m;
    while ((m = re.exec(url)) !== null) ids.push('entry.' + m[1]);
    entries[q.id] = q.type === 'grid' ? ids : ids[0];
  });

  var action = form.getPublishedUrl().replace(/\/viewform.*$/, '/formResponse');
  var config = 'window.CONFIG = ' + JSON.stringify({ formAction: action, entries: entries }, null, 2) + ';';

  Logger.log('===== COPY FROM HERE INTO config.js =====\n' + config + '\n===== END =====');
  Logger.log('Edit the form: ' + form.getEditUrl());
  Logger.log('Responses sheet: ' + ss.getUrl());
}
