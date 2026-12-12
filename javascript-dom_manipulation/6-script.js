function fetchCharacter () {
  fetch('https://swapi-api.hbtn.io/api/people/5/?format=json')
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      document.querySelector('#character').textContent = data.name;
    });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', fetchCharacter);
} else {
  fetchCharacter();
}
