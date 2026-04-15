// Кнопка трейлера
document.getElementById("playBtn").addEventListener("click", () => {
    alert("Здесь будет трейлер (можно вставить YouTube)");
});

// Добавление изображения по ссылке
function addImage() {
    const input = document.getElementById("imgUrl");
    const url = input.value;

    // Проверка: если пусто — ничего не делаем
    if (!url) return;

    // Создаём картинку
    const img = document.createElement("img");
    img.src = url;

    // Добавляем в галерею
    document.getElementById("gallery").appendChild(img);

    // Очищаем поле
    input.value = "";
}