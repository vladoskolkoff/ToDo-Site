const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");

function AddTask(){
    if(inputBox.value === ''){ // если ввод пустой, то
        alert("Напиши что-нибудь");
    } else {
        let li = document.createElement("li");
        li.innerHTML = inputBox.value;
        li.classList.add("fade-in"); //  анимация появления
        listContainer.appendChild(li);
        let span = document.createElement("span");
        span.innerHTML = "\u00d7"; // крестик для удаления задачи
        li.appendChild(span);
    }
    inputBox.value = '';
    saveData(); // вызов ф-ии сохранения задач (localStorage)
}

// добавление задачи при нажатии клавиши Enter
inputBox.addEventListener("keydown", function(e) {
    if (e.key === "Enter") {
        AddTask();
    }
});

// обработка кликов: отметка выполненной задачи или её удаление
listContainer.addEventListener("click", function(e){
    if(e.target.tagName === "LI" && !e.target.isContentEditable){
        e.target.classList.toggle("checked");
        saveData();
    } else if(e.target.tagName === "SPAN"){
        let li = e.target.parentElement;
        li.classList.add("fade-out"); //  анимация исчезновения
        li.addEventListener("animationend", function() {
            li.remove();
            saveData();
        });
    }
}, false);

// редактирование задачи: по двойному клику
listContainer.addEventListener("dblclick", function(e){
    if(e.target.tagName === "LI"){
        e.target.setAttribute("contenteditable", "true");
        e.target.focus();
    }
});

// при потере фокуса выключаем режим редактирования и сохраняем изменения
listContainer.addEventListener("blur", function(e){
    if(e.target.tagName === "LI" && e.target.isContentEditable){
        e.target.removeAttribute("contenteditable");
        saveData();
    }
}, true);

// завершаем редактирование при нажатии Enter
listContainer.addEventListener("keydown", function(e){
    if(e.target.tagName === "LI" && e.target.isContentEditable && e.key === "Enter"){
        e.preventDefault();
        e.target.blur();
    }
});

function saveData(){
    localStorage.setItem("data", listContainer.innerHTML);
}

function showTask(){
    listContainer.innerHTML = localStorage.getItem("data");
}

showTask();

