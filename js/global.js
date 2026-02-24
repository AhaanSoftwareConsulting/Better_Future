let products = [];
  const CART_KEY = "offcanvas_cart";


function openSearch() {
  const box = document.getElementById("searchBox");
  box.classList.toggle("hidden");
  document.getElementById("searchInput").focus();
}

function closeSearch() {
    document.getElementById("searchBox").classList.add("hidden");
    document.getElementById("searchInput").value = "";
    searchProducts();
  }

function searchProducts() {
  const query = document
    .getElementById("searchInput")
    .value
    .toLowerCase();

  const results = document.getElementById("searchResults");
  const template = document.getElementById("search-item-template");

  results.innerHTML = "";

  if (query.length < 2) return;

  const matched = products.filter(p =>
    p.title.rendered.toLowerCase().includes(query)
  );

  matched.slice(0, 6).forEach((product, index) => {
    const clone = template.content.cloneNode(true);

    // IMAGE
    clone.querySelector("img").src =
      product._embedded?.["wp:featuredmedia"]?.[0]?.source_url || "";

    // TITLE
    clone.querySelector(".title").innerText =
      product.title.rendered;

    // PRICE (manual like grid)
    clone.querySelector(".price").innerText =
      MANUAL_PRICES[index]
        ? `$${MANUAL_PRICES[index].toLocaleString()}`
        : "";

    // CLICK → PRODUCT PAGE
    clone.firstElementChild.onclick = () => {
      window.location.href = product.link;
    };

    results.appendChild(clone);
  });
}

function openMobileSearch() {
  document.getElementById("mobileSearch").classList.remove("hidden");
  document.getElementById("mobileSearchInput").focus();
}

function closeMobileSearch() {
  document.getElementById("mobileSearch").classList.add("hidden");
  document.getElementById("mobileSearchInput").value = "";
  document.getElementById("mobileSearchResults").innerHTML = "";
}

function searchProductsMobile() {
  if (!products || products.length === 0) return;

  const input = document.getElementById("mobileSearchInput");
  const query = input.value.trim().toLowerCase();

  const results = document.getElementById("mobileSearchResults");
  const template = document.getElementById("search-item-template");

  results.innerHTML = "";

  if (query.length < 2) return;

  const matched = products.filter(p =>
    p.title?.rendered?.toLowerCase().includes(query)
  );

  matched.slice(0, 8).forEach((product, index) => {
    const clone = template.content.cloneNode(true);

    // IMAGE
    clone.querySelector("img").src =
      product._embedded?.["wp:featuredmedia"]?.[0]?.source_url || "";

    // TITLE
    clone.querySelector(".title").textContent =
      product.title.rendered;

    // PRICE
    clone.querySelector(".price").textContent =
      MANUAL_PRICES[index]
        ? `$${MANUAL_PRICES[index].toLocaleString()}`
        : "";

    clone.firstElementChild.onclick = () => {
      closeMobileSearch();
      window.location.href = product.link;
    };

    results.appendChild(clone);
  });
}






