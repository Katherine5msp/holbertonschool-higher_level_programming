function addRedClass () {
  document.querySelector('header').classList.add('red');
}

function bindClick () {
  document.querySelector('#red_header').addEventListener('click', addRedClass);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bindClick);
} else {
  bindClick();
}
