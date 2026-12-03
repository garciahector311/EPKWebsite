



document.querySelector('#bookingForm').addEventListener('submit', function(e) {
     e.preventDefault()
    
    // stops the form from submitting
    // your validation code goes here
    document.querySelectorAll('.text-danger').forEach(el => el.innerHTML = "")

    const name = document.querySelector("#name").value
    const email = document.querySelector("#email").value
    const venue = document.querySelector("#venue").value
    const eventDate = document.querySelector("#eventdate").value
    const message = document.querySelector("#message").value

    let valid = true

    if( name === "" ){
        document.querySelector("#nameError").innerHTML = "Name must be filled out"
        valid = false
    }
    if( email === "" ){
        document.querySelector("#emailError").innerHTML = "Email must be filled out"
        valid = false
    } else if(!email.includes('@') || !email.includes('.')) {
    document.querySelector("#emailError").innerHTML = "Please enter a valid email"
    valid = false
    }
    if( venue === "" ){
        document.querySelector("#venueError").innerHTML = "Venue must be filled out"
        valid = false
    }
    if( eventDate === "" ){
        document.querySelector("#eventDateError").innerHTML = "Event Date must be filled out"
        valid = false
    } else {
        const today = new Date()
        today.setHours(0, 0, 0, 0) // resets time to midnight so today is still valid
        const selectedDate = new Date(eventDate)

        if(selectedDate < today){
        document.querySelector("#eventDateError").innerHTML = "Please select a future date"
        valid = false 
        }
}
    if( message === "" ){
        document.querySelector("#messageError").innerHTML = "Message must be filled out"
        valid = false
    }
    if(valid){
     fetch('https://formspree.io/f/xreyyvdy', {
        method: 'POST',
        body: new FormData(document.querySelector('#bookingForm')),
        headers: {
            'Accept': 'application/json'
        }
    })
    .then(response => {
        if(response.ok) {
            document.querySelector('#bookingForm').innerHTML = "<h3>Thanks! We'll be in touch within 24 hours.</h3>"
        } else {
            document.querySelector('#bookingForm').innerHTML = "<h3>Something went wrong. Please try again.</h3>"
        }
    })
    .catch(error => {
        document.querySelector('#bookingForm').innerHTML = "<h3>Something went wrong. Please try again.</h3>"
    })
    }
})


   async function listUpcomingEvents() {
    let allEvents = [];
    const calendarIds = ['1cda77328ffb959dd8adde1c911d0399a5201a1142ab5596e27d32d8ed8d5fa1@group.calendar.google.com', 
        '177325c6f4ad64d16fa36ede23b90cc8ae124d7808e9ec2481777342e72a8377@group.calendar.google.com'];
    
    for (let i = 0; i < calendarIds.length; i++) {
        const url = `https://www.googleapis.com/calendar/v3/calendars/${calendarIds[i]}/events?key=${API_KEY}&maxResults=10&singleEvents=true&orderBy=startTime&timeMin=${new Date().toISOString()}`;
        const response = await fetch(url);
        const data = await response.json();
        allEvents = allEvents.concat(data.items);
    }
    
    // your sort and display code goes here


        let sortedEvents = allEvents.sort((a, b) => new Date(a.start.dateTime) - new Date(b.start.dateTime));
        if (!allEvents || allEvents.length == 0) {//this is just making sure there is an event 
          document.getElementById('content').innerText = 'No events found.';
          return;
        }
        // Flatten to string to display
        // const output = allEvents.reduce(//this will dispay those dishes to a string on the dom
        //     (str, event) => `${str}${event.summary} (${event.start.dateTime || event.start.date})\n`,
        //     'Events:\n');
        // document.getElementById('content').innerText = output;

        let rows = '';
sortedEvents.forEach(event => {
    const date = new Date(event.start.dateTime || event.start.date);
    const endDate = new Date(event.end.dateTime || event.end.date);
    rows += `<tr>
        <td>${date.toLocaleDateString('en-US', {month:'long', day:'numeric', year:'numeric'})}</td>
        <td>${date.toLocaleDateString('en-US', {weekday:'long'})}</td> 
        <td>${event.summary}</td>
        <td>${date.toLocaleTimeString('en-US', {hour:'numeric', minute:'2-digit'})} - ${endDate.toLocaleTimeString('en-US', {hour:'numeric', minute:'2-digit'})}</td>
    </tr>`;
});

document.getElementById('content').innerHTML = `
    <table class="table table-dark table-striped table-bordered mt-3">
        <thead><tr>
            <th>Date</th><th>Day</th><th>Venue</th><th>Time</th>
        </tr></thead>
        <tbody>${rows}</tbody>
    </table>`;
      }

    listUpcomingEvents()