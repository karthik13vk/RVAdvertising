
// Data for Digital Solutions (derived from your provided structure)
const digitalProducts = {
    'visiting-cards': [
        {
            title: "Glossy Card",
            image: "assets/images/glossy_card.jpeg",
            details: "Qty: 1000 | Artboard 300 GSM | Glossy Lamination",
            pricing: "Single side: RS.650 | Double Side: RS.800",
            delivery: "Delivery: 4-5 days"
        },
        {
            title: "Synthetic Card",
            image: "assets/images/synthetic_card.jpeg",
            details: "Qty: 1000 | Non tearable sheet",
            pricing: "Single side: RS.950 | Double Side: RS.1200",
            delivery: "Delivery: 6-7 days"
        },
        {
            title: "Matt Card",
            image: "assets/images/matt_card.webp",
            details: "Qty: 1000 | Art board 300 GSM | Matt lamination",
            pricing: "Single side: RS.750 | Double Side: RS.900",
            delivery: "Delivery: 6-7 days"
        }
    ],
    'letterpad': { title: "Letter Pad", image: "assets/images/letterpadd.webp", qty: "1000", size: "A4" },
    'flyers': { title: "Flyers", image: "assets/images/flyers.webp", qty: "1000", size: "A4", qlty: "100GSM / 130GSM" },
    'billbooks': { title: "Bill Books", image: "assets/images/billbooks.jpg", qty: "1000", options: ["Single Color", "Multi Color"] },
    'envelopes': { title: "Envelope Cover", image: "assets/images/envelopes.jpg", qty: "Custom" },
    'invitations': { title: "Invitation", image: "assets/images/invitations.jpeg", qty: "1000" },
    'catalogue': { title: "Catalogue", image: "assets/images/catalogue.webp", qty: "Custom", options: ["Book type", "Portable type"] },
    'stickers': { title: "Stickers", image: "assets/images/stickers.jpg", shapes: ["Round", "Square", "Rectangle", "Heart"], size: "Customized" }
};

// Data for Large Format
const largeFormatData = {
    'solvent': {
        title: "Solvent Printing",
        image: "assets/images/solvennt.jpg", 
        items: ["Flex", "Star Flex", "Black Flex", "Reflector"],
        description: "High-durability outdoor solutions for long-term weather resistance."
    },
    'eco-solvent': {
        title: "Eco Solvent Printing",
        image: "assets/images/eco_solvent.jpg",
        items: ["Vinyl", "Etching"],
        description: "Eco-friendly, high-resolution applications with vibrant colors."
    },
    'uv-printing': {
        title: "UV Printing",
        image: "assets/images/uv_printing.webp",
        items: ["Backlite", "One Way Vision"],
        description: "Instant-dry technology offering superior scratch resistance."
    },
    'flatbed': {
        title: "Flat Bed UV Printing",
        image: "assets/images/flatbed.jpg",
        items: ["Sun Pack", "Acrylic"],
        description: "Direct-to-substrate printing for rigid materials with incredible precision."
    }
};

