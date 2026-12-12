const images = {
  furniture: ['photo-1555041469-a586c61ea9bc', 'photo-1503602642458-232111445657', 'photo-1499933374294-4584851497cc', 'photo-1538688525198-9b88f6f53126'],
  fashion: ['photo-1483985988355-763728e1935b', 'photo-1551232864-3f0890e580d9', 'photo-1483985988355-763728e1935b', 'photo-1441986300917-64674bd600d8'],
  beauty: ['photo-1598440947619-2c35fc9aa908', 'photo-1556228720-195a672e8a03', 'photo-1608248543803-ba4f8c70ae0b', 'photo-1571781926291-c477ebfd024b'],
  plants: ['photo-1416879595882-3373a0480b5b', 'photo-1485955900006-10f4d324d411', 'photo-1501004318641-b39e6451bec6', 'photo-1463320726281-696a485928c7'],
  coffee: ['photo-1442512595331-e89e73853f31', 'photo-1559056199-641a0ac8b55e', 'photo-1495474472287-4d71bcdd2085', 'photo-1447933601403-0c6688de566e'],
  jewelry: ['photo-1515562141207-7a88fb7ce338', 'photo-1617038220319-276d3cfab638', 'photo-1535632066927-ab7c9ab60908', 'photo-1605100804763-247f67b3557e'],
  shoes: ['photo-1542291026-7eec264c27ff', 'photo-1549298916-b41d501d3772', 'photo-1460353581641-37baddab0fa2', 'photo-1600185365926-3a2ce3cdb9eb'],
  outdoor: ['photo-1478131143081-80f7f84ca84d', 'photo-1500530855697-b586d89ba3ee', 'photo-1500534623283-312aade485b7', 'photo-1470770841072-f978cf4d019e'],
  food: ['photo-1504674900247-0877df9cc836', 'photo-1540420773420-3366772f4999', 'photo-1498837167922-ddd27525d352', 'photo-1547592180-85f173990554'],
  books: ['photo-1507842217343-583bb7270b66', 'photo-1544947950-fa07a98d237f', 'photo-1512820790803-83ca734da794', 'photo-1543002588-bfa74002ed7e'],
  tech: ['photo-1505740420928-5e560c06d30e', 'photo-1484704849700-f032a568e944', 'photo-1523275335684-37898b6baf30', 'photo-1498049794561-7780e7231661'],
  ceramics: ['photo-1490312278390-ab64016e0aa9', 'photo-1612196808214-b7e1d6145a8c', 'photo-1578749556568-bc2c40e68b61', 'photo-1565193298595-6ba6e25be5e1'],
  pets: ['photo-1450778869180-41d0601e046e', 'photo-1548199973-03cce0bbc87b', 'photo-1583337130417-3346a1be7dee', 'photo-1589924691995-400dc9ecc119'],
  kids: ['photo-1515488042361-ee00e0ddd4e4', 'photo-1519689680058-324335c77eba', 'photo-1522771930-78848d9293e8', 'photo-1471286174890-9c112ffca5b4'],
  sports: ['photo-1517836357463-d25dfeac3438', 'photo-1518611012118-696072aa579a', 'photo-1534438327276-14e5300c3a48', 'photo-1571019613454-1cb2f99b2d8b'],
  candles: ['photo-1603006905003-be475563bc59', 'photo-1602874801006-e26c8b7b1e6e', 'photo-1608181831718-9c6c57f6e2b9', 'photo-1602607204091-5c1ab8b10c02'],
  music: ['photo-1511379938547-c1f69419868d', 'photo-1461360228754-6e81c478b882', 'photo-1510915361894-db8b60106cb1', 'photo-1493225457124-a3eb161ffa5f'],
  travel: ['photo-1488646953014-85cb44e25828', 'photo-1476514525535-07fb3b4ae5f1', 'photo-1500534623283-312aade485b7', 'photo-1501785888041-af3ef285b470'],
  stationery: ['photo-1455390582262-044cdead277a', 'photo-1517842645767-c639042777db', 'photo-1531346878377-a5be20888e57', 'photo-1544816155-12df9643f363'],
  flowers: ['photo-1490750967868-88aa4486c946', 'photo-1526045478516-99145907023c', 'photo-1487070183336-b863922373d4', 'photo-1563241527-3004b7be0ffd']
};

