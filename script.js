document.addEventListener("DOMContentLoaded", () => {
  // Rang tugmalari va rasm almashish
  const models = ["S1", "GR", "VE", "TX", "PG"];
  
  models.forEach(model => {
    const colorButtons = document.querySelectorAll(`#color-selector-${model} .color-option-btn`);
    const thumbnails = document.querySelectorAll(`#gallery-${model} .thumbnail-img`);
    const mainImg = document.getElementById(`main-img-${model}`);
    const colorName = document.getElementById(`color-name-${model}`);
    
    colorButtons.forEach(btn => {
      btn.addEventListener("click", () => {
        // Barcha rang tugmalaridan "selected" olib tashlash
        colorButtons.forEach(b => b.classList.remove("selected"));
        btn.classList.add("selected");
        
        // Rasmni yangilash
        const color = btn.getAttribute("data-color");
        thumbnails.forEach(thumb => {
          thumb.classList.remove("active");
          if (thumb.getAttribute("data-color") === color) {
            thumb.classList.add("active");
            mainImg.src = thumb.src;
          }
        });
        
        // Rang nomini yangilash
        colorName.textContent = color.charAt(0).toUpperCase() + color.slice(1);
      });
    });
  });

   // Navbar badge elementi
        const badge = document.querySelector('.indicator-item');
        let orderCount = 0;

        // Barcha virtual ko'rik / buyurtma tugmalari
        const orderButtons = document.querySelectorAll('.virtual-btn');

        orderButtons.forEach(btn => {
            // Tugma matnini o'zgartirish
            btn.textContent = '💵 Buyurtma berish';

            // Click event
            btn.addEventListener('click', () => {
                alert('Buyurtma qilindi!');

                // Badge sonini oshirish
                orderCount++;
                badge.textContent = orderCount;
            });
        });

        // Barcha "Narx So'rash" tugmalari
    const priceButtons = document.querySelectorAll('.order-btn');

    priceButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            alert('Telefon: +998 90 943 42 42\nInstagram: @lux_motors');
        });
    });

    // Dropdowndagi menu linklarini scroll qilish
    const dropdownLinks = document.querySelectorAll('.dropdown-content a');

    dropdownLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault(); // default link ishlashini to‘xtatadi
            const targetId = link.textContent.replace(/\s+/g, '-').toUpperCase(); // masalan: "AURORA S1" -> "AURORA-S1"
            const targetSection = document.getElementById(targetId);
            if(targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

     // Badge tugmasini bosganda alert chiqarish
    badgeBtn.addEventListener('click', () => {
        alert(`Siz jami ${orderCount} ta buyurtma berdingiz!`);
    });
});
