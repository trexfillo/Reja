console.log("Frontend JS ishga tushdi");

let createField = document.getElementById("create-field");

function itemTemplate(item) {
    return `<li class="list-group-item list-group-item-info d-flex align-items-center justify-content-between">
                    <span class="item-text">${item.reja}</span>
                    <div>
                        <button data-id="${item.reja}" class="edit-me btn btn-secondary btn-sm mr1">O'zgartirish</button>
                        <button data-id="${item.reja}" class="delete-me btn btn-danger btn-sm">O'chirish</button>
                    </div>
                </li>`;
}

document.getElementById("create-form").addEventListener("submit", function (e) {
    e.preventDefault();

    // modern request
    axios.post("/create-item", { reja: createField.value })
    .then(response => {
        document.getElementById("item-list").insertAdjacentHTML('beforeend', itemTemplate(response.data));
        createField.value = "";
        createField.focus();
    })
    .catch(err => {
        console.log("Iltimos qaytadan harakat qiling!");
    });
});

document.addEventListener("click", function(e) {
    // console.log(e);
    
    // delete operation/button
    if (e.target.classList.contains("delete-me")) {
        // alert("Siz delete tugmasini bosdingiz!");
        // console.log(e.target);
        if (confirm("Aniq o'chirmoqchimisiz?")) {
            //alert("Yes deb javob berildi");
            axios
            .post("/delete-item", { id: e.target.getAttribute("data-id") })
            .then((response) => {
                console.log(response.data);
                e.target.parentElement.parentElement.remove();
            })
            .catch((err) => {
                console.log("Iltimos qaytadan harakat qiling!");
            });
         } //else {
        //     alert("No deb javob berildi");
        // }
    }


    // edit operation/button
    if (e.target.classList.contains("edit-me")) {
        alert("Siz edit tugmasini bosdingiz!");
    }
});