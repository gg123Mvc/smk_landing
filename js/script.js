document.getElementById('menu-btn').addEventListener('click', function() {
  var menu = document.getElementById('menu');
  if (menu.classList.contains('hidden')) {
    menu.classList.remove('hidden');
    menu.classList.add('flex', 'flex-col', 'space-y-2', 'mt-4');
  } else {
    menu.classList.add('hidden');
    menu.classList.remove('flex', 'flex-col', 'space-y-2', 'mt-4');
  }
});
