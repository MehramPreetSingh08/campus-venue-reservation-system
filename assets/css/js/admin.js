document.addEventListener("DOMContentLoaded", function () {

    // Load bookings from Local Storage
    let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

    const table = document.querySelector("table");
    const tableBody = table ? table.querySelector("tbody") : null;
    const emptyMessage = document.getElementById("emptyMessage");

    // Update dashboard statistics
    function updateStats() {
        const total = bookings.length;
        const pending = bookings.filter(b => b.status === "Pending").length;
        const approved = bookings.filter(b => b.status === "Approved").length;
        const rejected = bookings.filter(b => b.status === "Rejected").length;

        document.getElementById("totalBookings").textContent = total;
        document.getElementById("pendingBookings").textContent = pending;
        document.getElementById("approvedBookings").textContent = approved;
        document.getElementById("rejectedBookings").textContent = rejected;
    }

    // Display booking requests
    function displayBookings() {

        if (!tableBody) return;

        tableBody.innerHTML = "";

        if (bookings.length === 0) {
            if (emptyMessage) emptyMessage.style.display = "block";
            return;
        }

        if (emptyMessage) emptyMessage.style.display = "none";

        bookings.forEach(function (booking) {

            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${booking.studentName || "Not available"}</td>
                <td>${booking.studentEmail || "Not available"}</td>
                <td>${booking.venue || "Not available"}</td>
                <td>${booking.bookingDate || "Not available"}</td>
                <td>${booking.bookingTime || "Not available"}</td>
                <td>${booking.eventType || "Not available"}</td>

                <td>
                    <span class="booking-status">
                        ${booking.status || "Pending"}
                    </span>
                </td>

                <td>
                    <button onclick="approveBooking(${booking.id})">
                        Approve
                    </button>

                    <button onclick="rejectBooking(${booking.id})">
                        Reject
                    </button>

                    <button onclick="deleteBooking(${booking.id})">
                        Delete
                    </button>
                </td>
            `;

            tableBody.appendChild(row);
        });
    }

    // Approve booking
    window.approveBooking = function (id) {

        bookings = bookings.map(function (booking) {
            if (booking.id == id) {
                booking.status = "Approved";
            }
            return booking;
        });

        localStorage.setItem("bookings", JSON.stringify(bookings));

        displayBookings();
        updateStats();

        alert("Booking approved successfully!");
    };

    // Reject booking
    window.rejectBooking = function (id) {

        bookings = bookings.map(function (booking) {
            if (booking.id == id) {
                booking.status = "Rejected";
            }
            return booking;
        });

        localStorage.setItem("bookings", JSON.stringify(bookings));

        displayBookings();
        updateStats();

        alert("Booking rejected!");
    };

    // Delete booking
    window.deleteBooking = function (id) {

        if (!confirm("Are you sure you want to delete this booking?")) {
            return;
        }

        bookings = bookings.filter(function (booking) {
            return booking.id != id;
        });

        localStorage.setItem("bookings", JSON.stringify(bookings));

        displayBookings();
        updateStats();
    };

    // Initial load
    displayBookings();
    updateStats();

});