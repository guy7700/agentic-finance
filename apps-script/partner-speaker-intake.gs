/**
 * Agentic Finance: form intake for partners and speakers, every city
 * ---------------------------------------------------------------------------
 * Bound to the "Agentic Finance Partners and Speakers" spreadsheet
 * (1dJm1I2U6cMaEd6Sqmk_f2hqgmPE5GCHPs8LdLZhQ-Eo). agentic-finance.live posts here
 * from /partners/book-a-call and /speakers/nominate (src/components/forms/useEnquiry.ts).
 * Each form gets its own tab and its own Chat header, so a partner and a speaker
 * are never confused.
 *
 * For each submission: a row, a confirmation email from Guy with Tal in CC, and a
 * Google Chat alert. Partners get a link to book a call with Tal. Speakers do not
 * (22 December 2026): the team emails a meeting link only if there is a match. The email and the alert
 * name the event the person picked (EVENTS and eventFor below). Until 16 December
 * 2026 they always said "Agentic Finance Abu Dhabi, 4 December".
 *
 * This file is the copy kept with the site. Editing it changes nothing until it is
 * pasted into the bound script and redeployed.
 *
 * ---------------------------------------------------------------------------
 * CHAT NOTIFICATIONS: the webhook URL is read from Script Properties, NOT from
 * this file. It carries a live key + token, and this file is committed to the
 * repo, so hardcoding it would publish a credential that lets anyone post into
 * the team's Chat space.
 *
 * Set it once, in the Apps Script editor:
 *   Project Settings -> Script properties -> Add script property
 *   Name: CHAT_WEBHOOK_URL     Value: https://chat.googleapis.com/v1/spaces/...
 *
 * Script properties survive "New version" deploys, so nothing needs copying
 * back out before pasting a script update.
 * ---------------------------------------------------------------------------
 *
 * DEPLOYING
 *   First time: Deploy -> New deployment -> type "Web app", Execute as "Me",
 *   Who has access "Anyone" -> Deploy -> authorise -> copy the /exec URL.
 *   Every time after: Deploy -> Manage deployments -> pencil icon on the
 *   existing deployment -> Version: New version -> Deploy. Never a second
 *   "New deployment" - that mints a new /exec URL and the site keeps posting to
 *   the old one.
 */

// Deliberately empty. Set CHAT_WEBHOOK_URL in Script Properties instead (see
// above). Assigning it here is supported as a local-testing override, but must
// never be committed with a real value.
var CHAT_WEBHOOK_URL = '';

var _chatWebhookCache;
function getChatWebhookUrl() {
  if (_chatWebhookCache !== undefined) return _chatWebhookCache;
  if (CHAT_WEBHOOK_URL) {
    _chatWebhookCache = CHAT_WEBHOOK_URL;
  } else {
    try {
      _chatWebhookCache =
        PropertiesService.getScriptProperties().getProperty('CHAT_WEBHOOK_URL') || '';
    } catch (propErr) {
      _chatWebhookCache = '';
    }
  }
  return _chatWebhookCache;
}

var SERIES_NAME = 'Agentic Finance';

// The 2027 events. Keep in step with src/data/upcoming-2027.ts on the site.
//   day    goes in the emails only once the date is confirmed; leave it '' until then.
//   until  the last day (yyyy-mm-dd) the emails may name the event. After it they
//          fall back to "Agentic Finance", so no email promises a past event.
//   luma   the event's own Luma registration, once it has one.
//   week   only for a city with two events (Singapore): a word the speaker form's
//          label holds ("Agentic Finance Singapore 2027, during Sibos week"). A pick
//          that names the city but no week (the partner form sends "Singapore")
//          matches every upcoming event in that city.
var EVENTS = [
  { city: 'Hong Kong', day: 'Monday, 1 February 2027', when: 'during Consensus Hong Kong', page: '/events/2027/hong-kong/', luma: 'https://luma.com/afhk27', until: '2027-02-01' },
  { city: 'Dubai', day: 'Tuesday, 20 April 2027', when: 'during TOKEN2049 Dubai week', page: '/events/2027/af-dubai/', luma: 'https://luma.com/afdubai27', until: '2027-04-20' },
  { city: 'Miami', day: '', when: 'during Consensus Miami week', page: '/events/2027/miami/', until: '2027-05-03' },
  { city: 'Paris', day: '', when: 'during Signal Week', page: '/events/2027/paris/', until: '2027-07-06' },
  { city: 'Singapore', week: 'Sibos', day: '', when: 'during Sibos week', page: '/events/2027/singapore-sibos/', until: '2027-09-20' },
  { city: 'Singapore', week: 'TOKEN2049', day: '', when: 'during TOKEN2049 Singapore week', page: '/events/2027/singapore/', until: '2027-10-05' }
];
var SITE = 'https://agentic-finance.live';

