/* ==========================================================================
   SITE CONFIG — edit this file to update the site. Nothing else required.
   Everything a non-developer is likely to change lives here or in index.html.
   ========================================================================== */

window.WEDDING_CONFIG = {
  // ---- The couple -------------------------------------------------------
  partnerOne: "Leo",
  partnerTwo: "Yoonsun",

  // ---- The date ---------------------------------------------------------
  // ISO 8601 with timezone offset. April 15, 2027 is a Thursday.
  // -04:00 is Eastern Daylight Time, which Virginia observes in April.
  // Set this to the actual ceremony start time once it is locked in.
  ceremonyStart: "2027-04-15T16:30:00-04:00",
  receptionEnd: "2027-04-15T22:30:00-04:00",

  // ---- RSVP -------------------------------------------------------------
  // The address of your Google Form, and NOTHING else.
  //
  // Google's embed tab hands you a whole block of HTML that looks like this:
  //
  //   <iframe src="https://docs.google.com/forms/d/e/ABC.../viewform?embedded=true"
  //           width="640" height="853" frameborder="0">Loading…</iframe>
  //
  // Do not paste that. Take only the address between the quotes after src=,
  // and nothing outside them — no <iframe, no width, no </iframe>. The rest of
  // that HTML is already built into the page.
  //
  //   RIGHT: "https://docs.google.com/forms/d/e/ABC.../viewform?embedded=true"
  //   WRONG: "<iframe src="https://..." width="640"></iframe>"
  //
  // The wrong version also breaks this file outright: its quotes close this
  // string early, which is a syntax error, and a syntax error here stops the
  // whole file loading — taking the countdown down with it.
  rsvpFormUrl: "https://docs.google.com/forms/d/e/1FAIpQLSePlNg1BRF5POfW7--i5_k4iAJMByk1mj0IlHlOl_PdUA17jw/viewform?embedded=true",

  // Deadline shown on the RSVP page and in the FAQ.
  rsvpDeadline: "2027-02-15T23:59:00-05:00",
  rsvpDeadlineLabel: "February 15, 2027",

  // ---- The RSVP form on our own page (rsvp.html) -------------------------
  // Guests fill in a form styled like the rest of the site; it posts to the
  // Google Form above, so answers still land in the same spreadsheet.
  //
  // Google identifies each question by a number like entry.1234567890. To
  // find yours: open the form, click the three dots, "Get pre-filled link",
  // type a throwaway answer into every question, press "Get link", copy it,
  // and read the entry numbers out of it.
  //
  // While these are blank, rsvp.html says the form is not ready yet and
  // offers the Google Form as a fallback, so the page is never broken.
  rsvpForm: {
    entries: {
      name:      "entry.1970233859",  // Your full name
      email:     "entry.1989508418",  // Email address
      // This one is the question titled "Phone number" on the Google Form.
      // The site has no phone field and sends the party size here instead,
      // which is why that column in the spreadsheet fills up with numbers
      // and names. The id is right; it is the question's TITLE that is
      // wrong. Rename it in the Google Form to "How many of you are coming,
      // and who?" and the spreadsheet reads correctly — no change here.
      party:     "entry.963267807",
      attending: "entry.778911414",   // Will you attend?
      dietary:   "entry.1517357264",  // Dietary restrictions

      // Phone number, asked only of guests who accept.
      //
      // BLANK ON PURPOSE. Once the question above is renamed to the party
      // question, the form has nowhere left to put a phone number, so the
      // field stays hidden on rsvp.html until you add a new question:
      //
      //   1. In the Google Form, add a Short answer question titled
      //      "Phone number". Add it at the END, after the others.
      //   2. Three dots, "Get pre-filled link", type anything in every
      //      question, "Get link", and copy the link it gives you.
      //   3. In that link find the entry number sitting next to what you
      //      typed for the phone question, and paste it between the quotes
      //      below — "entry.123456789", the number ALONE, nothing else.
      //
      // A new question adds a new column at the far right of the sheet.
      phone:     "",
      meal:      "",                  // no such question on the form
      song:      "",
      note:      "",
    },

    // These must match the options in your Google Form EXACTLY, character for
    // character. Google silently records a blank when a choice does not match.
    attendingYes: "Yes",
    attendingNo: "No",
    meals: [],

    // The form has one question for the party, but asking for a number and a
    // list of names separately is easier to answer than one box doing both.
    // The two inputs are joined before sending — "3 — Amy Chen, Ben Ortiz" —
    // so the spreadsheet keeps both in that single column, and the dashboard
    // still reads the leading number as the seat count.
    askPartyNames: true,
  },

  // ---- Contact ----------------------------------------------------------
  contactEmail: "kyuminleolee@gmail.com",

  // ---- Honeymoon fund ---------------------------------------------------
  // Leave `venmo` blank and the section shows a quiet "details coming soon"
  // note instead of a dead button. Fill it in and a button appears.
  //
  // Between the quotes goes the address ALONE. Not the field name, not a
  // comma, not any quotes of its own — those are already here. What you type
  // should look like exactly one of these two lines, and nothing more:
  //
  //   https://venmo.com/u/your-username
  //   @your-username
  //
  // Venmo profiles are public. Anyone with the link can see your name, photo,
  // and any payments you have not marked private — worth checking your privacy
  // settings before this goes on a page you send to sixty people.
  honeymoon: {
    venmo: "https://account.venmo.com/u/leo_lee",
    // Optional second option, if you would rather give guests a choice.
    // Same rules: blank means it does not appear at all.
    otherLabel: "",
    otherUrl: "",
  },

  // ---- Venue ------------------------------------------------------------
  venue: {
    name: "Sweeney Barn",
    street: "9310 Discovery Blvd",
    city: "Manassas",
    state: "VA",
    zip: "20109",
    phone: "(703) 282-3033",
    website: "https://sweeneybarn.com/",
  },
};
