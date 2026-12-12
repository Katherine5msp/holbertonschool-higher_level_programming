function toggleHeaderClass () {
  const header = document.querySelector('header');
  if (header.classList.contains('red')) {
    header.classList.remove('red');
    header.classList.add('green');
  } else {
    header.classList.remove('green');
    header.classList.add('red');
  }
}

function bindClick () {
  document.querySelector('#toggle_header').addEventListener('click', toggleHeaderClass);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bindClick);
} else {
  bindClick();
}