// Links in the speaker email. Keep in step with src/config/site.ts.
var LUMA_CALENDAR = 'https://luma.com/moreandmore';
var SOCIAL = [
  ['LinkedIn', 'https://www.linkedin.com/company/the-agentic-finance-summit/'],
  ['X', 'https://x.com/afinancesummit'],
  ['Telegram', 'https://t.me/theoddspredict'],
  ['Instagram', 'https://www.instagram.com/agenticfinancesummit/']
];

/**
 * The event(s) a submission is about, ready to use in a sentence. Reads what the
 * person picked: `events`, the speaker form's `edition`, or the "Events of
 * interest:" line the partner form used to put in the goals. `event` is not used,
 * because the site used to fill it with the next event whatever was picked.
 *   one event    name "Agentic Finance Dubai", with its day (if confirmed) and page
 *   several      name "Agentic Finance Dubai and Miami"
 *   none, "Any upcoming event", or only past ones    name "Agentic Finance"
 */
function eventFor(data, today) {
  data = data || {};
  today = today || Utilities.formatDate(new Date(), 'Etc/UTC', 'yyyy-MM-dd');
  var goals = /Events of interest:\s*([^\n]*)/.exec(String(data.goals || ''));
  var picked = [data.events, data.edition, goals && goals[1]]
    .map(function (v) { return v ? String(v) : ''; }).join(' | ');
  var found = EVENTS.filter(function (e) {
    if (picked.indexOf(e.city) === -1 || today > e.until) return false;
    if (!e.week || picked.indexOf(e.week) !== -1) return true;
    // The city is named without a week: match unless another week of that city is named.
    return !EVENTS.some(function (o) { return o.city === e.city && o.week && picked.indexOf(o.week) !== -1; });
  });

  if (found.length === 1) {
    var e = found[0];
    return {
      name: SERIES_NAME + ' ' + e.city,
      on: e.day ? ' on ' + e.day : '',
      during: e.when ? ', ' + e.when : '',
      page: SITE + e.page,
      luma: e.luma || ''
    };
  }
  var cities = found.map(function (x) { return x.city; })
    .filter(function (c, i, all) { return all.indexOf(c) === i; });
  var last = cities.pop();
  return {
    name: SERIES_NAME + (last ? ' ' + (cities.length ? cities.join(', ') + ' and ' : '') + last : ''),
    on: '',
    during: '',
    page: SITE + '/events/',
    luma: ''
  };
}

// The confirmation emails (Tal's ask, 27 October 2026). They go out from the
// account that deploys this script - Guy's, guy@mnm.live - under his name and
// signature, with Tal in CC. Only the partner email offers a call on Tal's "Meet the
// Founder" booking page (the site's "Book a partnership call"). No reply-to: replies come back to Guy, and to
// Tal as well on reply-all.
var SENDER_NAME = 'Guy Kaufman';
var CC_EMAIL = 'tal@mnm.live';
// Tal's booking page, full address. Until 1 November 2026 this was the
// calendar.app.google short link; short links are a bulk-mail signal to Gmail.
var BOOKING_URL = 'https://calendar.google.com/appointments/schedules/AcZssZ2zWBN4qAjLZHmAPekDSY8oGVtQhMd5aSu7h0lhOGREZB26jPcYsNkdTEZQepVr_g1j6EYFOJ7d';
var SIGNATURE = ['Guy Kaufman', 'Head of Partnerships, More & More'];
// Where testConfirmationEmails() sends its samples.
var TEST_TO = 'guy@mnm.live';

// Optional extra email alert on top of Chat. Leave blank for Chat only.
var NOTIFY_EMAIL = '';

