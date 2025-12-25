class Shopping {

    //Метод закрытия корзины
    handleClear() {
        ROOT_SHOPPING.innerHTML = '';
    }

    render() {
        //Получаем все товары из локального хранилища
        const productsStore = localStorageUtil.getProducts();
        //Разметка для вставки в основной блок
        let htmlCatalog = '';
        //Блок суммы
        let sumCatalog = 0;

        //Перебираем весь каталог, но картинки не нужно
        CATALOG.forEach(({ id, name, price }) => {
            //Если условие не равно -1 (нашло совпадение) значит этот товар необходимо отобразить в корзине
            if(productsStore.indexOf(id) !== -1) {
                htmlCatalog += `
                    <tr>
                        <td class="shopping-element__name">⚡ ${name}</td>
                        <td class="shopping-element__price">${price.toLocaleString()} USD</td>
                    </tr>
                `;
                sumCatalog += price;
            }
        });

        //Основной блок разметки
        const html = `
            <div class="shopping-container">
                <div class="shopping__close" onclick="shoppingPage.handleClear()"></div>
                <table>
                    ${htmlCatalog}
                    <tr>
                        <td class="shopping-element__name">💥 Сумма</td>
                        <td class="shopping-element__price">${sumCatalog.toLocaleString()} USD</td>
                    </tr>
                </table>
            </div>
        `;
        ROOT_SHOPPING.innerHTML = html;
    }

}

const shoppingPage = new Shopping();