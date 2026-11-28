// =========================
// VENUE SEARCH
// =========================

const searchInput = document.getElementById("venueSearch");
const venueCards = document.querySelectorAll(".venue-card");

if (searchInput) {
    searchInput.addEventListener("input", function () {
        const searchValue = searchInput.value.toLowerCase();

        venueCards.forEach(function (card) {
            const venueName = card.querySelector("h3").textContent.toLowerCase();
            const venueLocation = card.textContent.toLowerCase();

            if (
                venueName.includes(searchValue) ||
                venueLocation.includes(searchValue)
            ) {
                card.style.display = "";
            } else {
                card.style.display = "none";
            }
        });
    });
}

// =========================
// BOOKING FORM SUBMISSION
// =========================

const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {

    bookingForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const formData = new FormData(bookingForm);
        const studentName = formData.get("studentName");
        const studentEmail = formData.get("studentEmail");
        const bookingDate = formData.get("bookingDate");

        if (!studentName || studentName.trim().length < 3) {
            alert("Please enter a valid name (at least 3 characters).");
            return;
        }

        if (!studentEmail || !studentEmail.includes("@")) {
            alert("Please enter a valid email address.");
            return;
        }

        if (!bookingDate) {
            alert("Please select a booking date.");
            return;
        }

        const selectedDate = new Date(`${bookingDate}T00:00:00`);
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        if (selectedDate < today) {
            alert("You cannot book a venue for a past date.");
            return;
        }

        const booking = {
            id: Date.now(),
            studentName: formData.get("studentName"),
            studentEmail: formData.get("studentEmail"),
            eventName: formData.get("eventName"),
            venue: formData.get("venue"),
            bookingDate: formData.get("bookingDate"),
            bookingTime: formData.get("bookingTime"),
            expectedAttendance: formData.get("expectedAttendance"),
            eventType: formData.get("eventType"),
            equipment: formData.getAll("equipment"),
            description: formData.get("eventDescription"),
            status: "Pending"
        };

        let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

        bookings.push(booking);

        localStorage.setItem("bookings", JSON.stringify(bookings));

        const successMessage = document.getElementById("bookingSuccess");

if (successMessage) {
    successMessage.style.display = "block";
}

        bookingForm.reset();

    });

}



// =========================
// DISPLAY BOOKINGS
// =========================

// =========================
// DISPLAY BOOKINGS
// =========================

const bookingsContainer = document.getElementById("bookingsContainer");

if (bookingsContainer) {

    const bookings = JSON.parse(localStorage.getItem("bookings")) || [];

    if (bookings.length === 0) {

        bookingsContainer.innerHTML = `
            <div class="empty-bookings">
                <h3>No Booking Requests Found</h3>
                <p>You haven't booked any venue yet.</p>
                <a href="index.html#booking" class="btn">Book a Venue</a>
            </div>
        `;

    } else {

        bookings.forEach(function (booking, index) {

            const bookingCard = document.createElement("div");

            bookingCard.classList.add("booking-card");

            bookingCard.innerHTML = `
    <h3>${booking.venue || "Venue Booking"}</h3>

    <p><strong>Student Name:</strong> ${booking.studentName || "Not available"}</p>
    <p><strong>Email:</strong> ${booking.studentEmail || "Not available"}</p>
    <p><strong>Event Name:</strong> ${booking.eventName || "Not available"}</p>
    <p><strong>Venue:</strong> ${booking.venue || "Not available"}</p>
    <p><strong>Date:</strong> ${booking.bookingDate || "Not available"}</p>
    <p><strong>Time:</strong> ${booking.bookingTime || "Not available"}</p>
    <p><strong>Expected Attendance:</strong> ${booking.expectedAttendance || "Not available"}</p>
    <p><strong>Event Type:</strong> ${booking.eventType || "Not available"}</p>
    <p><strong>Equipment:</strong> ${booking.equipment ? booking.equipment.join(", ") : "None"}</p>
    <p><strong>Description:</strong> ${booking.description || "Not available"}</p>

    <p><strong>Status:</strong>
        <span class="booking-status">${booking.status || "Pending"}</span>
    </p>

    <button class="btn cancel-btn" onclick="cancelBooking(${index})">
        Cancel Booking
    </button>
`;



            bookingsContainer.appendChild(bookingCard);
        });
    }
}
// =========================
// CANCEL BOOKING
// =========================

function cancelBooking(index) {

    let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

    const confirmation = confirm("Are you sure you want to cancel this booking?");

    if (confirmation) {

        bookings.splice(index, 1);

        localStorage.setItem("bookings", JSON.stringify(bookings));

        alert("Booking cancelled successfully!");

        location.reload();
    }
}


    // CANCEL BOOKING FUNCTION
    window.cancelBooking = function (bookingId) {

        if (!confirm("Are you sure you want to cancel this booking?")) {
            return;
        }

        let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

        bookings = bookings.map(booking => {

            if (booking.id === bookingId) {
                booking.status = "Cancelled";
            }

            return booking;
        });

        localStorage.setItem("bookings", JSON.stringify(bookings));

        displayBookings();

        alert("Booking cancelled successfully!");
    };

    // DISPLAY BOOKINGS WHEN PAGE LOADS
    displayBookings();
// VENUE SEARCH FUNCTION

function searchVenues() {
    const searchInput = document.getElementById("venueSearch");
    const searchTerm = searchInput.value.toLowerCase();

    const venueCards = document.querySelectorAll(".venue-card");

    venueCards.forEach(card => {
        const venueName = card.querySelector("h3");

        if (venueName && venueName.textContent.toLowerCase().includes(searchTerm)) {
            card.style.display = "";
        } else {
            card.style.display = "none";
        }
    });
}