// Column order per form. Any field not listed is still captured in the
// trailing "Other" column, so adding a field on the site never loses data.
var SCHEMAS = {
  // Posted from the site's PartnershipInquiryForm.tsx. The partnership rebuild added
  // two fields, `category` (the category the partner wants to own) and `source`
  // (which form it came from). They are deliberately NOT columns here: the live
  // tab already has a header row, and any column added to this list shifts every
  // column after it, including Event / Page URL / Other. They arrive in the
  // trailing "Other" column instead (e.g. "category=Agentic Payments | source=…").
  // To give them columns of their own, append them at the END of this list and
  // insert matching headers in the sheet before "Event", in the same deploy.
  //
  // 24 October 2026: `events` (which event or city the enquiry
  // is for) is a column. Rows are now written by header NAME (appendRow), so a
  // column missing from the live tab is added at its right-hand end and nothing
  // shifts - no manual header edit is needed.
  'Partner application': {
    tab: 'Partner Applications',
    alert: '🤝 *New PARTNERSHIP application*',
    emailField: 'email',
    nameField: 'contactName',
    columns: [
      ['submittedAt', 'Submitted At'],
      ['program', 'Program'],
      ['tier', 'Tier of Interest'],
      ['companyName', 'Company'],
      ['contactName', 'Contact Name'],
      ['role', 'Role / Title'],
      ['email', 'Email'],
      ['handle', 'Telegram / Handle'],
      ['website', 'Website'],
      ['sector', 'Sector'],
      ['about', 'About the Company'],
      ['goals', 'Goals'],
      ['interests', 'Interests'],
      ['agreeUpdates', 'Opted In to Updates'],
      ['events', 'Events of Interest']
    ]
  },
  // Posted from the site's NominationForm.tsx. Same columns
  // as the Singapore intake's nomination tab, so the two read the same way.
  // 27 October 2026: the form was cut down (no Telegram, speaker email, X,
  // website or "Why this speaker" any more - those columns just stay empty) and
  // gained the partner form's "Which event?" chips, as `events`. Written by
  // header name, so the new column is added at the tab's right-hand end.
  'Speaker nomination': {
    tab: 'Speaker Nominations',
    alert: '🎤 *New SPEAKER nomination*',
    emailField: 'nominatorEmail',
    nameField: 'nominatorName',
    columns: [
      ['submittedAt', 'Submitted At'],
      ['nominatingSelf', 'Self-Nomination'],
      ['nominatorName', 'Nominator Name'],
      ['nominatorEmail', 'Nominator Email'],
      ['nominatorCompany', 'Nominator Company'],
      ['nominatorTelegram', 'Nominator Telegram'],
      ['speakerName', 'Speaker Name'],
      ['speakerRole', 'Speaker Role'],
      ['speakerCompany', 'Speaker Company'],
      ['speakerEmail', 'Speaker Email'],
      ['speakerLinkedin', 'Speaker LinkedIn'],
      ['speakerX', 'Speaker X (Twitter)'],
      ['speakerWebsite', 'Speaker Website'],
      ['topic', 'Proposed Topic'],
      ['reason', 'Why This Speaker'],
      ['events', 'Events of Interest']
    ]
  },
  // Not posted by any page today; kept so a quick-contact dialog can be
  // pointed here without a script change.
  'Partner inquiry': {
    tab: 'Partner Inquiries',
    alert: '🤝 *New PARTNERSHIP inquiry*',
    emailField: 'email',
    nameField: 'fullName',
    columns: [
      ['submittedAt', 'Submitted At'],
      ['fullName', 'Full Name'],
      ['role', 'Role / Title'],
      ['company', 'Company'],
      ['email', 'Email'],
      ['phone', 'Phone'],
      ['telegram', 'Telegram'],
      ['website', 'Website'],
      ['linkedin', 'LinkedIn'],
      ['tier', 'Tier of Interest'],
      ['message', 'Message']
    ]
  }
};

// Fields Sheets would otherwise reformat (a leading "+" becomes a formula).
var TEXT_FIELDS = { phone: true, telegram: true, handle: true, nominatorTelegram: true };

// Appended to every tab.
var TRAILING = [
  ['event', 'Event'],
  ['pageUrl', 'Page URL'],
  ['userAgent', 'User Agent']
];

