let todoRootContEl = document.getElementById("todoRootCont");
let userInEl = document.getElementById("userIn");
let erroeMsgEl = document.getElementById("errorMsg");


//Fetching TODO from local storage
function getTodoList() {

    let data = localStorage.getItem("myTodoList");

    if (data === null) {
        return [];
    }
    else {
        return JSON.parse(localStorage.getItem("myTodoList"));
    }
}


//Initialize the TODO
let todoList = getTodoList();


//Handle Checkbox change
function onTodoStatusChange(isChecked, titleId) {

    let myTitle = document.getElementById(titleId);

    if (isChecked) {
        myTitle.style.textDecoration = "line-through";
    } else {
        myTitle.style.textDecoration = "none";
    }

    let myId = titleId.slice(5);

    for (each of todoList) {
        if (each.id == myId) {
            if (each.isChecked) {
                each.isChecked = false;
            }
            else {
                each.isChecked = true;
            }
        }
    }
}


function onDeleteTodo(todoId) {
    let todoEl = document.getElementById(todoId);
    todoRootContEl.removeChild(todoEl);

    let myId = todoId.slice(4);

    todoList = todoList.filter(function (each){
        return each.id != myId;
    })
}


//Create and Display each todo item
function createAndAppendtodo(todo) {

    let checkboxId = "checkbox" + todo.id;
    let titleId = "title" + todo.id;
    let todoId = "todo" + todo.id

    let listitem = document.createElement("li");
    listitem.classList.add("list-cont");
    listitem.id = todoId;
    todoRootContEl.appendChild(listitem);

    let checkboxEl = document.createElement("input");
    checkboxEl.type = "checkbox";
    checkboxEl.id = checkboxId;
    if (todo.isChecked) {
        checkboxEl.checked = true;
    }
    checkboxEl.onclick = function () {
        onTodoStatusChange(checkboxEl.checked, titleId);
    }
    listitem.appendChild(checkboxEl);

    let labelEl = document.createElement("label");
    labelEl.classList.add("label-cont");
    labelEl.htmlFor = checkboxId;
    listitem.appendChild(labelEl);

    let titleEl = document.createElement("h3");
    titleEl.textContent = todo.title;
    titleEl.id = titleId;
    if (todo.isChecked) {
        titleEl.style.textDecoration = "line-through";
    }
    labelEl.appendChild(titleEl);

    let deletebtn = document.createElement("button");
    deletebtn.classList.add("dlt-btn");
    deletebtn.onclick = function () {
        onDeleteTodo(todoId);
    }
    labelEl.appendChild(deletebtn);

    let detIconEl = document.createElement("i");
    detIconEl.classList.add("fa-solid", "fa-trash");

//Add a new todo
function onAddNewTodo() {

    let title = userInEl.value;
    let lenOfTodo = todoList.length + 1;

    if (title === "") {
        erroeMsgEl.textContent = "Please provide valid input!!!";
    } else {

        let newTodo = {
            title: title,
            id: lenOfTodo,
            isChecked: false
        }

        todoList.push(newTodo);
        erroeMsgEl.textContent = "";
        createAndAppendtodo(newTodo);
    }

    userInEl.value = "";
}


//Saves TODO to local storage
function onSaveNewTodo() {
    let stringifyTodo = JSON.stringify(todoList);
    localStorage.setItem("myTodoList", stringifyTodo);
}