let groceries = localStorage.getItem('groceries') ? JSON.parse(localStorage.getItem('groceries')) : [];


let editIndex = null;
const groceryInput = document.querySelector('#grocery');
const editInput = document.querySelector('#edited');

const renderGroceries = () => {
    let html = '';
    for (let i = 0; i < groceries.length; i++) {
         const grocery = groceries[i];
         html += `
            <div class="mb-2">
                <div class="flex items-center justify-between p-4 bg-white rounded-lg shadow-sm border border-gray-100 hover:bg-gray-50 transition-colors">
                    <span class="text-gray-800 font-medium text-lg flex-grow">${grocery}</span>
                    
                    <div class="flex gap-2 flex-shrink-0 ml-4">
                        <button type="button"
                        class="bg-blue-100 hover:bg-blue-200 text-blue-700 p-3 rounded-full hover:shadow transition-all duration-200 w-12 h-12 flex items-center justify-center"
                        onclick="editItem(${i})">
                        <i class="fas fa-edit"></i>
                        </button>
                        <button type="button"
                        class="bg-red-100 hover:bg-red-200 text-red-700 p-3 rounded-full hover:shadow transition-all duration-200 w-12 h-12 flex items-center justify-center"
                        onclick="deleteButton(${i})">
                        <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            </div>`
    }
    document.querySelector('#groceries').innerHTML = html;

    const clearBtn = document.querySelector('#clear');
    if (groceries.length > 0) {
        clearBtn.style.display = 'block';
    } else {
        clearBtn.style.display = 'none';
    }
}

const deleteButton = (i) => {
    groceries.splice(i, 1);
    renderGroceries();
    document.querySelector('#removed').style.display = 'block';
    setTimeout(() => {
        document.querySelector('#removed').style.display = 'none';
    }, 2000);
    setLocalStorage();
}

const showMessage = () => {
    document.querySelector('#added').style.display = 'block';
    setTimeout(() => {
        document.querySelector('#added').style.display = 'none';
    }, 2000);
}

const editItem = (i) => {
    editIndex = i;
    editInput.value = groceries[i];

    document.querySelector('#edit').style.display = 'flex';
}

const clearItems = () => {
    groceries = [];
    renderGroceries();
    setLocalStorage();

    document.querySelector('#removed').style.display = 'block';
    setTimeout(() => {
        document.querySelector('#removed').style.display = 'none';
    }, 2000);
}


document.addEventListener('DOMContentLoaded', function() {
    document.querySelector("#form").onsubmit = function(e) {
        e.preventDefault();
        const inputValue = groceryInput.value.trim().charAt(0).toUpperCase() + groceryInput.value.trim().slice(1).toLowerCase();
        if (inputValue === '') {
            return;
        }
        groceries.push(inputValue);
        groceryInput.value = '';
        renderGroceries();
        showMessage();
        setLocalStorage();
    }
})



document.addEventListener('DOMContentLoaded', function() {
    document.querySelector("#edit").onsubmit = function(e) {
        e.preventDefault();
        const editedValue = editInput.value.trim().charAt(0).toUpperCase() + editInput.value.trim().slice(1).toLowerCase();
        if (editedValue === '') {
            return;
        }
        groceries[editIndex] = editedValue;
        editInput.value = '';
        renderGroceries();
        document.querySelector('#edit').style.display = 'none';
        document.querySelector("#changed").style.display = 'block';
        setTimeout(() => {
        document.querySelector('#changed').style.display = 'none';
       }, 2000);
        setLocalStorage();
    }
})

const setLocalStorage = () => {
    localStorage.setItem('groceries', JSON.stringify(groceries));
}