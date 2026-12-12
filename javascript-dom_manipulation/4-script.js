function addItem () {
  const li = document.createElement('li');
  li.textContent = 'Item';
  document.querySelector('.my_list').appendChild(li);
}

function bindClick () {
  document.querySelector('#add_item').addEventListener('click', addItem);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bindClick);
} else {
  bindClick();
}
