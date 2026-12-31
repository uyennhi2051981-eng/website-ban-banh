
const filterButtons = document.querySelectorAll(
    "#filterButtons button"
);

const productItems = document.querySelectorAll(
    ".product-item"
);

const searchInput = document.getElementById("searchInput");

let currentFilter = "all";

// LỌC VÀ TÌM KIẾM SẢN PHẨM
function filterProducts() {

    const keyword = searchInput.value.trim().toLowerCase();

    let visibleCount = 0;

    productItems.forEach(item => {

        const matchesFilter =
            currentFilter === "all" ||
            item.classList.contains(currentFilter);

        const matchesSearch =
            item.dataset.name.includes(keyword);

        const show = matchesFilter && matchesSearch;

        item.classList.toggle("hidden-product", !show);

        if (show) {
            visibleCount++;
        }

    });

    document.getElementById("noResult").hidden =
        visibleCount !== 0;
}

// CHỌN DANH MỤC
filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        currentFilter = button.dataset.filter;

        filterProducts();

    });

});

// TÌM KIẾM
searchInput.addEventListener("input", filterProducts);

document.getElementById("searchForm").addEventListener(
    "submit",
    event => {

        event.preventDefault();

        filterProducts();

        document.getElementById("cacbanh").scrollIntoView({
            behavior: "smooth"
        });

    }
);

// ĐẶT BÁNH
let cartCount = 0;

document.querySelectorAll(".add-cart").forEach(button => {

    button.addEventListener("click", () => {

        cartCount++;

        alert(
            "Đã thêm " + button.dataset.name +
            " vào giỏ hàng!"
        );

    });

});

// ĐĂNG KÝ NHẬN TIN
document.getElementById("newsletterForm").addEventListener(
    "submit",
    event => {

        event.preventDefault();

        document.getElementById("newsletterMessage").textContent =
            "Cảm ơn bạn đã đăng ký nhận tin!";

        event.target.reset();

    }
);
