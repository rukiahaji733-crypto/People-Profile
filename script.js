document.querySelector('#load').addEventListener('click', () => {

    const count = document.querySelector('#count').value;

    const profiles = document.querySelector('#profiles');

    const message = document.querySelector('#message');

    profiles.innerHTML = '';
// task 4  loading//
    message.textContent = 'Loading...';

    fetch(`https://randomuser.me/api/?results=${count}`)

    .then(response => response.json())

    .then(data => {
// task one fetch list na log data//
        console.log(data);

        message.textContent = '';
// task 2 for each and buil card//
        data.results.forEach(person => {

            const card = document.createElement('div');

            const photo = document.createElement('img');

            const name = document.createElement('h3');

            const location = document.createElement('p');

            photo.src = person.picture.medium;
//task 3 full name//
            name.textContent =
            person.name.first + ' ' +
            person.name.last;

            location.textContent =
            person.location.city + ', ' +
            person.location.country;
//buid card for each//
            card.append(photo);
            card.append(name);
            card.append(location);

            profiles.append(card);

        });

    })
//task 5 handle failer//
    .catch(error => {

        message.textContent =
        'Failed to load profiles. Please try again.';

        console.log(error);

    });

});