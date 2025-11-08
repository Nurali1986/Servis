let currentLang = 'ru';
let map, markersLayer, markerMap = {};
let mapInitialized = false;
let resizeObserver;

// Language functions
function changeLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  updateTexts();
  updateCategories();
  updateServices();
  updateLangToggle();
}

function updateTexts() {
  // Update all elements with data-i18n attribute
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[currentLang][key]) {
      el.textContent = translations[currentLang][key];
    }
  });
  
  // Update placeholder texts
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (translations[currentLang][key]) {
      el.placeholder = translations[currentLang][key];
    }
  });
}

function updateLangToggle() {
  const toggle = document.getElementById('langToggle');
  if (toggle) {
    toggle.textContent = currentLang.toUpperCase();
  }
}

function updateCategories() {
  renderCategoryPills();
  renderGridCategories();
  initializeCategories();
}

function updateServices() {
  renderCards(services[currentLang]);
  updateMapMarkers();
}

function updateMapMarkers() {
  if (markersLayer && mapInitialized) {
    markersLayer.clearLayers();
    services[currentLang].forEach(s => {
      const m = L.marker([s.lat, s.lng]).addTo(markersLayer);
      m.bindPopup(`<strong>${s.name}</strong><br>${s.category}<br>${s.address}<br><button onclick="bookService(${s.id})">${translations[currentLang].book}</button>`);
      markerMap[s.id] = m;
    });
  }
}

// Initialize application
document.addEventListener("DOMContentLoaded", () => {
  console.log("DOM loaded, initializing app...");
  
  // Language toggle
  const langToggle = document.getElementById('langToggle');
  if (langToggle) {
    langToggle.addEventListener('click', () => {
      const langs = ['ru', 'uz', 'en'];
      const currentIndex = langs.indexOf(currentLang);
      const nextLang = langs[(currentIndex + 1) % langs.length];
      changeLanguage(nextLang);
    });
  }

  // Initialize map first
  initMap();
  
  // Then initialize other components
  renderCategoryPills();
  renderGridCategories();
  renderCards(services[currentLang]);
  setupSearch();
  initializeCategories();
});

function initMap(){
  const mapElement = document.getElementById('map');
  if (!mapElement) {
    console.error('Map container not found!');
    return;
  }

  try {
    map = L.map('map').setView([41.3148, 69.2797], 14);
    
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);

    markersLayer = L.layerGroup().addTo(map);
    mapInitialized = true;

    // Add markers
    services[currentLang].forEach(s => {
      const m = L.marker([s.lat, s.lng]).addTo(markersLayer);
      m.bindPopup(`<strong>${s.name}</strong><br>${s.category}<br>${s.address}<br><button onclick="bookService(${s.id})">${translations[currentLang].book}</button>`);
      markerMap[s.id] = m;
    });

    // Location button
    const locateBtn = L.control({ position: 'topleft' });
    locateBtn.onAdd = function(map) {
      const div = L.DomUtil.create('div', 'locate-btn leaflet-bar');
      div.innerHTML = '📍';
      div.title = translations[currentLang].location;
      div.style.cursor = 'pointer';
      div.style.background = '#fff';
      div.style.padding = '6px';
      div.style.borderRadius = '4px';
      div.style.boxShadow = '0 1px 5px rgba(0,0,0,0.4)';
      div.onclick = function() {
        if (navigator.geolocation) {
          navigator.geolocation.getCurrentPosition(pos => {
            const { latitude, longitude } = pos.coords;
            const userMarker = L.marker([latitude, longitude], {
              icon: L.icon({
                iconUrl: 'https://cdn-icons-png.flaticon.com/512/854/854878.png',
                iconSize: [30, 30]
              })
            })
              .addTo(map)
              .bindPopup(translations[currentLang].location + ' 🧍‍♂️')
              .openPopup();
            map.setView([latitude, longitude], 15);
          }, () => alert('❌ ' + translations[currentLang].locationError));
        } else {
          alert(translations[currentLang].browserError);
        }
      };
      return div;
    };
    locateBtn.addTo(map);

    setTimeout(() => {
      if (map) map.invalidateSize();
    }, 500);
    
    console.log("Map initialized successfully");
  } catch (error) {
    console.error("Error initializing map:", error);
  }
}

// Category management functions
function initializeCategories() {
  createCategoryHTML();
  renderCategories();
  setupCategoryDropdown();
  handleCategoryResize();
}