function doPost(e) {
  _warnings = [];
  try {
    var data = parseBody(e);
    var formType = data.formType || 'Unknown';
    var schema = SCHEMAS[formType] || genericSchema(formType, data);

    // The row is the one thing that must succeed; let it throw to the catch.
    appendRow(schema, data);

    // Each notification is isolated, so one broken channel (a MailApp quota,
    // say) cannot stop the Chat alert the team actually watches.
    // The auto-reply goes first so the Chat alert can say whether it went out.
    var reply = step('sendConfirmation', function () { return sendConfirmation(schema, data, formType); });
    step('notifyChat', function () { notifyChat(formType, schema, data, reply); });
    step('notifyTeamEmail', function () { notifyTeamEmail(formType, data); });

    // `warnings` names any notification that failed. The site cannot read this
    // (it posts no-cors), but a test from curl can, which is how a silent Chat
    // or email failure gets diagnosed without opening the Executions log.
    return json({ ok: true, warnings: _warnings });
  } catch (err) {
    console.error('doPost failed: ' + err + ' | ' + (e && e.postData ? e.postData.contents : 'no body'));
    return json({ ok: false, error: String(err) });
  }
}

// Runs one side effect in isolation. A failure is logged to the execution
// transcript (Executions in the editor), recorded in the response, and never
// propagates - one broken channel cannot take the others down.
var _warnings = [];
function step(label, fn) {
  try {
    return fn();
  } catch (stepErr) {
    console.error(label + ' failed: ' + stepErr);
    _warnings.push(label + ': ' + String(stepErr));
    return null;
  }
}

/** Visiting the /exec URL confirms the deployment is live. */
function doGet() {
  // A health check that sends nothing: whether a Chat webhook is configured,
  // and whether this deployment is allowed to send email (reading the quota
  // needs the same permission sending does, so an authorisation problem shows
  // up here as an error instead of as a missing confirmation email).
  var mail;
  try {
    mail = MailApp.getRemainingDailyQuota();
  } catch (mailErr) {
    mail = 'ERROR: ' + String(mailErr);
  }
  return json({
    ok: true,
    service: SERIES_NAME + ' intake',
    chatWebhookConfigured: Boolean(getChatWebhookUrl()),
    emailQuotaRemaining: mail
  });
}

function parseBody(e) {
  if (!e || !e.postData || !e.postData.contents) return {};
  try {
    return JSON.parse(e.postData.contents);
  } catch (err) {
    return e.parameter || {};
  }
}

function genericSchema(formType, data) {
  var skip = { formType: 1, event: 1, pageUrl: 1, userAgent: 1, submittedAt: 1 };
  var cols = [['submittedAt', 'Submitted At']];
  Object.keys(data).forEach(function (k) {
    if (!skip[k]) cols.push([k, k]);
  });
  return {
    tab: String(formType).substring(0, 90) || 'Submissions',
    emailField: data.email ? 'email' : '',
    nameField: data.fullName ? 'fullName' : '',
    columns: cols
  };
}

function allColumns(schema) {
  return schema.columns.concat(TRAILING);
}

function getSheet(tabName, headers) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) throw new Error('Script is not bound to a spreadsheet.');

  var sheet = ss.getSheetByName(tabName);
  if (!sheet) sheet = ss.insertSheet(tabName);

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(headers);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function appendRow(schema, data) {
  var cols = allColumns(schema);
  var headers = ['Timestamp'].concat(cols.map(function (c) { return c[1]; })).concat(['Other']);
  var sheet = getSheet(schema.tab, headers);

  // Write by header name, not position: the live tab's header row is the
  // source of truth. A header this schema needs but the tab lacks is added at
  // the right-hand end, so existing columns never move.
  var lastCol = Math.max(sheet.getLastColumn(), 1);
  var live = sheet.getRange(1, 1, 1, lastCol).getValues()[0].map(function (h) { return String(h); });
  headers.forEach(function (h) {
    if (live.indexOf(h) === -1) {
      live.push(h);
      sheet.getRange(1, live.length).setValue(h).setFontWeight('bold');
    }
  });

  var row = live.map(function () { return ''; });
  var put = function (header, value) {
    var i = live.indexOf(header);
    if (i !== -1) row[i] = value;
  };

  var known = { formType: true };
  put('Timestamp', new Date());

  cols.forEach(function (c) {
    known[c[0]] = true;
    var v = data[c[0]];
    // Partner applications send `interests` as an array; keep it readable.
    if (Object.prototype.toString.call(v) === '[object Array]') v = v.join(', ');
    v = v === undefined || v === null ? '' : String(v);
    // Keep "+971 …" and "@handle" as literal text.
    if (v && TEXT_FIELDS[c[0]]) v = "'" + v;
    put(c[1], v);
  });

  var extras = [];
  Object.keys(data).forEach(function (k) {
    if (!known[k]) extras.push(k + '=' + data[k]);
  });
  put('Other', extras.join(' | '));

  sheet.appendRow(row);
}

