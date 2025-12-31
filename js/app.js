
// Initial Events Array
let events = [
    {
        name: "CS&DS Welcome Part",
        date: "2025-11-05",
        description: "Introduction and orientation for new CS students. Overview of courses, clubs, and campus resources."
    },
    {
        name: "Hackathon 2025",
        date: "2025-11-20",
        description: "24-hour coding competition for CS students to build innovative projects."
    },
    {
        name: "AI Workshop",
        date: "2025-11-25",
        description: "Hands-on workshop on Machine Learning and AI techniques for practical applications."
    },
    {
        name: "DevFest 2025",
        date: "2025-12-28",
        description: "Annual developer festival with guest speakers, tech talks, and networking opportunities."
    },
    {
        name: "Final Term Exam",
        date: "2026-01-05",
        description: "Comprehensive exams covering all CS&DS courses for the semester."
    }
];



// DOM References
const eventList = document.getElementById("event-list");
const eventForm = document.getElementById("eventForm");
const eventNameInput = document.getElementById("eventName");
const eventDateInput = document.getElementById("eventDate");
const eventDescInput = document.getElementById("eventDesc");
const warning = document.getElementById("warning");
const searchInput = document.getElementById("searchInput");

// Function: Display Events
function displayEvents(eventsArray) {
    // Clear existing events
    eventList.innerHTML = "";

    // Sort events by date (ascending)
    eventsArray.sort((a, b) => new Date(a.date) - new Date(b.date));

    // Get today's date
    const today = new Date().toISOString().split('T')[0];

    // Create event cards dynamically
    eventsArray.forEach((event, index) => {
        const card = document.createElement("div");
        card.classList.add("event-card");

        // Highlight past events
        if (event.date < today) {
            card.classList.add("past-event");
        }

        card.innerHTML = `
            <h3>${event.name}</h3>
            <p><strong>Date:</strong> ${event.date}</p>
            <p>${event.description}</p>
            <button onclick="deleteEvent(${index})">Delete</button>
        `;

        eventList.appendChild(card);
    });
}

// Function: Add New Event
eventForm.addEventListener("submit", function(e) {
    e.preventDefault(); // Prevent default form submission

    const name = eventNameInput.value.trim();
    const date = eventDateInput.value;
    const description = eventDescInput.value.trim();

    // Validation: all fields required
    if (!name || !date || !description) {
        warning.style.display = "block"; // Show warning
        return;
    } else {
        warning.style.display = "none"; // Hide warning
    }

    // Add new event to array
    events.push({ name, date, description });

    // Reset form fields
    eventForm.reset();

    // Refresh event list display
    displayEvents(events);
});

// Function: Delete Event
function deleteEvent(index) {
    events.splice(index, 1); // Remove event from array
    displayEvents(events);   // Refresh display
}

// Function: Search / Filter Events
searchInput.addEventListener("input", function() {
    const query = searchInput.value.toLowerCase();

    // Filter events by name or date
    const filteredEvents = events.filter(event => 
        event.name.toLowerCase().includes(query) || 
        event.date.includes(query)
    );

    displayEvents(filteredEvents); // Display filtered results
});


// Initial Display on Page Load
displayEvents(events);