function setupResizeObserver() {
  if (resizeObserver) {
    resizeObserver.disconnect();
  }

  const container = document.querySelector('.categories-section');
  if (container && 'ResizeObserver' in window) {
    resizeObserver = new ResizeObserver(() => {
      updateCategoryVisibility();
    });
    resizeObserver.observe(container);
  }
}

function createCategoryHTML() {
  const searchArea = document.querySelector('.search-area');
  if (!searchArea) {
    console.error('Search area not found');
    return;
  }

  // Avvalgi categories section ni o'chirish
  const oldCategoriesSection = document.querySelector('.categories-section');
  if (oldCategoriesSection) {
    oldCategoriesSection.remove();
  }

  // Yangi categories section yaratish
  const categoriesSection = document.createElement('div');
  categoriesSection.className = 'categories-section';
  
  const categoryRow = document.createElement('div');
  categoryRow.className = 'category-row';
  categoryRow.id = 'categoryRow';
  
  const categoryDropdown = document.createElement('div');
  categoryDropdown.className = 'category-dropdown';
  categoryDropdown.id = 'categoryDropdown';
  categoryDropdown.style.display = 'none'; // Boshlang'ich holatda yashirish
  
  categoryDropdown.innerHTML = `
    <button class="dropdown-toggle" id="dropdownToggle">
      <span data-i18n="more">Ещё</span>
      <span class="dropdown-arrow">▼</span>
    </button>
    <div class="dropdown-menu" id="dropdownMenu"></div>
  `;
  
  categoriesSection.appendChild(categoryRow);
  categoriesSection.appendChild(categoryDropdown);
  
  // Quick-search dan keyin qo'shish
  const quickSearch = document.querySelector('.quick-search');
  if (quickSearch && quickSearch.parentNode) {
    quickSearch.parentNode.insertBefore(categoriesSection, quickSearch.nextSibling);
  }
  
  console.log('Categories HTML created');
}

function renderCategories() {
  const row = document.getElementById("categoryRow");
  const dropdownMenu = document.getElementById("dropdownMenu");
  
  if (!row) return;
  
  row.innerHTML = "";
  if (dropdownMenu) dropdownMenu.innerHTML = "";
  
  categories[currentLang].forEach((cat) => {
    const btn = document.createElement("div");
    btn.className = "category-pill";
    btn.textContent = cat;
    btn.dataset.category = cat;
    btn.addEventListener("click", () => {
      filterByCategory(cat);
    });
    row.appendChild(btn);
  });
  
  setTimeout(() => {
    updateCategoryVisibility();
    updateDropdownText();
  }, 150);
}
function setupCategoryDropdown() {
  const dropdownToggle = document.getElementById("dropdownToggle");
  const dropdownMenu = document.getElementById("dropdownMenu");
  
  if (!dropdownToggle || !dropdownMenu) return;
  
  const newToggle = dropdownToggle.cloneNode(true);
  dropdownToggle.parentNode.replaceChild(newToggle, dropdownToggle);
  
  const newMenu = dropdownMenu.cloneNode(true);
  dropdownMenu.parentNode.replaceChild(newMenu, dropdownMenu);
  
  newToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    e.preventDefault();
    newToggle.classList.toggle("active");
    newMenu.classList.toggle("active");
  });
  
  document.addEventListener("click", (e) => {
    if (!newToggle.contains(e.target) && !newMenu.contains(e.target)) {
      newToggle.classList.remove("active");
      newMenu.classList.remove("active");
    }
  });
  
  newMenu.addEventListener("click", (e) => {
    e.stopPropagation();
  });
}

function updateDropdownText() {
  const dropdownToggle = document.getElementById("dropdownToggle");
  if (!dropdownToggle) return;
  
  const dropdownText = dropdownToggle.querySelector('span');
  if (dropdownText) {
    dropdownText.textContent = translations[currentLang].more;
  }
}