const stores = [
  ['FORM & FIELD', 'furniture', 'Objects for the art of living.', 'Thoughtful furniture and everyday pieces for a home that feels like you.', ['The Lounge Chair', 'Oak Side Table', 'Everyday Desk', 'Soft Form Sofa']],
  ['STUDIO EDIT', 'fashion', 'Wear it your way.', 'Considered essentials and new favorites for whatever the day brings.', ['The Everyday Jacket', 'Relaxed Shirt', 'The Weekender', 'The Essential Layer']],
  ['DEW THEORY', 'beauty', 'Good skin, good days.', 'Simple, feel-good skincare made for your everyday ritual.', ['Daily Dew Serum', 'Cloud Cleanser', 'Barrier Cream', 'Glow Oil']],
  ['GOOD GROWING', 'plants', 'Make room for green.', 'A little more life for every corner of your home.', ['The Monstera', 'Easygoing Succulent', 'The Green Set', 'Trailing Beauty']],
  ['DAYBREAK', 'coffee', 'Better mornings start here.', 'Specialty coffee for slow mornings and everything that follows.', ['Morning Ritual', 'House Blend', 'Slow Sunday', 'The Discovery Set']],
  ['MERE', 'jewelry', 'Made to be kept close.', 'Modern keepsakes for the moments big and small.', ['The Everyday Chain', 'Golden Hoops', 'The Stacking Ring', 'Little Light Pendant']],
  ['PACE', 'shoes', 'Go your own way.', 'Fresh perspective for the places your feet take you.', ['The Daily Runner', 'City Classic', 'The Low Top', 'Everyday Pace']],
  ['WILDER DAYS', 'outdoor', 'Find your outside.', 'Reliable goods for longer weekends and farther horizons.', ['Camp Companion', 'Trail Essentials', 'Weekend Kit', 'The Explorer']],
  ['THE GOOD TABLE', 'food', 'A little more delicious.', 'Good ingredients and pantry favorites worth gathering around.', ['The Pantry Box', 'Garden Greens', 'Everyday Essentials', 'The Table Set']],
  ['DOGEAR', 'books', 'Find your next favorite.', 'Stories, ideas, and beautiful books for curious minds.', ['The Art of Noticing', 'A Place to Begin', 'Small Pleasures', 'The Long Weekend']],
  ['OBJECT / ONE', 'tech', 'Sound meets good design.', 'Thoughtful technology for the way you live and listen.', ['Studio Headphones', 'Everyday Audio', 'The Smart Watch', 'Desk Essentials']],
  ['KINDRED CLAY', 'ceramics', 'A little beauty in the everyday.', 'Hand-finished pieces that make ordinary moments matter.', ['The Morning Mug', 'Gathering Bowl', 'The Small Vase', 'Everyday Plate']],
  ['GOOD BUDDY', 'pets', 'For their best days.', 'Thoughtful essentials for the very good company you keep.', ['The Adventure Kit', 'Everyday Walk Set', 'The Cozy Companion', 'Good Buddy Treats']],
  ['LITTLE DAYS', 'kids', 'For their big little world.', 'Playful, practical things for the smallest people in your life.', ['The Little Set', 'Everyday Softness', 'The Cozy Bundle', 'Playtime Favorites']],
  ['MOTION CLUB', 'sports', 'Move how you feel.', 'Good-looking gear for movement on your own terms.', ['The Training Kit', 'Everyday Legging', 'Studio Essentials', 'Move Mat']],
  ['SLOW BURN', 'candles', 'Set the mood, slowly.', 'Small-batch scents for making yourself at home.', ['Sunday Morning', 'Golden Hour', 'After Hours', 'The Discovery Set']],
  ['SIDE A', 'music', 'For the love of listening.', 'Sounds, stories, and things worth playing on repeat.', ['The Listening Set', 'Side A Sessions', 'The Classic Guitar', 'Live Favorites']],
  ['ELSEWHERE', 'travel', 'Take the long way.', 'Well-made travel essentials for wherever you are headed.', ['The Weekender', 'Away Day Kit', 'The Explorer Set', 'The Long Weekend']],
  ['PAPER PEOPLE', 'stationery', 'Make space for ideas.', 'Paper goods for good plans, big ideas, and little notes.', ['The Daily Notebook', 'The Desk Set', 'Ideas Journal', 'Everyday Notes']],
  ['STEM & STORY', 'flowers', 'A little joy, delivered.', 'Fresh flowers and thoughtful arrangements for every kind of day.', ['The Wild Bunch', 'The Bright One', 'Garden Gathering', 'The Seasonal Mix']]
];

