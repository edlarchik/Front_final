const featured = {
  id: "44days",
  title: "44 Days",
  genre: "Historical drama, war",
  duration: 112,
  age: "16+",
  desc: "A historical war drama about the 44-day Patriotic War of autumn 2020, when Azerbaijan liberated its territories in Karabakh. The film follows the soldiers at the front and the families waiting for them at home.",
  sessions: [
    { time: "10:30", format: "2D" },
    { time: "14:00", format: "2D" },
    { time: "18:30", format: "2D" },
    { time: "21:00", format: "VIP" }
  ]
};

const films = [
  {
    id: "dune3",
    title: "Dune: Part Three",
    genre: "Sci-fi, adventure",
    duration: 155,
    age: "12+",
    poster: "film1.jpg", // Dune: Part Three
    desc: "Years after taking the throne, Paul Atreides faces a galaxy engulfed in the holy war fought in his name. Old allies turn against him, and a new conspiracy gathers around the Emperor.",
    sessions: [
      { time: "10:30", format: "2D" },
      { time: "13:15", format: "3D" },
      { time: "16:40", format: "4DX" },
      { time: "21:30", format: "VIP" }
    ]
  },
  {
    id: "odyssey",
    title: "The Odyssey",
    genre: "Epic, adventure",
    duration: 165,
    age: "12+",
    poster: "film2.jpg", // The Odyssey
    desc: "After the fall of Troy, the king of Ithaca spends ten years trying to reach his home. Storms, monsters and angry gods stand between him and the family waiting for his return.",
    sessions: [
      { time: "11:00", format: "2D" },
      { time: "14:30", format: "3D" },
      { time: "18:00", format: "4DX" },
      { time: "21:45", format: "VIP" }
    ]
  },
  {
    id: "doomsday",
    title: "Avengers: Doomsday",
    genre: "Action, sci-fi",
    duration: 150,
    age: "12+",
    poster: "film3.jpg", // Avengers: Doomsday
    desc: "Earth's remaining heroes unite against Victor von Doom, a threat that reaches across the multiverse. To stop him, they have to trust allies they have never fought beside.",
    sessions: [
      { time: "10:15", format: "2D" },
      { time: "15:00", format: "3D" },
      { time: "19:15", format: "4DX" },
      { time: "22:15", format: "2D" }
    ]
  },
  {
    id: "brandnewday",
    title: "Spider-Man: Brand New Day",
    genre: "Action, adventure",
    duration: 130,
    age: "12+",
    poster: "film4.jpg", // Spider-Man: Brand New Day
    desc: "Peter Parker is back on the rooftops of New York, working alone and keeping his identity from everyone he knows. A new street-level threat forces him to rely on his wits rather than on help.",
    sessions: [
      { time: "11:30", format: "2D" },
      { time: "14:00", format: "2D" },
      { time: "17:30", format: "3D" },
      { time: "20:45", format: "4DX" }
    ]
  },
  {
    id: "mandalorian",
    title: "The Mandalorian and Grogu",
    genre: "Sci-fi, adventure",
    duration: 130,
    age: "12+",
    poster: "film5.jpg", // The Mandalorian and Grogu
    desc: "Bounty hunter Din Djarin and the young Grogu take on dangerous missions for the New Republic. Their bond is tested as the remnants of the Empire close in.",
    sessions: [
      { time: "10:45", format: "2D" },
      { time: "13:45", format: "3D" },
      { time: "17:00", format: "4DX" },
      { time: "20:30", format: "VIP" }
    ]
  },
  {
    id: "hailmary",
    title: "Project Hail Mary",
    genre: "Sci-fi, drama",
    duration: 140,
    age: "12+",
    poster: "film6.jpg", // Project Hail Mary
    desc: "Science teacher Ryland Grace wakes up alone on a spacecraft with no memory of how he got there. He soon learns that the mission is humanity's last chance, and that he is not the only one out there.",
    sessions: [
      { time: "11:15", format: "2D" },
      { time: "15:30", format: "2D" },
      { time: "18:45", format: "3D" },
      { time: "22:00", format: "VIP" }
    ]
  }
];

const halls = {
  "2D": { name: "Standard 2D Hall", price: 8, rows: 8, seats: 12, aisleAfter: 0, group: 0 },
  "3D": { name: "3D Hall", price: 12, rows: 9, seats: 14, aisleAfter: 7, group: 0 },
  "4DX": { name: "4DX Hall", price: 18, rows: 6, seats: 8, aisleAfter: 0, group: 2 },
  "VIP": { name: "VIP Hall", price: 50, rows: 5, seats: 6, aisleAfter: 0, group: 0 }
};

