

const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("taskList");

addBtn.onclick = () => {
    const text = input.value.trim();
    if (!text) return;

    const li = document.createElement("li");
    li.textContent = text;

    const del = document.createElement("button");
    del.textContent = "Удалить";
    del.className = "delete-btn";
    del.onclick = () => li.remove();

    li.appendChild(del);
    list.appendChild(li);

    input.value = "";
};

//push

let arr = [1, 2, 3];
arr.push(4);       // добавляем 4 в конец
console.log(arr);  // [1, 2, 3, 4]


//pop

let word = [1, 2, 3];
let last = arr.pop();  
console.log(last); // 3
console.log(arr);  // [1, 2]

// shift

let real = [1, 2, 3];
let first = arr.shift();
console.log(first); // 1
console.log(arr);   // [2, 3]

//unshift

let pov = [2, 3];
arr.unshift(0, 1);  
console.log(arr);  // [0, 1, 2, 3]

