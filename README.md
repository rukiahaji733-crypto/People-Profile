Question 5 · People profiles
API: Random User · 15 marks · Topics: array of results, forEach, createElement, building cards
Concept
?results=N returns N people inside data.results (an array). Loop it with forEach and build one card per person, combining fetch with the DOM and array skills from earlier labs. A NodeList is not a real array, but data.results already is one.
Tasks
1.	Fetch a list. Let the user choose how many people, fetch them, and log data to inspect the shape.  (3 marks)
2.	Loop with forEach. For each person build a card showing name, photo and city/country, using createElement and append.  (5 marks)
3.	Read nested name. Combine person.name.first and person.name.last into a full name.  (2 marks)
4.	Handle the wait. Show a “Loading…” message while the request is in flight, then clear it.  (2 marks)
5.	Handle failure. If the request fails, show a friendly error instead of a blank page.  (3 marks)
