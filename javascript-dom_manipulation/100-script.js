function addItem () {
  const li = document.createElement('li');
  li.textContent = 'Item';
  document.querySelector('.my_list').appendChild(li);
}

function removeItem () {
  const list = document.querySelector('.my_list');
  if (list.lastElementChild) {
    list.removeChild(list.lastElementChild);
  }
}

function clearList () {
  const list = document.querySelector('.my_list');
  while (list.firstChild) {
    list.removeChild(list.firstChild);
  }
}

function bindClicks () {
  document.querySelector('#add_item').addEventListener('click', addItem);
  document.querySelector('#remove_item').addEventListener('click', removeItem);
  document.querySelector('#clear_list').addEventListener('click', clearList);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bindClicks);
} else {
  bindClicks();
}
