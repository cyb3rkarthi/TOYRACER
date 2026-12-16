const filterButtons = document.querySelectorAll('.filter-btn');
const carCards = document.querySelectorAll('.collection-card');
const searchInput = document.getElementById('carSearch');
const noResults = document.getElementById('noResults');

let activeFilter = 'all';

function updateCollection() {
  const query = searchInput.value.trim().toLowerCase();
  let visibleCount = 0;

  carCards.forEach(card => {
    const matchesCategory = activeFilter === 'all' || card.dataset.category === activeFilter;
    const matchesSearch = card.dataset.name.includes(query);
    const show = matchesCategory && matchesSearch;
    card.hidden = !show;
    if (show) visibleCount++;
  });

  noResults.hidden = visibleCount !== 0;
}

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    filterButtons.forEach(item => item.classList.remove('active'));
    button.classList.add('active');
    activeFilter = button.dataset.filter;
    updateCollection();
  });
});

searchInput.addEventListener('input', updateCollection);

const models = {
  red: {
    title: 'RED CHROME', category: 'HYPERCAR SERIES', edition: 'RC—01', finish: 'CHROME RED',
    image: 'images/red-chrome.jpg', description: 'A bold red finish with a sculpted silhouette and unmistakable presence.'
  },
  black: {
    title: 'BLACK BEAST 63', category: 'TRACK SERIES', edition: 'BB—63', finish: 'MATTE BLACK / RED',
    image: 'images/black-beast.jpg', description: 'Stealth-inspired bodywork, sharp lines and a striking racing identity.'
  },
  white: {
    title: 'WHITE APEX', category: 'GRAND TOURER', edition: 'WA—03', finish: 'PEARL WHITE',
    image: 'images/white-apex.jpg', description: 'Clean pearl-white styling balanced with a confident performance stance.'
  },
  silver: {
    title: 'SILVER GT', category: 'HYPERCAR SERIES', edition: 'SG—04', finish: 'METALLIC SILVER',
    image: 'images/silver-gt.jpg', description: 'A refined silver finish, muscular proportions and modern grand-touring character.'
  }
};

const dialog = document.getElementById('modelDialog');
const dialogImage = document.getElementById('dialogImage');
const dialogTitle = document.getElementById('dialogTitle');
const dialogCategory = document.getElementById('dialogCategory');
const dialogDescription = document.getElementById('dialogDescription');
const dialogEdition = document.getElementById('dialogEdition');
const dialogFinish = document.getElementById('dialogFinish');

function showModel(modelKey) {
  const model = models[modelKey];
  if (!model) return;
  dialogImage.src = model.image;
  dialogImage.alt = model.title + ' miniature supercar';
  dialogTitle.textContent = model.title;
  dialogCategory.textContent = model.category;
  dialogDescription.textContent = model.description;
  dialogEdition.textContent = model.edition;
  dialogFinish.textContent = model.finish;
  dialog.showModal();
}

document.querySelectorAll('[data-model]').forEach(control => {
  control.addEventListener('click', event => {
    if (control.tagName === 'A') event.preventDefault();
    showModel(control.dataset.model);
  });
});

document.getElementById('dialogClose').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});