const documents = {
  terms: {
    title: "Terms of Use",
    sections: [
      ["1. General provisions", "These terms govern the use of the Absolute Cinema website and its online ticket booking service. By placing a booking, the user confirms that they have read these terms and accept them."],
      ["2. Booking procedure", "The user selects a film, a showtime and seats on the hall map, then enters contact details and confirms payment. A booking is complete once an electronic ticket code has been issued. The code is shown to the usher at the hall entrance."],
      ["3. Prices", "All prices are listed in Azerbaijani manats (AZN). Every seat within one hall costs the same, and the price depends only on the type of hall: 8 AZN in the Standard 2D Hall, 12 AZN in the 3D Hall, 18 AZN in the 4DX Hall and 50 AZN in the VIP Hall. The price does not change until checkout is complete."],
      ["4. User responsibility", "The user is responsible for the accuracy of the data provided and for compliance with the age rating of the film. The cinema may refuse entry if the viewer's age does not match the rating of the screening."],
      ["5. Changes", "The cinema may change the schedule and these terms. If a screening is moved or cancelled through the cinema's fault, the full price of the tickets is refunded to the user."]
    ]
  },
  privacy: {
    title: "Privacy Policy",
    sections: [
      ["1. What data we collect", "When you buy tickets, we ask for your name and contact details: an email address or a phone number. Payment card details are not stored on the website."],
      ["2. Why we need it", "Your data is used to issue the electronic ticket code, to contact you if the schedule changes and to process refunds. Marketing messages are sent only with your separate consent."],
      ["3. Storage and protection", "Data is kept only as long as needed to fulfil the order and to meet accounting requirements. Access is limited to staff who need it to do their work."],
      ["4. Sharing with third parties", "We do not sell or pass your data to third parties, except where the law of the Republic of Azerbaijan requires it."],
      ["5. Your rights", "You can request a copy of your data, correct it or ask for its deletion by writing to info@absolute-cinema.az."]
    ]
  },
  refund: {
    title: "Ticket Refund Policy",
    sections: [
      ["1. Refund deadline", "A ticket can be returned no later than 2 hours before the showtime. After that, a refund is not possible."],
      ["2. Refund amount", "If the ticket is returned on time, its full price is refunded by the same method that was used for payment. The time it takes for funds to arrive depends on the bank and is usually 3 to 10 business days."],
      ["3. How to request a refund", "Call +994 12 000 00 00 or write to info@absolute-cinema.az, stating the ticket code and the name used for the booking."],
      ["4. Cancelled screenings", "If a screening is cancelled or moved by the cinema, the full price is refunded regardless of the deadline. We will notify you using the contact details given at purchase."],
      ["5. All hall types", "The refund rules are the same for the Standard 2D, 3D, 4DX and VIP halls. Tickets for screenings that have already taken place are not refundable."]
    ]
  },
  offer: {
    title: "Public Offer",
    sections: [
      ["1. Subject of the offer", "Absolute Cinema offers any legally capable person the chance to buy a cinema ticket on the terms described in this document. Placing a booking on the website means full acceptance of these terms."],
      ["2. Price and payment", "The ticket price is shown in manats (AZN) next to the hall map and is the same for every seat in the hall: 8 AZN for the Standard 2D Hall, 12 AZN for the 3D Hall, 18 AZN for the 4DX Hall and 50 AZN for the VIP Hall."],
      ["3. Ticket issue", "After payment, the buyer receives an electronic code. It replaces a paper ticket and is valid only for the selected screening and seats."],
      ["4. Rights and obligations", "The cinema undertakes to provide a seat at the screening. The buyer undertakes to arrive on time and follow the visitor rules. The code may be passed to another person."],
      ["5. Details", "Absolute Cinema, 42 Nizami Street, Baku. Phone: +994 12 000 00 00. Email: info@absolute-cinema.az."]
    ]
  }
};

const PERIOD_NAMES = { morning: "Morning shows (before 12:00)", day: "Afternoon shows", evening: "Evening shows" };

const state = { format: "all", query: "", session: null, cart: [], booked: {}, lastCode: "" };

const $ = (selector) => document.querySelector(selector);

const filmsEl = $("#films");
const filmsEmpty = $("#filmsEmpty");
const hallEmpty = $("#hallEmpty");
const hallContent = $("#hallContent");
const seatMap = $("#seatMap");
const legendEl = $("#legend");
const cartList = $("#cartList");
const cartEmpty = $("#cartEmpty");
const cartTotal = $("#cartTotal");
const payBtn = $("#payBtn");
const checkoutModal = $("#checkoutModal");
const legalModal = $("#legalModal");
const payForm = $("#payForm");