const index = Number(document.body.dataset.store);
const store = stores[index];
const [brand, category, headline, description, names] = store;
const prices = [48, 36, 64, 42].map((price, position) => price + (index % 4) * (position + 1) * 2);
const imageUrl = (position, width = 900) => `https://images.unsplash.com/${images[category][position]}?auto=format&fit=crop&w=${width}&q=80`;
const cartKey = `store-template-cart-${index}`;
let cart;
try {
  const saved = JSON.parse(localStorage.getItem(cartKey));
  cart = Array.isArray(saved) && saved.length === names.length ? saved.map(value => Number.isInteger(value) && value > 0 ? value : 0) : names.map(() => 0);
} catch {
  cart = names.map(() => 0);
}

document.title = `${brand} | ${headline}`;
document.documentElement.style.setProperty('--hero-image', `url("${imageUrl(0, 1800)}")`);
document.body.classList.add(`theme-${index % 5}`, `layout-${index % 4}`);
document.body.innerHTML = `
  <div class="announcement">A LITTLE SOMETHING FOR YOUR EVERYDAY <span> / </span> EXPLORE THE COLLECTION</div>
  <header class="header">
    <a class="brand" href="#top">${brand}<span class="brand-dot">.</span></a>
    <nav aria-label="Main navigation"><a href="#collection">Shop all</a><a href="#story">Our story</a></nav>
    <button class="cart-trigger" type="button" aria-label="Open shopping bag">Bag <span class="cart-count">0</span></button>
  </header>
  <main id="top">
    <section class="hero" aria-labelledby="hero-title">
      <div class="hero-content"><p class="eyebrow"><span></span> THE NEW COLLECTION</p><h1 id="hero-title">${headline}</h1><p class="hero-description">${description}</p><a class="button button-light" href="#collection">Explore the collection <span aria-hidden="true">↗</span></a></div>
      <div class="hero-caption"><span>GOOD THINGS LIVE HERE</span><span>01 / 04</span></div>
    </section>
    <section class="collection section-wrap" id="collection"><div class="section-heading"><div><p class="eyebrow dark-eyebrow"><span></span> CURATED FOR YOU</p><h2>A few favorites<span class="accent-dot">.</span></h2></div><p>Good things, picked with care.</p></div><div class="product-grid">${names.map((name, position) => `<article class="product"><div class="product-image"><img src="${imageUrl(position, 800)}" alt="${name}" loading="lazy"><span class="product-tag">${position === 0 ? 'BESTSELLER' : position === 2 ? 'NEW' : ''}</span><button class="add-button" type="button" data-add="${position}" aria-label="Add ${name} to bag">+</button></div><div class="product-details"><div><h3>${name}</h3><p>${brand} essentials</p></div><span>$${prices[position]}.00</span></div></article>`).join('')}</div></section>
    <section class="story" id="story"><div class="story-inner"><p class="eyebrow dark-eyebrow"><span></span> A NOTE FROM US</p><h2>Considered for the everyday<span class="accent-dot">.</span></h2><p>We believe the little things make a big difference. Explore a collection chosen to bring a little more joy to your day.</p><a href="#collection" class="text-link">Discover the collection <span aria-hidden="true">↗</span></a></div><div class="story-image" role="img" aria-label="${brand} collection"></div></section>
    <section class="newsletter section-wrap"><div><p class="eyebrow dark-eyebrow"><span></span> NOTES FROM ${brand}</p><h2>A little good in your inbox<span class="accent-dot">.</span></h2><p>New arrivals, little inspirations, and good things ahead.</p></div><form class="newsletter-form"><label for="email">Email address</label><div><input id="email" type="email" placeholder="Your email address" required><button type="submit" aria-label="Subscribe">↗</button></div><p class="form-message" role="status"></p></form></section>
  </main>
  <footer><a class="brand" href="#top">${brand}<span class="brand-dot">.</span></a><p>Made for the everyday.</p><span>© ${new Date().getFullYear()} ${brand}. All rights reserved.</span></footer>
  <div class="cart-overlay" hidden><button class="cart-backdrop" type="button" aria-label="Close shopping bag"></button><aside class="cart-panel" role="dialog" aria-modal="true" aria-labelledby="cart-title"><div class="cart-header"><h2 id="cart-title">Your bag<span class="accent-dot">.</span></h2><button class="cart-close" type="button" aria-label="Close shopping bag">×</button></div><div class="cart-items"></div><div class="cart-bottom"><div><span>Subtotal</span><strong class="cart-total">$0.00</strong></div><p>Shipping and taxes calculated at checkout.</p><button class="checkout-button" type="button">Checkout <span>↗</span></button><p class="checkout-message" role="status"></p></div></aside></div>`;

