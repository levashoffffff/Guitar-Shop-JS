function render() {
    //----HEADER
    //Получаем в переменную массив выбранных товаров
    const productsStore = localStorageUtil.getProducts();
    //Передаем длину полученного массива в метод render
    headerPage.render(productsStore.length);

    //----PRODUCTS
    productsPage.render();

}
//Отрисовываем SPINER
spinnerPage.render();

//В данный массив будут приходить данные с сервера
let CATALOG = [];

//Запрос на сервер для получения товаров
fetch('server/catalog.json')
    .then(res => res.json())
    .then(body => {
        CATALOG = body;
        //Сделаем задуржку чтобы увидеть SPINNER
        setTimeout(function () {
            //Скрываем SPINER
            spinnerPage.handleClear();
            //Отрисовка
            render();
        }, 1000);
    })
    .catch(error => {
        spinnerPage.handleClear();
        errorPage.render();
    });