/**
 * The words of the speaker auto-reply (22 December 2026). It offers no call: nominators
 * expected one with Tal, which is not possible for everyone. `lead` and
 * `after` are lists of paragraphs, each a list of parts: a string, { b: bold text }, or
 * { a: link text, href: address } (links are bold). `callout` is the highlighted
 * line and `button` the one button: the event's Luma page, or its page on the site
 * while it has no Luma registration.
 *
 * Each email gets its own subject (the speaker). With one shared subject, Gmail
 * stacked every reply into a single thread in Guy's and Tal's mailboxes.
 */
function speakerContent(data) {
  var ev = eventFor(data);
  var self = String(data.nominatingSelf) === 'Yes';
  var speaker = String(data.speakerName || '').trim();
  var nomination = !self && speaker ? 'your nomination of ' + speaker : 'your speaker nomination';

  var general = ev.page === SITE + '/events/';
  var button = ev.luma
    ? { text: 'Apply to attend on Luma', href: ev.luma }
    : { text: general ? 'See our 2027 events' : 'See ' + ev.name, href: ev.page };
  var more = ev.luma
    ? ['Event details are on ', { a: 'the ' + ev.name + ' page', href: ev.page }, '.']
    : ['Registration for our events opens on ', { a: 'our Luma calendar', href: LUMA_CALENDAR }, '.'];
  var follow = ['Follow us: '];
  SOCIAL.forEach(function (s, i) {
    if (i) follow.push(' | ');
    follow.push({ a: s[0], href: s[1] });
  });

  return {
    subject: speaker
      ? speaker + ' for the ' + ev.name + ' stage'
      : 'Your speaker nomination for ' + ev.name,
    lead: [
      ['Thank you for ' + nomination + ' for ' + ev.name + ev.on + '. ',
        { b: 'We have received it and will consider it' }, ' as we build the programme.']
    ],
    callout: 'If there is a match with our speaker panels or programme, we will email you a meeting link.',
    button: button,
    after: [more, follow]
  };
}

/**
 * Sends the auto-reply and returns one line for the Chat alert saying what
 * happened. `opts.to` and `opts.cc` are only for testConfirmationEmails().
 *
 * Styled like the sponsorship email, with one highlighted line and one button. No
 * images, banner or boxed footer. Templated, button-heavy mail is what
 * Gmail files as bulk (Tal's copy of a test landed in spam on 28 October).
 */
