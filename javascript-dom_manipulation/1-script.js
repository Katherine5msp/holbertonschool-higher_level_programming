function turnRed () {
  document.querySelector('header').style.color = '#FF0000';
}

function bindClick () {
  document.querySelector('#red_header').addEventListener('click', turnRed);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bindClick);
} else {
  bindClick();
}
