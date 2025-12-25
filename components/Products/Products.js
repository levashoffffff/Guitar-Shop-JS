class Products {
    constructor() {
        this.classNameActive = 'products-element__btn_active';
        this.labelAdd = 'Добавить в корзину';
        this.labelRemove = 'Удалить из корзины';
    }
    
    //Метод смены состояния кнопки
    handleSetLocationStorage(element, id) {
        //Переменная будет принимать объект в котором 2 ключа pushProduct, products
        let {pushProduct, products} = localStorageUtil.putProducts(id);
        
        if(pushProduct) {
            element.classList.add(this.classNameActive);
            element.innerHTML = this.labelRemove;
        } else {
            element.classList.remove(this.classNameActive);
            element.innerHTML = this.labelAdd;
        }

        //Вызываем метод render при клике на кнопку, чтобы перерисовывалось числовое значение выбранных товаров
        headerPage.render(products.length);
    }

    render() {
        const productsStore = localStorageUtil.getProducts();
        let htmlCatalog = '';
        //Деструктуризация объекта
        CATALOG.forEach(({ id, name, price, img }) => {
            let activeClass = '';
            let activeText = '';

            //Если совпадение не найдено, то на кнопку нужно добавить запись "Добавить в корзину"
            if (productsStore.indexOf(id) === -1) {
                activeText = this.labelAdd;
            } else {
                activeClass = ' ' + this.classNameActive;
                activeText = this.labelRemove;
            }
            //По каждому проходу в цикле в htmlCatalog будут добавляться товары. this будет указывать на текущий товар по которому был клик
            htmlCatalog += `
                <li class="products-element">
                    <span class="products-element__name">${name}</span>
                    <img src="${img}" class="products-element__img"/>
                    <span class="products-element__price">
                        ⚡️ ${price.toLocaleString()} USD
                    </span>
                    <button class="products-element__btn${activeClass}" onclick="productsPage.handleSetLocationStorage(this, '${id}');">
                        ${activeText}
                    </button>
                </li>
            `;
        });

        //Оборачиваем в тег <ul>
        const html = `
            <ul class="products-container">
                ${htmlCatalog}
            </ul>
        `;

        //Обращаемся к блоку products и помещаем во внутрь разметку
        ROOT_PRODUCTS.innerHTML = html;
    }
}

const productsPage = new Products();
/* productsPage.render(); */