function updateCategoryVisibility() {
  const categoryPills = document.querySelectorAll('.category-row .category-pill');
  const dropdownMenu = document.getElementById('dropdownMenu');
  const dropdownContainer = document.querySelector('.category-dropdown');
  
  if (!categoryPills.length || !dropdownMenu || !dropdownContainer) {
    console.log('Category elements not found');
    return;
  }
  
  const container = document.querySelector('.categories-section');
  if (!container) {
    console.log('Categories section not found');
    return;
  }
  
  // Container kengligini olish
  const containerWidth = container.offsetWidth;
  console.log('Container width:', containerWidth);
  
  // Dropdown tugmasining kengligi
  const dropdownBtn = document.getElementById('dropdownToggle');
  let dropdownBtnWidth = 0;
  
  if (dropdownBtn) {
    // Dropdown tugmasini vaqtincha ko'rsatish va kengligini o'lchash
    dropdownBtn.style.display = 'flex';
    dropdownBtnWidth = dropdownBtn.offsetWidth + 20; // margin bilan
    dropdownBtn.style.display = 'none'; // O'lchagandan keyin yashirish
  }
  
  let availableWidth = containerWidth - dropdownBtnWidth;
  let visibleCount = 0;
  let currentWidth = 0;
  
  console.log('Available width:', availableWidth, 'Dropdown width:', dropdownBtnWidth);
  
  // Barcha kategoriyalarni ko'rsatish
  categoryPills.forEach(pill => {
    pill.style.display = 'flex';
    pill.style.visibility = 'visible';
    pill.style.opacity = '1';
  });
  
  // Qancha kategoriya sig'ishini hisoblash
  for (let i = 0; i < categoryPills.length; i++) {
    const pill = categoryPills[i];
    const pillWidth = pill.offsetWidth + 8; // gap bilan
    
    if (currentWidth + pillWidth <= availableWidth) {
      currentWidth += pillWidth;
      visibleCount++;
    } else {
      pill.style.display = 'none';
    }
  }
  
  console.log('Visible categories:', visibleCount, 'Total:', categoryPills.length);
  
  // Dropdown menyuni yangilash
  dropdownMenu.innerHTML = '';
  let hasHiddenCategories = false;
  
  categoryPills.forEach((pill, index) => {
    if (index >= visibleCount) {
      hasHiddenCategories = true;
      const clonedPill = pill.cloneNode(true);
      clonedPill.style.display = 'flex';
      clonedPill.style.width = 'auto';
      clonedPill.addEventListener('click', function(e) {
        e.stopPropagation();
        const category = this.dataset.category || this.textContent;
        filterByCategory(category);
        const dropdownToggle = document.getElementById("dropdownToggle");
        const dropdownMenu = document.getElementById("dropdownMenu");
        if (dropdownToggle) dropdownToggle.classList.remove("active");
        if (dropdownMenu) dropdownMenu.classList.remove("active");
      });
      dropdownMenu.appendChild(clonedPill);
    }
  });
  
  // Dropdown ni ko'rsatish/yashirish
  if (hasHiddenCategories && visibleCount > 0) {
    dropdownContainer.style.display = 'block';
    if (dropdownBtn) {
      dropdownBtn.style.display = 'flex';
    }
    updateDropdownText();
    console.log('Dropdown shown');
  } else {
    dropdownContainer.style.display = 'none';
    console.log('Dropdown hidden');
  }
}

// DOM yuklanganda ishga tushirish
document.addEventListener("DOMContentLoaded", () => {
  console.log("DOM loaded, initializing app...");
  
  // Language toggle
  const langToggle = document.getElementById('langToggle');
  if (langToggle) {
    langToggle.addEventListener('click', () => {
      const langs = ['ru', 'uz', 'en'];
      const currentIndex = langs.indexOf(currentLang);
      const nextLang = langs[(currentIndex + 1) % langs.length];
      changeLanguage(nextLang);
    });
  }

  // Dastlabki ishga tushirish
  initMap();
  renderCategoryPills();
  renderGridCategories();
  renderCards(services[currentLang]);
  setupSearch();
  
  // Kategoriyalarni biroz kechiktrish bilan ishga tushirish
  setTimeout(() => {
    initializeCategories();
  }, 500);
});


function handleCategoryResize() {
  let resizeTimeout;
  
  const handleResize = () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      updateCategoryVisibility();
    }, 250);
  };
  
  window.addEventListener('resize', handleResize);
  setTimeout(updateCategoryVisibility, 200);
}

function filterByCategory(category) {
  // Remove active class from all pills
  document.querySelectorAll('.category-pill').forEach(pill => {
    pill.classList.remove('active');
  });
  
  // Add active class to clicked pill
  const allPills = document.querySelectorAll('.category-pill');
  allPills.forEach(pill => {
    const pillCategory = pill.dataset.category || pill.textContent;
    if (pillCategory === category) {
      pill.classList.add('active');
    }
  });
  
  // Filter services
  const filtered = services[currentLang].filter(s => s.category === category);
  renderCards(filtered.length ? filtered : services[currentLang]);
  if (mapInitialized) {
    fitAndShow(filtered.length ? filtered : services[currentLang]);
  }
}

