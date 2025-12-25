class Header {
    
    //Метод для открытия страницы корзины
    handlerOpenShoppingPage() {
        shoppingPage.render();
    }

    render(count) {
        const html = `
            <div class="header-container">
                <div class="header-counter" onclick="headerPage.handlerOpenShoppingPage();">
                    🔥 ${count}
                </div>
            </div>
        `;

        ROOT_HEADER.innerHTML = html;
    }
}

const headerPage = new Header();

//ВЫНЕСЛИ ОТРИСОВКУ В INDEX.JS
/* //Получаем в переменную массив выбранных товаров
const productsStore = localStorageUtil.getProducts();

//Передаем длину полученного массива в метод render
headerPage.render(productsStore.length); */
