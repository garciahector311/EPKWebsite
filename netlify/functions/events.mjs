const calendarIds = [
  '1cda77328ffb959dd8adde1c911d0399a5201a1142ab5596e27d32d8ed8d5fa1@group.calendar.google.com', 
        '177325c6f4ad64d16fa36ede23b90cc8ae124d7808e9ec2481777342e72a8377@group.calendar.google.com'
];

export default async () => {
  const key = process.env.GOOGLE_API_KEY;
  let allEvents = [];

  for (const id of calendarIds) {
    const url = `https://www.googleapis.com/calendar/v3/calendars/${id}/events?key=${key}&maxResults=10&singleEvents=true&orderBy=startTime&timeMin=${new Date().toISOString()}`;
    const response = await fetch(url);
    if (!response.ok) {
      return new Response("Calendar request failed", { status: 502 });
    }
    const data = await response.json();
    // send the page only what it displays
    allEvents = allEvents.concat(
      data.items.map(({ summary, start, end }) => ({ summary, start, end }))
    );
  }

  return Response.json(allEvents);
};