function translateHello () {
  const lang = document.querySelector('#language_code').value;
  fetch('https://hellosalut.stefanbohacek.com/?lang=' + lang)
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      document.querySelector('#hello').textContent = data.hello;
    });
}

function bindClick () {
  document.querySelector('#btn_translate').addEventListener('click', translateHello);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bindClick);
} else {
  bindClick();
}
