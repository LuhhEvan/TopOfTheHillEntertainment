const EVENT = {
  id: "right-my-wrongs",
  name: "Right My Wrongs",
  script: "R&B Night",
  tagline: "Don't blame the liquor",
  dateLabel: "Saturday, January 23",
  dateShort: "01.23",
  time: "10–2",
  kind: "R&B night",
  presents: "TOTH presents",
  blurb:
    "An R&B room from 10 to 2. Slow records, vocals up front, and a list that gets in before the floor fills.",
  poster: "images/right-my-wrongs.jpg",
  lineup: [
    { time: "10:00", act: "Doors", note: "List starts. The room is still low." },
    { time: "11:00", act: "R&B all night", note: "Vocals up, tempo stays down." },
    { time: "2:00", act: "Out", note: "Don't blame the liquor." },
  ],
};

const OFFERS = [
  {
    title: "The night",
    copy: "We promote the party and stay in the room until the lights come up.",
  },
  {
    title: "The list",
    copy: "Posters, the guest list, and a crowd that fits the party.",
  },
  {
    title: "Your date",
    copy: "Private parties and brand rooms, run by the same crew.",
  },
];

const PHONE = "404-977-9856";
const PHONE_HREF = "tel:+14049779856";
const EMAIL_ADDRESS = "topofthehill.ent1@gmail.com";
const INSTAGRAM = "https://www.instagram.com/toth.ent/";
const INSTAGRAM_HANDLE = "@toth.ent";
const TIKTOK = "https://www.tiktok.com/@topofthehill55";
const TIKTOK_TITLE = "@toth.ent";
const TICKETS = "https://posh.vip/e/top-of-the-hill-presents-right-my-wrongs-rnb-night";
const BOOK_TYPES = ["Club night", "Private party", "Brand event"];
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const state = {
  nightOpen: false,
  menuOpen: false,
  rsvp: null,
  booking: null,
  rsvpError: "",
  bookError: "",
  draft: { name: "", email: "", guests: 1 },
  book: {
    name: "",
    email: "",
    date: "",
    city: "",
    type: BOOK_TYPES[0],
    guests: "80",
    note: "",
  },
};

const app = document.querySelector("#app");