function getPeriod(time) {
  const hour = parseInt(time, 10);
  if (hour < 12) return "morning";
  if (hour < 18) return "day";
  return "evening";
}

function getHall() {
  return halls[state.session.format];
}

function getSessionKey(session) {
  return `${session.filmId}|${session.time}|${session.format}`;
}

function hashString(text) {
  let hash = 0;
  for (let i = 0; i < text.length; i++) {
    hash = (hash * 31 + text.charCodeAt(i)) % 100003;
  }
  return hash;
}

function isTaken(rowIndex, number) {
  const key = getSessionKey(state.session);
  const booked = state.booked[key];
  if (booked && booked.has(`${rowIndex}-${number}`)) return true;
  return (hashString(key) + rowIndex * 7 + number * 13) % 5 === 0;
}

function getFilm(id) {
  return [featured, ...films].find((film) => film.id === id);
}

function getFilmFormats(film) {
  return Object.keys(halls).filter((format) => film.sessions.some((s) => s.format === format));
}

function renderFilms() {
  const query = state.query.trim().toLowerCase();
  const visible = films.filter((film) => {
    const matchFormat = state.format === "all" || film.sessions.some((s) => s.format === state.format);
    const matchQuery = film.title.toLowerCase().includes(query);
    return matchFormat && matchQuery;
  });

  filmsEl.innerHTML = visible.map(renderFilmCard).join("");
  filmsEmpty.hidden = visible.length > 0;
}

function renderFilmCard(film) {
  const sessions = film.sessions.filter((s) => state.format === "all" || s.format === state.format);
  const badges = getFilmFormats(film).map((f) => `<span class="badge">${f}</span>`).join("");
  const groups = ["morning", "day", "evening"].map((period) => {
    const items = sessions.filter((s) => getPeriod(s.time) === period);
    if (!items.length) return "";
    const buttons = items.map((s) => {
      const active = state.session && state.session.filmId === film.id && state.session.time === s.time && state.session.format === s.format;
      return `<button class="session-btn${active ? " active" : ""}" data-film="${film.id}" data-time="${s.time}" data-format="${s.format}">${s.time} - ${s.format}</button>`;
    }).join("");
    return `<div class="session-group"><span class="session-label">${PERIOD_NAMES[period]}</span>${buttons}</div>`;
  }).join("");

  return `
    <article class="film">
      <div class="poster"><img src="${film.poster}" alt="Poster of ${film.title}" loading="lazy"></div>
      <div class="film-body">
        <h3>${film.title}</h3>
        <div class="badges">${badges}<span class="badge badge-age">${film.age}</span></div>
        <p class="film-meta">${film.genre}. ${film.duration} min.</p>
        <p class="film-desc">${film.desc}</p>
        <div class="sessions">${groups}</div>
      </div>
    </article>`;
}

function renderRow(hall, rowIndex) {
  const seats = [];
  for (let n = 1; n <= hall.seats; n++) {
    const taken = isTaken(rowIndex, n);
    const selected = state.cart.includes(`${rowIndex}-${n}`);
    const classes = ["seat"];
    if (taken) classes.push("taken");
    if (selected) classes.push("selected");
    if (hall.aisleAfter && n === hall.aisleAfter) classes.push("aisle");
    const label = String.fromCharCode(65 + rowIndex);
    seats.push(`<button class="${classes.join(" ")}" data-row="${rowIndex}" data-number="${n}" ${taken ? "disabled" : ""} aria-pressed="${selected}" aria-label="Row ${label}, seat ${n}, ${hall.price} AZN">${n}</button>`);
  }

  let content = seats.join("");
  if (hall.group) {
    const pairs = [];
    for (let i = 0; i < seats.length; i += hall.group) {
      pairs.push(`<span class="pair">${seats.slice(i, i + hall.group).join("")}</span>`);
    }
    content = pairs.join("");
  }

  const rowLabel = String.fromCharCode(65 + rowIndex);
  return `<div class="row"><span class="row-label">${rowLabel}</span>${content}<span class="row-label">${rowLabel}</span></div>`;
}