// Update language function
const originalChangeLanguage = changeLanguage;
window.changeLanguage = function(lang) {
  originalChangeLanguage(lang);
  
  setTimeout(() => {
    renderCategories();
    setupCategoryDropdown();
    updateCategoryVisibility();
  }, 100);
};



// Rest of your existing functions remain the same...
function renderCategoryPills(){
  const row = document.getElementById("categoryRow");
  if (!row) return;
  
  row.innerHTML = "";
  categories[currentLang].forEach(cat => {
    const btn = document.createElement("div");
    btn.className = "category-pill";
    btn.textContent = cat;
    btn.addEventListener("click", ()=>{
      document.querySelectorAll(".category-pill").forEach(p=>p.classList.remove("active"));
      btn.classList.add("active");
      const filtered = services[currentLang].filter(s=>s.category===cat);
      renderCards(filtered);
      if (mapInitialized) {
        fitAndShow(filtered);
      }
    });
    row.appendChild(btn);
  });
}

function renderGridCategories(){
  const grid = document.getElementById("gridCategories");
  if (!grid) return;
  
  grid.innerHTML = "";
  categories[currentLang].forEach(cat=>{
    const el=document.createElement("div");
    el.className="cat";
    el.innerHTML=`<img src="https://picsum.photos/seed/${encodeURIComponent(cat)}/120/120" alt="${cat}" />
      <div style="font-weight:600;margin-top:6px">${cat}</div>`;
    el.addEventListener("click",()=>{
      const filtered=services[currentLang].filter(s=>s.category===cat);
      renderCards(filtered);
      if (mapInitialized) {
        fitAndShow(filtered);
      }
    });
    grid.appendChild(el);
  });
}

function renderCards(list){
  const row=document.getElementById("cardsRow");
  if (!row) return;
  
  row.innerHTML="";
  list.forEach(s=>{
    const card=document.createElement("div");
    card.className="card";
    card.innerHTML=`
      <img src="${s.img}" alt="${s.name}">
      <h4>${s.name}</h4>
      <p>${s.category} • ${s.address}</p>
      <div style="margin-top:6px;color:#f39c12">★ ${s.rating} (${s.reviews})</div>
      <div class="actions">
        <button class="btn small" onclick="zoomTo(${s.lat},${s.lng})">${translations[currentLang].route}</button>
        <button class="btn small" onclick="bookService(${s.id})">${translations[currentLang].book}</button>
      </div>`;
    row.appendChild(card);
  });
}

function setupSearch(){
  const input=document.getElementById("searchInput");
  const btn=document.getElementById("searchBtn");
  if (!input || !btn) return;
  
  btn.addEventListener("click",()=>doSearch(input.value));
  input.addEventListener("keydown",e=>{if(e.key==='Enter')doSearch(input.value)});
}

function doSearch(q){
  const term=q.trim().toLowerCase();
  const filtered=services[currentLang].filter(s=>
    s.name.toLowerCase().includes(term) || 
    s.category.toLowerCase().includes(term) ||
    s.address.toLowerCase().includes(term)
  );
  renderCards(filtered.length?filtered:services[currentLang]);
  if (mapInitialized) {
    fitAndShow(filtered.length?filtered:services[currentLang]);
  }
}

function fitAndShow(list){
  if (!markersLayer || !mapInitialized) return;
  
  markersLayer.clearLayers();
  list.forEach(s=>{
    const m=L.marker([s.lat,s.lng]).addTo(markersLayer);
    m.bindPopup(`<strong>${s.name}</strong><br>${s.category}<br>${s.address}<br><button onclick="bookService(${s.id})">${translations[currentLang].book}</button>`);
  });
  if(list.length){
    const group=list.map(s=>[s.lat,s.lng]);
    map.fitBounds(group,{padding:[60,60]});
  }
}

function zoomTo(lat,lng){ 
  if (mapInitialized) {
    map.setView([lat,lng],16); 
  }
}

function bookService(id){
  const s=services[currentLang].find(x=>x.id===id);
  alert(`${translations[currentLang].book}: ${s.name}`);
}

window.zoomTo=zoomTo;
window.bookService=bookService;

// Menu toggle function
const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

if (menuBtn && navMenu) {
  menuBtn.addEventListener("click", () => {
    navMenu.classList.toggle("active");
    menuBtn.classList.toggle("active");
  });
}


/*-----------------------------*/