function esc(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function scrollToId(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function render() {
  const focusId = document.activeElement?.id;
  const cursor = document.activeElement?.selectionStart;

  app.innerHTML = `
    <header class="header">
      <a class="brand" href="#top" data-action="home">
        <img src="images/logo.png" alt="Top of the Hill Entertainment" />
      </a>
      <button class="menu-toggle" type="button" aria-expanded="${state.menuOpen}" aria-controls="site-nav" data-action="menu">
        ${state.menuOpen ? "Close" : "Menu"}
      </button>
      <nav id="site-nav" class="${state.menuOpen ? "nav open" : "nav"}">
        <a href="index.html">Overview</a>
        <a href="right-my-wrongs.html">Right My Wrongs</a>
        <a href="media.html">The parties</a>
        <a href="company.html">The company</a>
        <a href="book.html">Book the crew</a>
        <button type="button" data-action="jump" data-target="contact">Contact</button>
        <a href="social.html">Social media</a>
      </nav>
    </header>
    <main id="top">
      <section class="night" id="night">
        ${nightTeaser()}
      </section>
      <section class="contact" id="contact">
        <div>
          <p class="kicker green">Contact</p>
          <h2>Reach the crew.</h2>
        </div>
        <div class="contact-links">
          <a href="${PHONE_HREF}">
            <span>Phone</span>
            ${esc(PHONE)}
          </a>
          <a href="mailto:${esc(EMAIL_ADDRESS)}">
            <span>Email</span>
            ${esc(EMAIL_ADDRESS)}
          </a>
        </div>
      </section>
    </main>
    <footer class="footer">
      <img src="images/logo.png" alt="" />
      <a href="${PHONE_HREF}">${esc(PHONE)}</a>
      <a href="mailto:${esc(EMAIL_ADDRESS)}">${esc(EMAIL_ADDRESS)}</a>
      <a href="${INSTAGRAM}" target="_blank" rel="noopener noreferrer">${esc(INSTAGRAM_HANDLE)}</a>
      <a href="${TIKTOK}" target="_blank" rel="noopener noreferrer">${esc(TIKTOK_TITLE)}</a>
    </footer>
  `;

  if (focusId) {
    const field = document.getElementById(focusId);
    if (field) {
      field.focus();
      if (typeof cursor === "number" && field.setSelectionRange) {
        field.setSelectionRange(cursor, cursor);
      }
    }
  }
}

function nightTeaser() {
  return `
    <div class="night-teaser">
      <div>
        <p class="kicker">Next party</p>
        <h2><a href="right-my-wrongs.html">${esc(EVENT.name)}</a></h2>
        <p class="script dark">${esc(EVENT.script)}</p>
        <p class="lede dark">${esc(EVENT.blurb)}</p>
        <div class="hero-actions">
          <a class="solid" href="${TICKETS}" target="_blank" rel="noopener noreferrer">Get tickets</a>
          <a class="text-link" href="right-my-wrongs.html">Open the party page</a>
        </div>
      </div>
    </div>
  `;
}

function bookForm() {
  const book = state.book;
  return `
    <form class="book-form" data-form="book">
      <label>
        Name
        <input id="book-name" value="${esc(book.name)}" autocomplete="name" />
      </label>
      <label>
        Email
        <input id="book-email" type="email" value="${esc(book.email)}" autocomplete="email" />
      </label>
      <div class="split">
        <label>
          Date
          <input id="book-date" type="date" min="2026-12-11" value="${esc(book.date)}" />
        </label>
        <label>
          City
          <input id="book-city" value="${esc(book.city)}" />
        </label>
      </div>
      <fieldset>
        <legend>Kind of night</legend>
        <div class="chips">
          ${BOOK_TYPES.map(
            (type) => `
              <label class="${book.type === type ? "chip on" : "chip"}">
                <input type="radio" name="type" value="${esc(type)}" ${book.type === type ? "checked" : ""} />
                ${esc(type)}
              </label>`,
          ).join("")}
        </div>
      </fieldset>
      <label>
        About how many guests
        <input id="book-guests" inputmode="numeric" value="${esc(book.guests)}" />
      </label>
      <label>
        Anything we should know
        <textarea id="book-note" rows="3">${esc(book.note)}</textarea>
      </label>
      ${state.bookError ? `<p class="form-error" role="alert">${esc(state.bookError)}</p>` : ""}
      <button class="solid" type="submit">Send the request</button>
    </form>
  `;
}

function bookingConfirm() {
  const booking = state.booking;
  return `
    <div class="confirm" role="status">
      <p class="kicker green">Request saved</p>
      <h3>${esc(booking.type)} in ${esc(booking.city)}</h3>
      <p>
        ${esc(booking.name)}, we have ${esc(booking.date)} for about ${esc(booking.guests)} guests.
        This stays in the browser for now. Nothing was sent.
      </p>
      <button type="button" class="ghost" data-action="reset-book">Send another</button>
    </div>
  `;
}

app.addEventListener("click", (event) => {
  const link = event.target.closest("a[href]");
  if (link && link.dataset.action !== "home") return;

  const target = event.target.closest("[data-action]");
  if (!target || !app.contains(target)) return;
  const action = target.dataset.action;

  if (action === "home") {
    event.preventDefault();
    state.nightOpen = false;
    state.menuOpen = false;
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (action === "menu") {
    state.menuOpen = !state.menuOpen;
    render();
  }

  if (action === "jump") {
    state.menuOpen = false;
    render();
    scrollToId(target.dataset.target);
  }

  if (action === "reset-book") {
    state.booking = null;
    render();
    scrollToId("book");
  }
});

app.addEventListener("input", (event) => {
  const field = event.target;
  const bookMap = {
    "book-name": "name",
    "book-email": "email",
    "book-date": "date",
    "book-city": "city",
    "book-guests": "guests",
    "book-note": "note",
  };
  if (bookMap[field.id]) state.book[bookMap[field.id]] = field.value;
});

app.addEventListener("change", (event) => {
  if (event.target.name === "type") {
    state.book.type = event.target.value;
    render();
  }
});

app.addEventListener("submit", (event) => {
  const form = event.target;
  if (!(form instanceof HTMLFormElement)) return;
  event.preventDefault();

  if (form.dataset.form === "book") {
    const book = state.book;
    if (!book.name.trim() || !book.city.trim() || !book.date) {
      state.bookError = "Name, city, and date are required.";
      render();
      scrollToId("book");
      return;
    }
    if (!EMAIL.test(book.email.trim())) {
      state.bookError = "Add an email we can reply to.";
      render();
      scrollToId("book");
      return;
    }
    const guests = Number(book.guests);
    if (!Number.isFinite(guests) || guests < 1) {
      state.bookError = "Guest count needs to be at least 1.";
      render();
      scrollToId("book");
      return;
    }
    state.bookError = "";
    state.booking = {
      name: book.name.trim(),
      email: book.email.trim(),
      date: book.date,
      city: book.city.trim(),
      type: book.type,
      guests,
      note: book.note.trim(),
    };
    render();
    scrollToId("book");
  }
});

render();
