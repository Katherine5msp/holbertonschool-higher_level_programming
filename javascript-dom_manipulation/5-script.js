function updateHeader () {
  document.querySelector('header').textContent = 'New Header!!!';
}

function bindClick () {
  document.querySelector('#update_header').addEventListener('click', updateHeader);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bindClick);
} else {
  bindClick();
}
