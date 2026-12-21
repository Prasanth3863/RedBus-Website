// Sample bus details
const buses = [
    {
        name: "Express Travels",
        type: "AC Sleeper",
        from: "Hyderabad",
        to: "Vijayawada",
        departure: "10:00 PM",
        arrival: "05:00 AM",
        price: 750
    },
    {
        name: "Orange Travels",
        type: "AC Seater",
        from: "Hyderabad",
        to: "Vijayawada",
        departure: "09:00 PM",
        arrival: "04:00 AM",
        price: 650
    },
    {
        name: "Kaveri Travels",
        type: "Non AC Sleeper",
        from: "Hyderabad",
        to: "Vijayawada",
        departure: "08:00 PM",
        arrival: "03:00 AM",
        price: 550
    }
];

// Search buses
function searchBuses() {

    const from = document.getElementById("from").value.trim();
    const to = document.getElementById("to").value.trim();
    const date = document.getElementById("journeyDate").value;

    const results = document.getElementById("busResults");

    if (!from || !to || !date) {
        alert("Please enter source, destination and journey date.");
        return;
    }

    if (from.toLowerCase() === to.toLowerCase()) {
        alert("Source and destination cannot be the same.");
        return;
    }

    const filteredBuses = buses.filter(bus =>
        bus.from.toLowerCase() === from.toLowerCase() &&
        bus.to.toLowerCase() === to.toLowerCase()
    );

    results.innerHTML = "";

    if (filteredBuses.length === 0) {
        results.innerHTML = "<p>No buses found for this route.</p>";
        return;
    }

    filteredBuses.forEach((bus, index) => {

        results.innerHTML += `
            <div class="bus-card">
                <div>
                    <h3>${bus.name}</h3>
                    <p>${bus.type}</p>
                    <p>${bus.from} → ${bus.to}</p>
                    <p>${bus.departure} - ${bus.arrival}</p>
                    <p>Journey Date: ${date}</p>
                    <h3>₹${bus.price}</h3>
                </div>

                <button class="book-btn"
                    onclick="bookBus(${index}, '${date}')">
                    Book Now
                </button>
            </div>
        `;
    });
}

// Book bus
function bookBus(index, date) {

    const from = document.getElementById("from").value.trim();
    const to = document.getElementById("to").value.trim();

    const bus = buses.filter(item =>
        item.from.toLowerCase() === from.toLowerCase() &&
        item.to.toLowerCase() === to.toLowerCase()
    )[index];

    if (!bus) {
        alert("Bus information not found.");
        return;
    }

    const seats = prompt("Enter number of seats:");

    if (seats === null) return;

    const numberOfSeats = Number(seats);

    if (!Number.isInteger(numberOfSeats) ||
        numberOfSeats < 1 ||
        numberOfSeats > 6) {
        alert("Please enter a valid number of seats (1 to 6).");
        return;
    }

    const total = bus.price * numberOfSeats;

    alert(
        "Booking Confirmation\n\n" +
        "Bus: " + bus.name + "\n" +
        "Route: " + from + " to " + to + "\n" +
        "Date: " + date + "\n" +
        "Seats: " + numberOfSeats + "\n" +
        "Total Amount: ₹" + total + "\n\n" +
        "Demo booking successful!"
    );
}
