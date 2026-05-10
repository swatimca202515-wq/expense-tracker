let expenses =
    JSON.parse(localStorage.getItem("expenses"))
    || [];

let chart;

updateUI();

function addExpense() {

    const title =
        document.getElementById("title").value;

    const amount =
        document.getElementById("amount").value;

    const category =
        document.getElementById("category").value;

    const date =
        document.getElementById("date").value;

    if (title === "" ||
        amount === "" ||
        date === "") {

        alert("Please fill all fields");

        return;
    }

    const expense = {

        id: Date.now(),

        title: title,

        amount: Number(amount),

        category: category,

        date: date
    };

    expenses.push(expense);

    saveData();

    updateUI();

    document.getElementById("title").value = "";
    document.getElementById("amount").value = "";
    document.getElementById("date").value = "";
}

function updateUI() {

    const expenseList =
        document.getElementById("expense-list");

    expenseList.innerHTML = "";

    let total = 0;

    expenses.forEach(expense => {

        total += expense.amount;

        expenseList.innerHTML += `

        <div class="expense-item">

            <div>

                <strong>
                    ${expense.title}
                </strong>

                <br>

                ₹${expense.amount}

                <br>

                ${expense.category}

                <br>

                ${expense.date}

            </div>

            <button
            class="delete-btn"

            onclick="deleteExpense(${expense.id})">

            Delete

            </button>

        </div>
        `;
    });

    document.getElementById("balance")
        .innerText = `₹${total}`;

    updateChart();
}

function deleteExpense(id) {

    expenses = expenses.filter(
        expense => expense.id !== id
    );

    saveData();

    updateUI();
}

function saveData() {

    localStorage.setItem(
        "expenses",
        JSON.stringify(expenses)
    );
}

function updateChart() {

    const categories = {};

    expenses.forEach(expense => {

        if (categories[expense.category]) {

            categories[expense.category]
                += expense.amount;

        }

        else {

            categories[expense.category]
                = expense.amount;
        }
    });

    const labels = Object.keys(categories);

    const data = Object.values(categories);

    const ctx =
        document.getElementById("expenseChart");

    if (chart) {
        chart.destroy();
    }

    chart = new Chart(ctx, {

        type: 'pie',

        data: {

            labels: labels,

            datasets: [{

                data: data,

                backgroundColor: [
                    '#3b82f6',
                    '#06b6d4',
                    '#10b981',
                    '#f59e0b',
                    '#ef4444'
                ]
            }]
        }
    });
}
function downloadReport() {

    let report =
        "EXPENSE TRACKER REPORT\n\n";

    let total = 0;

    expenses.forEach(expense => {

        total += expense.amount;

        report +=
            `Title: ${expense.title}\n`;

        report +=
            `Amount: ₹${expense.amount}\n`;

        report +=
            `Category: ${expense.category}\n`;

        report +=
            `Date: ${expense.date}\n`;

        report +=
            `------------------------\n`;
    });

    report += `\nTotal Expense: ₹${total}`;

    const blob =
        new Blob([report], { type: "text/plain" });

    const link =
        document.createElement("a");

    link.href =
        URL.createObjectURL(blob);

    link.download =
        "Expense_Report.txt";

    link.click();
}