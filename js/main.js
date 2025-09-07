document.addEventListener("DOMContentLoaded", () => {
  // ==== СЛАЙДЕР ====
  const sliderBox = document.querySelector(".slider-box");
  const dots = document.querySelectorAll(".dot");
  const totalSlides = dots.length;
  let currentIndex = 0;
  let slideInterval;

  function goToSlide(index) {
    sliderBox.style.transform = `translateX(-${index * 100}%)`;
    dots.forEach(dot => dot.classList.remove("active"));
    dots[index].classList.add("active");
    currentIndex = index;
  }

  function nextSlide() {
    const nextIndex = (currentIndex + 1) % totalSlides;
    goToSlide(nextIndex);
  }

  function startAutoSlide() {
    slideInterval = setInterval(nextSlide, 4000);
  }

  function stopAutoSlide() {
    clearInterval(slideInterval);
  }

  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      goToSlide(index);
      stopAutoSlide();
      startAutoSlide();
    });
  });

  goToSlide(0);
  startAutoSlide();

  // ==== ОСНОВНЫЕ ТАБЫ ====
  const tabs = document.querySelectorAll(".product__tabs .tab");
  const tabItems = document.querySelectorAll(".product__tabs .tab-item");

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      const id = tab.getAttribute("data-id");

      tabs.forEach(t => t.classList.remove("active"));
      tabItems.forEach(item => {
        item.classList.remove("active-tab");
        item.style.display = "none";
      });

      tab.classList.add("active");
      const activeTab = document.getElementById(id);
      if (activeTab) {
        activeTab.classList.add("active-tab");
        activeTab.style.display = "block";
      }
    });
  });

  const firstTab = document.querySelector(".product__tabs .tab");
  const firstTabContent = document.getElementById(firstTab?.getAttribute("data-id"));
  if (firstTab && firstTabContent) {
    firstTab.classList.add("active");
    firstTabContent.classList.add("active-tab");
    firstTabContent.style.display = "block";
  }

  // ==== ВЛОЖЕННЫЕ ТАБЫ ВНУТРИ .tab__products ====
  function initInnerTabs(container) {
    const innerTabs = container.querySelectorAll('.tab__product');
    const innerContents = container.querySelectorAll('.tab__product-content');

    innerTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const id = tab.getAttribute('data-id');

        innerTabs.forEach(t => t.classList.remove('active'));
        innerContents.forEach(c => {
          c.classList.remove('active-tab');
          c.style.display = 'none';
        });

        tab.classList.add('active');
        const contentToShow = container.querySelector(`.tab__product-content#${id}`);
        if (contentToShow) {
          contentToShow.classList.add('active-tab');
          contentToShow.style.display = 'block';
        }
      });
    });

    // Показать первую категорию по умолчанию
    if (innerTabs.length > 0) {
      const first = innerTabs[0];
      const firstId = first.getAttribute('data-id');
      const firstContent = container.querySelector(`.tab__product-content#${firstId}`);

      innerTabs.forEach(t => t.classList.remove('active'));
      innerContents.forEach(c => {
        c.classList.remove('active-tab');
        c.style.display = 'none';
      });

      first.classList.add('active');
      if (firstContent) {
        firstContent.classList.add('active-tab');
        firstContent.style.display = 'block';
      }
    }
  }

  // Инициализировать вложенные табы в каждой вкладке .tab-item
  document.querySelectorAll('.tab__products').forEach(initInnerTabs);


  // Ordenar por


const selects = document.querySelectorAll(".sort-select");

selects.forEach(select => {
  const container = select.closest(".tab__product-content");
  const productList = container.querySelector(".product-content__items");
  const originalProducts = Array.from(productList.children);

  select.addEventListener("change", () => {
    const value = select.value;
    if (value === "default") return;

    let sortedProducts = [...originalProducts];

    if (value === "price-asc") {
      sortedProducts.sort((a, b) => Number(a.dataset.price) - Number(b.dataset.price));
    } else if (value === "price-desc") {
      sortedProducts.sort((a, b) => Number(b.dataset.price) - Number(a.dataset.price));
    }

    // Анимация исчезновения
    productList.querySelectorAll(".product-content__item").forEach(item => {
      item.classList.add("fade-out");
    });

    setTimeout(() => {
      productList.innerHTML = "";
      sortedProducts.forEach(product => {
        product.classList.add("fade-in");
        productList.appendChild(product);
        setTimeout(() => product.classList.remove("fade-in"), 10);
      });
    }, 300);
  });
});
});
