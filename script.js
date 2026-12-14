
/* اطلاعات محصولات فروشگاه */
const products = [

    {
        id: 1,
        name: "هدفون بی سیم",
        price: 2000000,
        image: "images/hedphone.jpg",
        description: "هدفون بی سیم با طراحی ساده و کیفیت صدای مناسب."
    },

    {
        id: 2,
        name: "ساعت هوشمند",
        price: 3000000,
        image: "images/watch.jpg",
        description: "ساعت هوشمند با طراحی زیبا و امکانات کاربردی."
    },

    {
        id: 3,
        name: "گوشی موبایل",
        price: 20000000,
        image: "images/mobile.jpg",
        description: "گوشی موبایل با طراحی مدرن و امکانات مناسب."
    }

];


/* دریافت اطلاعات سبد خرید */
function getCart() {

    return JSON.parse(localStorage.getItem("cart")) || [];

}


/* ذخیره اطلاعات سبد خرید */
function saveCart(cart) {

    localStorage.setItem("cart", JSON.stringify(cart));

}


/* نمایش تعداد محصولات در هدر */
function updateCartCount() {

    const cart = getCart();

    let count = 0;

    for (let i = 0; i < cart.length; i++) {

        count = count + cart[i].quantity;

    }

    const cartCount = document.querySelector("#cartCount");

    if (cartCount != null) {

        cartCount.textContent = count;

    }

}


/* اضافه کردن محصول به سبد خرید */
function addToCart(product) {

    let cart = getCart();

    let found = false;

    for (let i = 0; i < cart.length; i++) {

        if (cart[i].id == product.id) {

            cart[i].quantity = cart[i].quantity + 1;

            found = true;

        }

    }

    if (found == false) {

        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });

    }

    saveCart(cart);

    updateCartCount();

}


/* نمایش قیمت به شکل فارسی */
function formatPrice(price) {

    return price.toLocaleString("fa-IR") + " تومان";

}


/* نمایش جزئیات محصول */
const productDetails = document.querySelector("#productDetails");

if (productDetails != null) {

    const productId = Number(new URLSearchParams(window.location.search).get("id"));

    const selectedProduct = products.find(function(product) {

        return product.id == productId;

    });


    if (selectedProduct != null) {

        document.querySelector("#productImage").src = selectedProduct.image;

        document.querySelector("#productName").textContent = selectedProduct.name;

        document.querySelector("#productDescription").textContent = selectedProduct.description;

        document.querySelector("#productPrice").textContent = formatPrice(selectedProduct.price);


        /* دکمه افزودن به سبد خرید */
        document.querySelector("#addButton").addEventListener("click", function() {

            addToCart(selectedProduct);

            document.querySelector("#message").textContent = "محصول به سبد خرید اضافه شد.";

        });

    } else {

        productDetails.textContent = "محصول مورد نظر پیدا نشد.";

    }

}


/* نمایش محصولات داخل سبد خرید */
const cartItems = document.querySelector("#cartItems");

if (cartItems != null) {

    function showCart() {

        const cart = getCart();

        let total = 0;

        cartItems.innerHTML = "";


        if (cart.length == 0) {

            cartItems.textContent = "سبد خرید شما خالی است.";

        } else {

            for (let i = 0; i < cart.length; i++) {

                total = total + cart[i].price * cart[i].quantity;

                cartItems.innerHTML += `

                    <div class="cart-item">

                        <img src="${cart[i].image}" alt="${cart[i].name}">

                        <div>

                            <h3>${cart[i].name}</h3>

                            <p>قیمت: ${formatPrice(cart[i].price)}</p>

                            <p>تعداد: ${cart[i].quantity}</p>

                            <button class="remove-button" data-id="${cart[i].id}">
                                حذف محصول
                            </button>

                        </div>

                    </div>

                `;

            }

        }


        document.querySelector("#totalPrice").textContent = formatPrice(total);


        /* دکمه های حذف محصول */
        const removeButtons = document.querySelectorAll(".remove-button");

        removeButtons.forEach(function(button) {

            button.addEventListener("click", function() {

                const id = Number(this.dataset.id);

                let newCart = getCart();

                newCart = newCart.filter(function(item) {

                    return item.id != id;

                });

                saveCart(newCart);

                showCart();

                updateCartCount();

            });

        });

    }

    showCart();

}


/* جستجوی محصولات در صفحه اصلی */
const searchButton = document.querySelector("#searchButton");

if (searchButton != null) {

    searchButton.addEventListener("click", function() {

        const searchInput = document.querySelector("#searchInput");

        const searchValue = searchInput.value.trim();

        const cards = document.querySelectorAll(".card");

        const message = document.querySelector("#message");

        if (searchValue == "") {

            message.textContent = "لطفا نام محصول را وارد کنید.";

        } else {

            let found = false;

            cards.forEach(function(card) {

                const name = card.querySelector("h3").textContent;

                if (name.includes(searchValue)) {

                    card.style.display = "block";

                    found = true;

                } else {

                    card.style.display = "none";

                }

            });

            if (found == true) {

                message.textContent = "محصول مورد نظر پیدا شد.";

            } else {

                message.textContent = "محصولی پیدا نشد.";

            }

        }

    });

}


/* اجرای تابع تعداد سبد خرید */
updateCartCount();