function renderHall() {
  if (!state.session) {
    hallEmpty.hidden = false;
    hallContent.hidden = true;
    return;
  }

  const { filmId, time, format } = state.session;
  const film = getFilm(filmId);
  const hall = getHall();
  hallEmpty.hidden = true;
  hallContent.hidden = false;

  $("#hallTitle").textContent = film.title;
  $("#hallMeta").textContent = `${time} showtime, ${film.duration} min, ${film.age}. ${hall.rows} rows, ${hall.rows * hall.seats} seats.`;
  $("#hallBadge").textContent = `${hall.name} - ${hall.price} AZN / ticket`;

  $("#sessionPicker").innerHTML = `<span class="session-label">Showtimes for this film</span>` + film.sessions.map((s) => {
    const active = s.time === time && s.format === format;
    return `<button class="session-btn${active ? " active" : ""}" data-time="${s.time}" data-format="${s.format}">${s.time} - ${s.format}</button>`;
  }).join("");

  legendEl.innerHTML = `
    <li><span class="swatch available"></span>Available</li>
    <li><span class="swatch selected"></span>Selected</li>
    <li><span class="swatch taken"></span>Occupied</li>`;

  seatMap.dataset.hall = format;
  seatMap.innerHTML = Array.from({ length: hall.rows }, (_, r) => renderRow(hall, r)).join("");

  renderCart();
}

function parseSeat(key) {
  const [r, n] = key.split("-").map(Number);
  return { r, n };
}

function sortSeats(keys) {
  return [...keys].sort((a, b) => {
    const x = parseSeat(a);
    const y = parseSeat(b);
    return x.r - y.r || x.n - y.n;
  });
}

function getCartTotal() {
  return state.cart.length * getHall().price;
}

function renderCart() {
  const { filmId, time } = state.session;
  const film = getFilm(filmId);
  const hall = getHall();
  $("#cartFilm").innerHTML = `<strong>${film.title}</strong>${hall.name} (${state.session.format}), ${time} showtime`;

  cartList.innerHTML = sortSeats(state.cart).map((key) => {
    const { r, n } = parseSeat(key);
    const rowLabel = String.fromCharCode(65 + r);
    return `
      <li>
        <div class="ticket-info">Row ${rowLabel}, seat ${n}<span>${hall.name}</span></div>
        <span class="ticket-price">${hall.price} AZN</span>
        <button class="remove-btn" data-remove="${key}" aria-label="Remove ticket: row ${rowLabel}, seat ${n}">&times;</button>
      </li>`;
  }).join("");

  cartEmpty.hidden = state.cart.length > 0;
  cartTotal.textContent = `${getCartTotal()} AZN`;
  payBtn.disabled = state.cart.length === 0;
}

function toggleSeat(key) {
  const index = state.cart.indexOf(key);
  if (index === -1) {
    state.cart.push(key);
  } else {
    state.cart.splice(index, 1);
  }
  renderHall();
}

function selectSession(filmId, time, format, scroll = true) {
  state.session = { filmId, time, format };
  state.cart = [];
  renderFilms();
  renderHall();
  if (scroll) $("#hall").scrollIntoView({ behavior: "smooth" });
}

function describeCart() {
  const film = getFilm(state.session.filmId);
  const seats = sortSeats(state.cart).map((key) => {
    const { r, n } = parseSeat(key);
    return `${String.fromCharCode(65 + r)}${n}`;
  }).join(", ");
  return { film, seats };
}

function openCheckout() {
  const { film, seats } = describeCart();
  $("#checkoutSummary").innerHTML = `${film.title}, ${getHall().name}, ${state.session.time}<br>Seats: ${seats}<br>Total: <strong>${getCartTotal()} AZN</strong>`;
  payForm.reset();
  clearErrors();
  $("#checkoutForm").hidden = false;
  $("#checkoutDone").hidden = true;
  checkoutModal.showModal();
}

function clearErrors() {
  ["name", "contact", "agree"].forEach((id) => {
    $(`#${id}Error`).textContent = "";
  });
  $("#name").classList.remove("invalid");
  $("#contact").classList.remove("invalid");
}

function isValidName(value) {
  return /^[A-Za-zА-Яа-яЁёƏəİıÖöÜüÇçŞşĞğ' -]{2,}$/.test(value) && value.replace(/[ '-]/g, "").length >= 2;
}

function isValidContact(value) {
  const email = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const phone = /^\+?\d[\d\s()-]{8,14}\d$/;
  return email.test(value) || phone.test(value);
}