function sendConfirmation(schema, data, formType, opts) {
  opts = opts || {};
  var to = String(opts.to || (schema.emailField ? data[schema.emailField] || '' : '')).trim();
  if (!to || !isEmail(to)) return 'not sent: no valid email on the form';

  // A made-up address (the 28 October test went to testojd.com, which does not
  // exist) bounces, and bounces count against guy@mnm.live as a sender.
  var domain = to.split('@')[1].toLowerCase();
  if (!hasMailServer(domain)) return 'not sent: ' + domain + ' cannot receive email';

  // Sponsorship / partnership applications have their own confirmation email
  // (2 November 2026): first name only, sent once per applicant and event. Speaker
  // nominations use the email below.
  if (formType === 'Partner application' || formType === 'Partner inquiry') {
    return sendSponsorshipConfirmation(to, schema.nameField ? data[schema.nameField] : '', eventFor(data), opts);
  }

  var raw = schema.nameField ? data[schema.nameField] : '';
  var first = raw ? String(raw).trim().split(/\s+/)[0] : '';
  var greeting = first ? 'Hi ' + first + ',' : 'Hi,';

  // Any other form has no confirmation wording of its own.
  if (formType !== 'Speaker nomination') return 'not sent: no confirmation email for this form';

  var c = speakerContent(data);
  var p = function (inner) { return '<p style="margin:0 0 16px">' + inner + '</p>'; };
  var toHtml = function (parts) {
    return p(parts.map(function (x) {
      if (x.href) return '<a href="' + x.href + '" style="color:#0A1428;font-weight:bold">' + escapeHtml(x.a) + '</a>';
      return x.b ? '<strong>' + escapeHtml(x.b) + '</strong>' : escapeHtml(x);
    }).join(''));
  };
  var toText = function (parts) {
    return parts.map(function (x) { return x.href ? x.a + ' (' + x.href + ')' : x.b || x; }).join('');
  };
  var table = '<table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin:0 0 20px"><tr>';

  var html =
    '<div dir="ltr" style="font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.55;color:#222222;max-width:560px">' +
    p(escapeHtml(greeting)) +
    c.lead.map(toHtml).join('') +
    table + '<td bgcolor="#F8F4EA" style="border-left:4px solid #C9A961;padding:14px 18px;font-family:Arial,Helvetica,sans-serif;' +
    'font-size:16px;line-height:1.5;font-weight:bold;color:#0A1428">' + escapeHtml(c.callout) + '</td></tr></table>' +
    table + '<td bgcolor="#0A1428" style="border-radius:6px">' +
    '<a href="' + c.button.href + '" style="display:inline-block;padding:14px 28px;font-family:Arial,Helvetica,sans-serif;' +
    'font-size:16px;font-weight:bold;color:#ffffff;text-decoration:none;border-radius:6px">' + escapeHtml(c.button.text) + '</a>' +
    '</td></tr></table>' +
    c.after.map(toHtml).join('') +
    '<p style="margin:16px 0 0">Best,<br>' + escapeHtml(SIGNATURE[0]) + '<br>' +
    '<span style="color:#666666">' + SIGNATURE.slice(1).map(escapeHtml).join('<br>') + '<br>' +
    '<a href="' + SITE + '" style="color:#666666">' + SITE.replace('https://', '') + '</a></span></p>' +
    '</div>';

  var text = [greeting].concat(
    c.lead.map(toText), c.callout, c.button.text + ': ' + c.button.href, c.after.map(toText),
    'Best,\n' + SIGNATURE.join('\n') + '\n' + SITE).join('\n\n');

  var cc = opts.cc !== undefined ? opts.cc : CC_EMAIL;
  var mail = { to: to, subject: c.subject, name: SENDER_NAME, body: text, htmlBody: html };
  if (cc) mail.cc = cc;
  MailApp.sendEmail(mail);
  return 'sent to ' + to + (cc ? ', cc ' + cc : '');
}

/** Google Chat alert into the partnerships space. */
function notifyChat(formType, schema, data, reply) {
  var webhookUrl = getChatWebhookUrl();
  if (!webhookUrl) return;

  // The header is what tells the team at a glance which form this was.
  var lines = [(schema.alert || '📝 *New ' + formType + '*') + ' — ' + eventFor(data).name];
  allColumns(schema).forEach(function (c) {
    if (c[0] === 'userAgent' || c[0] === 'pageUrl' || c[0] === 'event') return;
    var v = data[c[0]];
    if (Object.prototype.toString.call(v) === '[object Array]') v = v.join(', ');
    if (v) lines.push(c[1] + ': ' + v);
  });
  if (reply !== undefined) lines.push('Auto-reply: ' + (reply || 'failed, see Executions'));
  lines.push('Sheet: ' + SpreadsheetApp.getActiveSpreadsheet().getUrl());

  var res = UrlFetchApp.fetch(webhookUrl, {
    method: 'post',
    contentType: 'application/json; charset=UTF-8',
    payload: JSON.stringify({ text: lines.join('\n') }),
    muteHttpExceptions: true
  });
  // muteHttpExceptions stops a bad reply from throwing, which is what made a
  // rejected webhook look exactly like a working one. Throw it on purpose so
  // step() records it.
  var code = res.getResponseCode();
  if (code < 200 || code >= 300) {
    throw new Error('Chat responded ' + code + ': ' + res.getContentText().substring(0, 300));
  }
}

function notifyTeamEmail(formType, data) {
  if (!NOTIFY_EMAIL) return;
  var lines = Object.keys(data).map(function (k) { return k + ': ' + data[k]; });
  MailApp.sendEmail({
    to: NOTIFY_EMAIL,
    subject: 'New ' + formType + ' — ' + eventFor(data).name,
    body: lines.join('\n')
  });
}

