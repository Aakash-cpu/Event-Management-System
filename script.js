// Sample event data
const events = [
  {
    id: 1,
    name: "Noida Music Fest 2025",
    date: "2025-12-20",
    time: "7:00 PM",
    location: "Noida Stadium",
    price: 999,
  },
  {
    id: 2,
    name: "Stand-Up Night: Laugh Riot",
    date: "2025-12-27",
    time: "8:30 PM",
    location: "City Convention Hall",
    price: 699,
  },
  {
    id: 3,
    name: "Indie Rock Live",
    date: "2026-01-05",
    time: "6:30 PM",
    location: "Riverfront Arena",
    price: 1299,
  },
];

let bookings = [];

// DOM elements
const eventsContainer = document.getElementById("events-container");
const eventSelect = document.getElementById("eventSelect");
const bookingForm = document.getElementById("booking-form");
const bookingMessage = document.getElementById("booking-message");
const bookingsTableBody = document.querySelector("#bookings-table tbody");
const emailCard = document.getElementById("email-card");

// Load bookings from localStorage (if any)
function loadBookings() {
  const stored = localStorage.getItem("bookings");
  if (stored) {
    bookings = JSON.parse(stored);
  } else {
    bookings = [];
  }
}

// Save bookings to localStorage
function saveBookings() {
  localStorage.setItem("bookings", JSON.stringify(bookings));
}

// Render event cards
function renderEvents() {
  eventsContainer.innerHTML = "";

  events.forEach((ev) => {
    const card = document.createElement("div");
    card.className = "event-card";

    card.innerHTML = `
      <div>
        <h3>${ev.name}</h3>
        <p class="event-meta">${ev.date} · ${ev.time}</p>
        <p class="event-meta">${ev.location}</p>
        <p class="event-price">₹${ev.price}</p>
      </div>
      <button class="btn-primary book-btn" data-event-id="${ev.id}">
        Book Now
      </button>
    `;

    eventsContainer.appendChild(card);
  });

  // Attach listeners for Book buttons
  const bookButtons = document.querySelectorAll(".book-btn");
  bookButtons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const id = Number(e.target.getAttribute("data-event-id"));
      setSelectedEvent(id);
      // Scroll to booking section
      document.getElementById("booking-section").scrollIntoView({ behavior: "smooth" });
    });
  });
}

// Populate select dropdown with events
function populateEventSelect() {
  eventSelect.innerHTML = "";
  events.forEach((ev) => {
    const option = document.createElement("option");
    option.value = ev.id;
    option.textContent = `${ev.name} (${ev.date})`;
    eventSelect.appendChild(option);
  });
}

function setSelectedEvent(eventId) {
  eventSelect.value = String(eventId);
}

// Render bookings table
function renderBookings() {
  bookingsTableBody.innerHTML = "";

  if (bookings.length === 0) {
    const tr = document.createElement("tr");
    const td = document.createElement("td");
    td.colSpan = 6;
    td.textContent = "No bookings yet.";
    td.style.textAlign = "center";
    bookingsTableBody.appendChild(tr);
    tr.appendChild(td);
    return;
  }

  bookings.forEach((b) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${b.id}</td>
      <td>${b.eventName}</td>
      <td>${b.name}</td>
      <td>${b.email}</td>
      <td>${b.tickets}</td>
      <td>${b.seatType}</td>
    `;
    bookingsTableBody.appendChild(tr);
  });
}

// Generate a simple booking ID
function generateBookingId() {
  return "BKG-" + Math.random().toString(36).substring(2, 8).toUpperCase();
}

// Update email preview card
function showEmailPreview(booking) {
  const emailText = `
To: ${booking.email}
From: tickets@eventify.com
Subject: Ticket Confirmation - ${booking.eventName}

Hi ${booking.name},

Thank you for booking with Eventify!

Your booking details are as follows:

Booking ID : ${booking.id}
Event      : ${booking.eventName}
Date       : ${booking.eventDate}
Time       : ${booking.eventTime}
Venue      : ${booking.eventLocation}
Tickets    : ${booking.tickets}
Seat Type  : ${booking.seatType}

Please show this email at the venue entrance along with a valid ID proof.

Regards,
Eventify Team
  `.trim();

  emailCard.textContent = emailText;
}

// Handle booking form submission
bookingForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const selectedEventId = Number(eventSelect.value);
  const selectedEvent = events.find((ev) => ev.id === selectedEventId);
  const name = document.getElementById("nameInput").value.trim();
  const email = document.getElementById("emailInput").value.trim();
  const tickets = Number(document.getElementById("ticketsInput").value);
  const seatType = document.getElementById("seatType").value;

  if (!selectedEvent || !name || !email || tickets <= 0) {
    bookingMessage.textContent = "Please fill all the details correctly.";
    bookingMessage.style.color = "#f97316";
    return;
  }

  const booking = {
    id: generateBookingId(),
    eventId: selectedEvent.id,
    eventName: selectedEvent.name,
    eventDate: selectedEvent.date,
    eventTime: selectedEvent.time,
    eventLocation: selectedEvent.location,
    name,
    email,
    tickets,
    seatType,
  };

  bookings.push(booking);
  saveBookings();
  renderBookings();
  showEmailPreview(booking);

  bookingMessage.textContent = `Booking confirmed! A confirmation email has been (virtually) sent to ${email}.`;
  bookingMessage.style.color = "#4ade80";

  // Reset only tickets & seat type if you want, or full form:
  // bookingForm.reset();
});

// Initialize app
function init() {
  loadBookings();
  renderEvents();
  populateEventSelect();
  renderBookings();

  // Set default selected event to first one
  if (events.length > 0) {
    setSelectedEvent(events[0].id);
  }
}

init();
