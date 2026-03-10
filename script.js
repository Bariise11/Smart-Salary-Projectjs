let myChart = null;

function calculateSalary() {
    const salary = parseFloat(document.getElementById("salaryInput").value);

    if (isNaN(salary) || salary <= 0) {
        alert("Please enter a valid salary!");
        return;
    }

    // SAVE salary to Local Storage
    localStorage.setItem("savedSalary", salary);

    const mustHave = salary * 0.5;
    const optional = salary * 0.3;
    const savings = salary * 0.2;

    document.getElementById("salaryValue").innerText = salary.toLocaleString();
    document.getElementById("mustHaveValue").innerText = "KES " + mustHave.toLocaleString();
    document.getElementById("optionalValue").innerText = "KES " + optional.toLocaleString();
    document.getElementById("savingsValue").innerText = "KES " + savings.toLocaleString();
    document.getElementById("totalValue").innerText = salary.toLocaleString();
    document.getElementById("resultDiv").style.display = "block";

    const ctx = document.getElementById('salaryChart').getContext('2d');

    if (myChart) myChart.destroy();

    myChart = new Chart(ctx, {
        type: 'pie',
        data: {
            labels: ['Must-have (50%)', 'Optional (30%)', 'Savings (20%)'],
            datasets: [{
                label: 'Salary Breakdown',
                data: [mustHave, optional, savings],
                backgroundColor: [
                    '#1a73e8',
                    '#ff9800',
                    '#4caf50'
                ],
                borderColor: '#fff',
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
    salaryInput.value = "";
}


// LOAD saved salary when page opens
window.onload = function () {
    const savedSalary = localStorage.getItem("savedSalary");

    if (savedSalary) {
        document.getElementById("salaryInput").value = savedSalary;
        calculateSalary();
    }
};