const products = [
  {
    name: "Rose Bouquet",
    price: "₹499",
    image: "images/bouquet1.jpg"
  },
  {
    name: "Tulip Special",
    price: "₹699",
    image: "images/bouquet2.jpg"
  },
  {
    name: "Luxury Mix",
    price: "₹999",
    image: "images/bouquet3.jpg"
  },
  {
    name: "Pink Romance",
    price: "₹799",
    image: "images/bouquet4.jpg"
  },
  {
    name: "White Grace",
    price: "₹649",
    image: "images/bouquet5.jpg"
  },
  {
    name: "Sunflower Bliss",
    price: "₹599",
    image: "images/bouquet6.jpg"
  },
  {
    name: "Royal Red",
    price: "₹899",
    image: "images/bouquet7.jpg"
  },
  {
    name: "Pastel Dream",
    price: "₹749",
    image: "images/bouquet8.jpg"
  },
  {
    name: "Velvet Bloom",
    price: "₹1099",
    image: "images/bouquet9.jpg"
  },
  {
    name: "Golden Glow",
    price: "₹1199",
    image: "images/bouquet10.jpg"
  },
  {
    name: "Blush Beauty",
    price: "₹849",
    image: "images/bouquet11.jpg"
  },
  {
    name: "Classic Elegance",
    price: "₹1299",
    image: "images/bouquet12.jpg"
  }
];

const container = document.getElementById("productList");

products.forEach(product => {
  const card = document.createElement("div");
  card.classList.add("card");

  card.innerHTML = `
    <span class="price">${product.price}</span>
    <img src="${product.image}">
    <h3>${product.name}</h3>
    <button onclick="orderNow('${product.name}')">Order Now</button>
  `;

  container.appendChild(card);
});

function orderNow(productName) {
  const url = `https://wa.me/91XXXXXXXXXX?text=I want to order ${productName}`;
  window.open(url, "_blank");
}

function scrollToSection() {
  document.getElementById("bouquets").scrollIntoView({ behavior: "smooth" });
}
document.querySelectorAll('nav a').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();

    const targetId = this.getAttribute('href');
    const targetSection = document.querySelector(targetId);

    window.scrollTo({
      top: targetSection.offsetTop - 50,
      behavior: 'smooth'
    });
  });
});
const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
  sections.forEach(sec => {
    const top = window.scrollY;
    const offset = sec.offsetTop - 200;
    const height = sec.offsetHeight;

    if (top >= offset && top < offset + height) {
      sec.classList.add("show");
    }
  });
});