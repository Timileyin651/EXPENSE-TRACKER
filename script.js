const balance = document.getElementById('balance');
const money_plus = document.getElementById('money-plus');
const money_minus = document.getElementById('money-minus');
const list = document.getElementById('list');
const form = document.getElementById('form');
const text = document.getElementById('text');
const amount = document.getElementById('amount');

// const dummyTransactions = [
//   { id: 1, text: 'Flower', amount: -20 },
//   { id: 2, text: 'Salary', amount: 300 },
//   { id: 3, text: 'Book', amount: -10 },
//   { id: 4, text: 'Camera', amount: 150 }
// ];

//get all saved transactions
const localStorageTransactions = JSON.parse(
    localStorage.getItem('transactions')
);

//check if the locatstorage is empty or not
let transactions = localStorage.getItem('transactions') !== null ? localStorageTransactions : [];

//add transaction
function addTransaction(e){
    e.preventDefault();

    if(text.value.trim() === '' || amount.value.trim() === ''){
        alert("Field cannot be empty");
    }else{
        const transaction = {
            id: generateID(),
            text: text.value,
            amount: +amount.value
            // dateCreated: Date.now
        };
        //this will add the transaction to the transactions array
        transactions.push(transaction);
        addTransactionDOM(transaction);
        updateValues();
        updateLocalStorage();

        text.value = '';
        amount.value = '';
    }
}

function generateID(){
    return Math.floor(Math.random() * 1000000000);
}
//add transaction to dom list
function addTransactionDOM(transaction){
    const sign = transaction.amount < 0 ? '-' : '+';
    const item = document.createElement('li');

    item.classList.add(transaction.amount < 0 ? 'minus' : 'plus');
    item.innerHTML = `
        ${transaction.text} <span>${sign}${Math.abs(
        transaction.amount
    )}</span> <button class="delete-btn" onclick="removeTransaction(${
        transaction.id
    })">x</button>`;
    list.appendChild(item); 
}

function updateValues() {
    //amounts = ['50', '-20', '300', '-10', '150']
    const amounts = transactions.map(transaction => transaction.amount);

    //i.e the acc = 0 which is the initial value, item is each array element in the amount
    //acc then adds the item to it and returns the total
    const total = amounts.reduce((acc,item) => (acc += item), 0).toFixed(2);

    const income = amounts
    .filter(item => item > 0)
    .reduce((acc,item) => (acc += item), 0)
    .toFixed(2);

    const expense = amounts
    .filter(item => item < 0)
    .reduce((acc,item) => (acc += item),0) * -1
    .toFixed(2);

    balance.innerText = `$${total}`;
    money_plus.innerText = `$${income}`;
    money_minus.innerText = `$${expense}`;
}

//remove transaction by ID
function removeTransaction(id){
    transactions = transactions.filter(transaction => transaction.id !== id);

    updateLocalStorage();

    init();
}

//update local storage
function updateLocalStorage(){
    localStorage.setItem('transactions', JSON.stringify(transactions));
}

//init app
function init(){
    list.innerHTML = '';

    transactions.forEach(addTransactionDOM);
    updateValues();
}

init();

form.addEventListener('submit', addTransaction);