/**
 * Run this once from the editor (select it, press Run) after setting the
 * script property: it posts a single test line into the Chat space, so you know
 * the webhook works before a real partner is the first to find out it does not.
 */
function testChatWebhook() {
  // A URL pasted into the constant above is copied into Script Properties, so a
  // later paste of the blank repo copy keeps Chat alerts working.
  if (CHAT_WEBHOOK_URL) {
    PropertiesService.getScriptProperties().setProperty('CHAT_WEBHOOK_URL', CHAT_WEBHOOK_URL);
  }
  var webhookUrl = getChatWebhookUrl();
  if (!webhookUrl) throw new Error('CHAT_WEBHOOK_URL is not set in Script Properties.');
  var res = UrlFetchApp.fetch(webhookUrl, {
    method: 'post',
    contentType: 'application/json; charset=UTF-8',
    payload: JSON.stringify({ text: '✅ ' + SERIES_NAME + ' partnership intake is connected.' }),
    muteHttpExceptions: true
  });
  console.log('Chat responded ' + res.getResponseCode() + ': ' + res.getContentText());
}

/**
 * Whether a domain can receive email, asked of Google's public DNS. Only a
 * clear "no" stops the reply: if the lookup itself fails, the email still goes.
 */
function hasMailServer(domain) {
  try {
    var ask = function (type) {
      var res = UrlFetchApp.fetch(
        'https://dns.google/resolve?name=' + encodeURIComponent(domain) + '&type=' + type,
        { muteHttpExceptions: true });
      return res.getResponseCode() === 200 ? JSON.parse(res.getContentText()) : null;
    };
    var mx = ask('MX');
    if (!mx) return true;
    if (mx.Status === 3) return false; // the domain does not exist
    if ((mx.Answer || []).some(function (a) { return a.type === 15; })) return true;
    var a = ask('A'); // no MX record: mail falls back to the A record
    return !a || (a.Answer || []).length > 0;
  } catch (dnsErr) {
    return true;
  }
}

/**
 * Run from the editor (select it, press Run) to see the auto-replies the way a
 * partner does. Sends the partner and speaker versions to TEST_TO only, with no
 * CC to Tal, and logs whether a fake domain would be skipped.
 */
function testConfirmationEmails() {
  var partner = sendConfirmation(SCHEMAS['Partner application'],
    { contactName: 'Test Partner', companyName: 'Test Co', events: 'Agentic Finance Hong Kong' }, 'Partner application',
    { to: TEST_TO, cc: '' });
  var speaker = sendConfirmation(SCHEMAS['Speaker nomination'],
    { nominatorName: 'Test Nominator', nominatingSelf: 'No', speakerName: 'Test Speaker', events: 'Agentic Finance Dubai' },
    'Speaker nomination', { to: TEST_TO, cc: '' });
  var fake = sendConfirmation(SCHEMAS['Partner application'],
    { contactName: 'Fake', companyName: 'Fake Co', email: 'tesring@testojd.com' }, 'Partner application',
    { cc: '' });
  console.log('Partner: ' + partner + ' | Speaker: ' + speaker + ' | Fake domain: ' + fake);
}

/**
 * Confirmation sent after a sponsorship / partnership application
 * (Partner application and Partner inquiry forms), 2 November 2026.
 * The first name ("Hi there," when there is none) and the event change; the rest is
 * fixed. Each applicant gets it once per event: after a successful send the address
 * and event are remembered in Script Properties (as a hash), so a double click or a
 * resubmission does not send a second copy. Speaker nominations do not use this.
 */
var SPONSOR_SUBJECT = 'Thank You for Your Sponsorship Interest | ';

function sponsorFirstName(raw) {
  var first = raw ? String(raw).trim().split(/\s+/)[0] : '';
  if (!first || first.indexOf('@') !== -1 || /[<>\/\\]/.test(first)) return '';
  return first;
}

function sponsorDedupeKey(to, eventName) {
  var bytes = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, String(to).trim().toLowerCase() + '|' + eventName);
  var hex = bytes.map(function (b) { return ('0' + (b & 0xff).toString(16)).slice(-2); }).join('');
  return 'sponsorship_confirmed_' + hex.slice(0, 32);
}

