const products = [
  {name:'Tomato',price:30,unit:'1 kg',category:'Daily',emoji:'🍅'},
  {name:'Carrot',price:45,unit:'1 kg',category:'Other',emoji:'🥕'},
  {name:'Spinach',price:20,unit:'1 bunch',category:'Leafy',emoji:'🥬'},
  {name:'Broccoli',price:60,unit:'1 piece',category:'Other',emoji:'🥦'},
  {name:'Potato',price:35,unit:'1 kg',category:'Daily',emoji:'🥔'},
  {name:'Onion',price:40,unit:'1 kg',category:'Daily',emoji:'🧅'},
  {name:'Coriander',price:10,unit:'1 bunch',category:'Leafy',emoji:'🌿'},
  {name:'Capsicum',price:50,unit:'1 kg',category:'Other',emoji:'🫑'}
];
let selectedCategory = 'All';
let cartCount = 0;
const grid = document.getElementById('productGrid');
const search = document.getElementById('searchInput');

function renderProducts(){
  const term = search.value.trim().toLowerCase();
  const visible = products.filter(p =>
    (selectedCategory === 'All' || p.category === selectedCategory) &&
    p.name.toLowerCase().includes(term)
  );
  grid.innerHTML = visible.length ? visible.map(p => `
    <article class="product-card">
      <div class="product-emoji">${p.emoji}</div>
      <h3>${p.name}</h3>
      <div class="category">${p.category} · ${p.unit}</div>
      <div class="product-bottom">
        <span class="price">₹${p.price}</span>
        <button class="add-button" data-name="${p.name}">+ Add</button>
      </div>
    </article>`).join('') : '<p>No vegetables found. Try another search.</p>';
}

document.getElementById('filters').addEventListener('click', event => {
  const button = event.target.closest('button[data-category]');
  if (!button) return;
  selectedCategory = button.dataset.category;
  document.querySelectorAll('.filter').forEach(b => b.classList.toggle('active', b === button));
  renderProducts();
});
search.addEventListener('input', renderProducts);
grid.addEventListener('click', event => {
  const button = event.target.closest('.add-button');
  if (!button) return;
  cartCount++;
  document.getElementById('cartCount').textContent = cartCount;
  const toast = document.getElementById('toast');
  toast.textContent = `${button.dataset.name} added to your cart`;
  toast.classList.add('show');
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => toast.classList.remove('show'), 1800);
});
document.getElementById('cartButton').addEventListener('click', () => {
  alert(`You have ${cartCount} item(s) in your demo cart.`);
});
renderProducts();