// Function to open Digital Solution Modals
function openProductModal(key) {
    const modal = document.getElementById('infoModal');
    const container = document.getElementById('modalContentArea');
    const product = digitalProducts[key];

    if (!product) return;

    // Special logic for Visiting Cards (Grid Layout)
    if (key === 'visiting-cards') {
        let gridHtml = `<div class="col-span-full mb-6"><h3 class="text-4xl font-black uppercase text-brand-red">Visiting Cards</h3></div>`;
        product.forEach(card => {
            gridHtml += `
            <div class="bg-black/50 border border-white/10 p-4 rounded-lg flex flex-col items-center text-center">
                <img src="${card.image}" class="w-full h-32 object-cover rounded mb-4" onerror="this.src='https://placehold.co/300x200?text=Card+Image'">
                <h4 class="font-bold text-white uppercase text-sm mb-2">${card.title}</h4>
                <p class="text-[10px] text-gray-400 mb-2">${card.details}</p>
                <p class="text-brand-red font-bold text-xs mb-2">${card.pricing}</p>
                <span class="text-[9px] uppercase tracking-tighter bg-white/10 px-2 py-1">${card.delivery}</span>
            </div>`;
        });
        container.className = "grid md:grid-cols-3 gap-6 items-start";
        container.innerHTML = gridHtml;
// ... (inside openProductModal function)
} else {
    // Standard Layout for other Digital products
    container.className = "grid md:grid-cols-2 gap-10 items-center";
    container.innerHTML = `
        <div class="relative group">
            <img src="${product.image}" alt="${product.title}" class="w-full rounded-lg border border-white/10" onerror="this.src='https://placehold.co/400x300?text=Product+Image'">
        </div>
        <div class="space-y-6">
            <h3 class="text-4xl font-black uppercase text-brand-red">${product.title}</h3>
            <div class="text-gray-300 space-y-2">
                ${product.qty ? `<p><strong>Qty:</strong> ${product.qty}</p>` : ''}
                ${product.size ? `<p><strong>Size:</strong> ${product.size}</p>` : ''}
                ${product.qlty ? `<p><strong>Quality:</strong> ${product.qlty}</p>` : ''}
                ${product.shapes ? `<p><strong>Shapes:</strong> ${product.shapes.join(', ')}</p>` : ''}
            </div>
            <button onclick="triggerUpload()" class="inline-block bg-brand-red px-8 py-3 font-bold uppercase text-xs tracking-widest hover:bg-red-700 transition mt-4">
                Upload image
            </button>
        </div>`;
}
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Function to open Large Format Modals
function openInfoModal(key) {
  const data = largeFormatData[key];
  if (!data) return;

  const container = document.getElementById('modalContentArea');
  const modal = document.getElementById('infoModal');

  container.className = "grid md:grid-cols-2 gap-10 items-center";
  container.innerHTML = `
    <div class="relative group">
      <img src="${data.image}" alt="${data.title}" class="w-full rounded-lg border border-white/10 shadow-2xl" onerror="this.src='https://placehold.co/600x400?text=Image+Coming+Soon'">
    </div>
    <div class="space-y-6">
      <h3 class="text-4xl font-black uppercase italic text-brand-red">${data.title}</h3>
      <p class="text-gray-400 font-light">${data.description}</p>
      <div class="grid grid-cols-2 gap-2">
        ${data.items.map(item => `
          <div class="flex items-center gap-3 font-bold uppercase tracking-widest text-[10px] md:text-sm">
            <span class="w-2 h-2 bg-brand-red"></span> ${item}
          </div>
        `).join('')}
      </div>
      <a href="#contact" onclick="closeModal()" class="inline-block bg-white text-black px-8 py-3 font-black uppercase text-xs mt-4 hover:bg-brand-red hover:text-white transition-all">Request Price</a>
    </div>
  `;

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('infoModal').classList.remove('active');
  document.body.style.overflow = 'auto';
}

// FAB Button Toggle Logic
const fabContainer = document.querySelector('.fab-container');
const fabMain = document.getElementById('fab-main');
if(fabMain) {
    fabMain.addEventListener('click', () => {
        fabContainer.classList.toggle('active');
    });
}

// Initialize Lucide Icons
lucide.createIcons();


// Function to handle the actual file upload (Logic for Digital)
function triggerUpload(productName) {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = (e) => {
        const file = e.target.files[0];
        if (file) {
            alert(`Selected "${file.name}" for ${productName}. \n\nYou can now fill the contact form to complete your request!`);
            // Optionally scroll to contact form
            closeModal();
            document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
        }
    };
    input.click();
}

// Updated Digital Solution Modal
function openProductModal(key) {
    const modal = document.getElementById('infoModal');
    const container = document.getElementById('modalContentArea');
    const product = digitalProducts[key];

    if (!product) return;

    if (key === 'visiting-cards') {
        let gridHtml = `<div class="col-span-full mb-6"><h3 class="text-4xl font-black uppercase text-brand-red">Visiting Cards</h3></div>`;
        product.forEach(card => {
            gridHtml += `
            <div class="bg-black/50 border border-white/10 p-4 rounded-lg flex flex-col items-center text-center">
                <img src="${card.image}" class="w-full h-32 object-cover rounded mb-4" onerror="this.src='https://placehold.co/300x200?text=Card+Image'">
                <h4 class="font-bold text-white uppercase text-sm mb-2">${card.title}</h4>
                <p class="text-[10px] text-gray-400 mb-2">${card.details}</p>
                <button onclick="triggerUpload('${card.title}')" class="bg-brand-red text-white text-[10px] px-3 py-1 uppercase font-bold hover:bg-red-700 transition">Upload Design</button>
            </div>`;
        });
        container.className = "grid md:grid-cols-3 gap-6 items-start";
        container.innerHTML = gridHtml;
    } else {
        container.className = "grid md:grid-cols-2 gap-10 items-center";
        container.innerHTML = `
            <div class="relative group">
                <img src="${product.image}" alt="${product.title}" class="w-full rounded-lg border border-white/10" onerror="this.src='https://placehold.co/400x300?text=Product+Image'">
            </div>
            <div class="space-y-6">
                <h3 class="text-4xl font-black uppercase text-brand-red">${product.title}</h3>
                <div class="text-gray-300 space-y-2">
                    ${product.qty ? `<p><strong>Qty:</strong> ${product.qty}</p>` : ''}
                    ${product.size ? `<p><strong>Size:</strong> ${product.size}</p>` : ''}
                </div>
                <div class="flex flex-col gap-3">
                    <button onclick="triggerUpload('${product.title}')" class="bg-brand-red px-8 py-3 font-bold uppercase text-xs tracking-widest hover:bg-red-700 transition">
                        Upload Image / Artwork
                    </button>
                    <a href="#contact" onclick="closeModal()" class="text-center border border-white/20 px-8 py-3 font-bold uppercase text-xs hover:border-brand-red transition">
                        Get Custom Quote
                    </a>
                </div>
            </div>`;
    }
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Updated Large Format Modal
function openInfoModal(key) {
  const data = largeFormatData[key];
  if (!data) return;

  const container = document.getElementById('modalContentArea');
  const modal = document.getElementById('infoModal');

  container.className = "grid md:grid-cols-2 gap-10 items-center";
  container.innerHTML = `
    <div class="relative group">
      <img src="${data.image}" alt="${data.title}" class="w-full rounded-lg border border-white/10 shadow-2xl" onerror="this.src='https://placehold.co/600x400?text=Image+Coming+Soon'">
    </div>
    <div class="space-y-6">
      <h3 class="text-4xl font-black uppercase italic text-brand-red">${data.title}</h3>
      <p class="text-gray-400 font-light">${data.description}</p>
      <div class="grid grid-cols-2 gap-2 mb-6">
        ${data.items.map(item => `
          <div class="flex items-center gap-3 font-bold uppercase tracking-widest text-[10px] md:text-sm">
            <span class="w-2 h-2 bg-brand-red"></span> ${item}
          </div>
        `).join('')}
      </div>
      <a href="#contact" onclick="closeModal()" class="inline-block w-full text-center bg-brand-red text-white px-8 py-4 font-black uppercase text-sm tracking-widest hover:bg-red-700 transition-all">
        Get A Quote Now
      </a>
    </div>
  `;

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}


 const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  menuToggle.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });

  // Close menu when a link is clicked
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
    });
  });


//Gallery

const slider = document.querySelector('.no-scrollbar');
let isDown = false;
let startX;
let scrollLeft;

slider.addEventListener('mousedown', (e) => {
  isDown = true;
  slider.classList.add('active');
  startX = e.pageX - slider.offsetLeft;
  scrollLeft = slider.scrollLeft;
});

slider.addEventListener('mouseleave', () => {
  isDown = false;
});

slider.addEventListener('mouseup', () => {
  isDown = false;
});

slider.addEventListener('mousemove', (e) => {
  if (!isDown) return;
  e.preventDefault();
  const x = e.pageX - slider.offsetLeft;
  const walk = (x - startX) * 2; // Adjust scroll speed
  slider.scrollLeft = scrollLeft - walk;
});

