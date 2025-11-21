function getRandomColor() {
    // Генерируем случайные компоненты RGB
    let r = Math.floor(Math.random() * 256).toString(16);
    let g = Math.floor(Math.random() * 256).toString(16);
    let b = Math.floor(Math.random() * 256).toString(16);

    // Если число в hex меньше 2 символов, добавляем ведущий ноль
    if (r.length === 1) r = "0" + r;
    if (g.length === 1) g = "0" + g;
    if (b.length === 1) b = "0" + b;

    return "#" + r + g + b;
}

function createColorTable(rows, cols) {
    let table = document.createElement("table");

    for (let i = 0; i < rows; i++) {
        let tr = document.createElement("tr");
        for (let j = 0; j < cols; j++) {
            let td = document.createElement("td");
            let color = getRandomColor();
            td.style.backgroundColor = color;
            td.textContent = color; // чтобы видеть код цвета
            tr.appendChild(td);
        }
        table.appendChild(tr);
    }

    document.getElementById("colorTableContainer").appendChild(table);
}

// Создаём таблицу 5x5
createColorTable(5, 5);