function validateForm() {
  clearErrors();
  const name = $("#name").value.trim();
  const contact = $("#contact").value.trim();
  let valid = true;

  if (!isValidName(name)) {
    $("#nameError").textContent = "Enter your full name using letters only, at least 2 characters.";
    $("#name").classList.add("invalid");
    valid = false;
  }
  if (!isValidContact(contact)) {
    $("#contactError").textContent = "Enter an email like name@mail.az or a phone number with 10 to 15 digits.";
    $("#contact").classList.add("invalid");
    valid = false;
  }
  if (!$("#agree").checked) {
    $("#agreeError").textContent = "You need to accept the offer terms.";
    valid = false;
  }
  return valid;
}

function generateCode() {
  const part = () => Math.random().toString(36).slice(2, 6).toUpperCase().padEnd(4, "X");
  return `ABS-${part()}-${part()}`;
}

function confirmBooking() {
  const key = getSessionKey(state.session);
  const { film, seats } = describeCart();
  const total = getCartTotal();
  const hallName = getHall().name;
  const contact = $("#contact").value.trim();
  const name = $("#name").value.trim();

  if (!state.booked[key]) state.booked[key] = new Set();
  state.cart.forEach((seat) => state.booked[key].add(seat));
  state.cart = [];
  state.lastCode = generateCode();

  $("#doneText").textContent = `${name}, your seats are reserved. The ticket code has been sent to ${contact}. Show it to the usher at the entrance.`;
  $("#ticketCode").textContent = state.lastCode;
  $("#doneDetails").innerHTML = `${film.title}, ${hallName}, ${state.session.time}<br>Seats: ${seats}<br>Paid: <strong>${total} AZN</strong>`;
  $("#checkoutForm").hidden = true;
  $("#checkoutDone").hidden = false;
  renderHall();
}

function openLegal(docKey) {
  const doc = documents[docKey];
  $("#legalTitle").textContent = doc.title;
  $("#legalBody").innerHTML = doc.sections.map(([heading, text]) => `<h4>${heading}</h4><p>${text}</p>`).join("");
  legalModal.showModal();
}

document.querySelector(".filters").addEventListener("click", (event) => {
  const chip = event.target.closest(".chip");
  if (!chip) return;
  state.format = chip.dataset.format;
  document.querySelectorAll(".chip").forEach((c) => {
    const active = c === chip;
    c.classList.toggle("active", active);
    c.setAttribute("aria-pressed", active);
  });
  renderFilms();
});

$("#search").addEventListener("input", (event) => {
  state.query = event.target.value;
  renderFilms();
});

filmsEl.addEventListener("click", (event) => {
  const btn = event.target.closest(".session-btn");
  if (!btn) return;
  selectSession(btn.dataset.film, btn.dataset.time, btn.dataset.format);
});

$("#sessionPicker").addEventListener("click", (event) => {
  const btn = event.target.closest(".session-btn");
  if (!btn) return;
  selectSession(state.session.filmId, btn.dataset.time, btn.dataset.format, false);
});

$("#bookFeatured").addEventListener("click", () => {
  const first = featured.sessions[0];
  selectSession(featured.id, first.time, first.format);
});

seatMap.addEventListener("click", (event) => {
  const seat = event.target.closest(".seat");
  if (!seat || seat.disabled) return;
  toggleSeat(`${seat.dataset.row}-${seat.dataset.number}`);
});

cartList.addEventListener("click", (event) => {
  const btn = event.target.closest(".remove-btn");
  if (!btn) return;
  toggleSeat(btn.dataset.remove);
});

payBtn.addEventListener("click", openCheckout);

payForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (validateForm()) confirmBooking();
});

document.querySelectorAll(".link-btn").forEach((btn) => {
  btn.addEventListener("click", () => openLegal(btn.dataset.doc));
});

document.querySelectorAll(".modal").forEach((modal) => {
  modal.addEventListener("click", (event) => {
    if (event.target === modal || event.target.closest("[data-close]")) modal.close();
  });
});

const burger = $("#burger");
const nav = $("#nav");

burger.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  burger.setAttribute("aria-expanded", open);
  burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
});

nav.addEventListener("click", (event) => {
  if (event.target.tagName === "A") {
    nav.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
  }
});

$("#year").textContent = new Date().getFullYear();

renderFilms();
renderHall();

/*
Image files to download and rename (place them in the same folder as index.html):
1. hero44.jpg - 44 Days (banner poster, vertical, about 7:10)
2. film1.jpg - Dune: Part Three
3. film2.jpg - The Odyssey
4. film3.jpg - Avengers: Doomsday
5. film4.jpg - Spider-Man: Brand New Day
6. film5.jpg - The Mandalorian and Grogu
7. film6.jpg - Project Hail Mary
*/
