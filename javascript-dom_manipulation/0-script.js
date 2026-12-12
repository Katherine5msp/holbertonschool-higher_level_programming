function colorHeader () {
  document.querySelector('header').style.color = '#FF0000';
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', colorHeader);
} else {
  colorHeader();
}
