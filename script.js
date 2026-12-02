const menu = document.querySelector('.menu');
const grid = menu.querySelector('.menu-grid');
const navigation = document.querySelector('.category-nav');
const categoryLinks = [...navigation.querySelectorAll('a')];
const sections = [...grid.querySelectorAll('section')];
const status = document.querySelector('#category-status');
const allItems = categoryLinks[0];

function showCategory(selectedLink, announce = false) {
  const showAll = selectedLink === allItems;

  for (const link of categoryLinks) {
    if (link === selectedLink) {
      link.setAttribute('aria-current', 'true');
    } else {
      link.removeAttribute('aria-current');
    }
  }

  for (const section of sections) {
    section.hidden = !showAll && `#${section.id}` !== selectedLink.hash;
  }

  grid.classList.toggle('is-filtered', !showAll);
  menu.classList.toggle('is-drinks-only', ['#coffee', '#non-coffee'].includes(selectedLink.hash));

  if (announce) {
    status.textContent = showAll ? 'Showing all menu items.' : `Showing ${selectedLink.textContent}.`;
  }
}

function restoreCategory() {
  const selectedLink = categoryLinks.find((link) => link.hash === window.location.hash);

  if (selectedLink || !window.location.hash) {
    showCategory(selectedLink ?? allItems);
  }
}

for (const link of categoryLinks) {
  link.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    if (window.location.hash !== link.hash) {
      history.pushState(null, '', link.hash);
    }

    const scrolledPastMenuTop = menu.getBoundingClientRect().top < navigation.offsetHeight;
    showCategory(link, true);

    if (scrolledPastMenuTop) {
      menu.scrollIntoView({ block: 'start' });
    }
  });
}

window.addEventListener('popstate', restoreCategory);
restoreCategory();