const overlay = document.querySelector('.cart-overlay');
const cartTrigger = document.querySelector('.cart-trigger');
function renderCart() {
  document.querySelector('.cart-count').textContent = cart.reduce((total, quantity) => total + quantity, 0);
  const items = document.querySelector('.cart-items');
  items.innerHTML = cart.some(Boolean) ? cart.map((quantity, position) => quantity ? `<div class="cart-item"><img src="${imageUrl(position, 200)}" alt=""><div><h3>${names[position]}</h3><p>$${prices[position]}.00</p><div class="quantity"><button type="button" data-change="${position}" data-delta="-1" aria-label="Remove one ${names[position]}">−</button><span>${quantity}</span><button type="button" data-change="${position}" data-delta="1" aria-label="Add one ${names[position]}">+</button></div></div></div>` : '').join('') : '<p class="empty-cart">Your bag is empty. Let\'s find you something good.</p>';
  document.querySelector('.cart-total').textContent = `$${cart.reduce((total, quantity, position) => total + quantity * prices[position], 0)}.00`;
  try { localStorage.setItem(cartKey, JSON.stringify(cart)); } catch { /* Storage is optional for local previews. */ }
}
function openCart() { overlay.hidden = false; document.body.classList.add('cart-open'); document.querySelector('.cart-close').focus(); }
function closeCart() { overlay.hidden = true; document.body.classList.remove('cart-open'); cartTrigger.focus(); }
document.addEventListener('click', event => {
  const add = event.target.closest('[data-add]');
  const change = event.target.closest('[data-change]');
  if (add) { cart[Number(add.dataset.add)]++; renderCart(); openCart(); }
  if (change) { const position = Number(change.dataset.change); cart[position] = Math.max(0, cart[position] + Number(change.dataset.delta)); renderCart(); }
});
cartTrigger.addEventListener('click', openCart);
document.querySelector('.cart-close').addEventListener('click', closeCart);
document.querySelector('.cart-backdrop').addEventListener('click', closeCart);
document.addEventListener('keydown', event => { if (event.key === 'Escape' && !overlay.hidden) closeCart(); });
document.querySelector('.checkout-button').addEventListener('click', () => { document.querySelector('.checkout-message').textContent = 'This is a demo storefront; checkout is not connected.'; });
document.querySelector('.newsletter-form').addEventListener('submit', event => { event.preventDefault(); document.querySelector('.form-message').textContent = 'Thanks! This demo form is not connected to a mailing list.'; });
renderCart();