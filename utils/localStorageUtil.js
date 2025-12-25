class LocalStorageUtil {
    constructor() {
        this.keyName = 'products';
    }

    //Метод позволяющий получить все продукты находящиеся в локальном хранилище
    getProducts() {
        const productsLocalStorage = localStorage.getItem(this.keyName);
        if(productsLocalStorage !== null) {
            return JSON.parse(productsLocalStorage);
        }
        return [];
    }
    //Добавление значение в локальное хранилище
    putProducts(id) {
        //Получаем массив данных
        let products = this.getProducts();
        //Состояние кнопки при удалении товара
        let pushProduct = false;
        //Находим совпадение
        const index = products.indexOf(id);
        //Если совпадение не найдено, значит записываем id в массив иначе удаляем
        if(index === -1) {
            products.push(id);
            //Состояние кнопки при добавлении товара
            pushProduct = true;
        } else {
            products.splice(index, 1);
        }
        
        localStorage.setItem(this.keyName, JSON.stringify(products));

        return {
            pushProduct: pushProduct,
            products: products
        }
    }
}

const localStorageUtil = new LocalStorageUtil();


/* localStorageUtil.putProducts('el1');
localStorageUtil.putProducts('el2'); */