function sendSponsorshipConfirmation(to, rawName, ev, opts) {
  opts = opts || {};
  // Samples sent with opts.to (the test functions) skip the once-only check,
  // unless a test asks for it with opts.testDedupe.
  var useDedupe = !opts.to || Boolean(opts.testDedupe);
  var props = PropertiesService.getScriptProperties();
  var key = sponsorDedupeKey(to, ev.name);
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    if (useDedupe && props.getProperty(key)) {
      return 'not sent: ' + to + ' already received this confirmation for ' + ev.name;
    }

    var greeting = 'Hi ' + (sponsorFirstName(rawName) || 'there') + ',';
    var para1 = 'Thank you for your interest in partnering with ' + ev.name + ev.on + ev.during + '.';
    var para2 = "It's a curated, institutional room: decision-makers from banks, exchanges, payment networks, funds and regulators, each reviewed on the way in. Partnerships range from stage time and brand presence to an on-site activation, built around your goals.";
    var para3 = 'The next step is a 20-minute call with Tal Mor, our founder, to find the right fit:';
    var para4 = 'Partner places are limited, so the earlier we speak, the more options are open.';
    var cta = 'Book a call with Tal';

    var p = function (inner) { return '<p style="margin:0 0 16px">' + inner + '</p>'; };
    var html =
      '<div dir="ltr" style="font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.55;color:#222222;max-width:560px">' +
      p(escapeHtml(greeting)) + p(escapeHtml(para1)) + p(escapeHtml(para2)) + p(escapeHtml(para3)) +
      '<table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin:0 0 20px"><tr>' +
      '<td bgcolor="#0A1428" style="border-radius:6px">' +
      '<a href="' + BOOKING_URL + '" style="display:inline-block;padding:14px 28px;font-family:Arial,Helvetica,sans-serif;' +
      'font-size:16px;font-weight:bold;color:#ffffff;text-decoration:none;border-radius:6px">' + escapeHtml(cta) + '</a>' +
      '</td></tr></table>' +
      p(escapeHtml(para4)) +
      '<p style="margin:16px 0 0">Best,<br>' + escapeHtml(SIGNATURE[0]) + '<br>' +
      '<span style="color:#666666">' + SIGNATURE.slice(1).map(escapeHtml).join('<br>') + '</span></p>' +
      '</div>';
    var text = [greeting, para1, para2, para3, cta + ': ' + BOOKING_URL, para4,
      'Best,\n' + SIGNATURE.join('\n')].join('\n\n');

    var cc = opts.cc !== undefined ? opts.cc : CC_EMAIL;
    var mail = { to: to, subject: SPONSOR_SUBJECT + ev.name, name: SENDER_NAME, body: text, htmlBody: html };
    if (cc) mail.cc = cc;
    MailApp.sendEmail(mail);
    if (useDedupe) props.setProperty(key, new Date().toISOString());
    return 'sent to ' + to + (cc ? ', cc ' + cc : '');
  } finally {
    lock.releaseLock();
  }
}

/**
 * Run from the editor to check the sponsorship confirmation. Sends two samples
 * to TEST_TO only (no CC to Tal): one with a first name, one without (the
 * "Hi there," greeting, which also exercises the once-only check: the second
 * attempt must report "not sent"). Cleans up its own once-only marker.
 */
function testSponsorshipConfirmation() {
  var schema = SCHEMAS['Partner application'];
  var named = sendConfirmation(schema, { contactName: 'Test Partner', companyName: 'Test Co', events: 'Agentic Finance Hong Kong' },
    'Partner application', { to: TEST_TO, cc: '' });
  var props = PropertiesService.getScriptProperties();
  var data = { contactName: '', companyName: 'Test Co', email: TEST_TO, events: 'Agentic Finance Hong Kong' };
  props.deleteProperty(sponsorDedupeKey(TEST_TO, eventFor(data).name));
  var first = sendConfirmation(schema, data, 'Partner application', { cc: '', testDedupe: true });
  var second = sendConfirmation(schema, data, 'Partner application', { cc: '', testDedupe: true });
  props.deleteProperty(sponsorDedupeKey(TEST_TO, eventFor(data).name));
  console.log('Named: ' + named + ' | No name, 1st: ' + first + ' | No name, 2nd: ' + second);
}

function isEmail(v) {
  return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(String(v).trim());
}

function escapeHtml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}
