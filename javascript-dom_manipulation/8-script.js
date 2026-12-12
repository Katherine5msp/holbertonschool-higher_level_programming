function fetchHello () {
  fetch('https://hellosalut.stefanbohacek.com/?lang=fr')
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      document.querySelector('#hello').textContent = data.hello;
    });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', fetchHello);
} else {
  fetchHello();
}
