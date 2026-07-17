function check() {

    // Fixed values
    let canadaTarget = 25000000;
    let ukTarget = 20000000;

    // Inputs
    let currentSavings = Number(document.getElementById("currentSavings").value);
    let monthlySavings = Number(document.getElementById("monthlySavings").value);
    let country = document.getElementById("country").value;

    let target;

    if (country == "Canada") {
        target = canadaTarget;
    } else {
        target = ukTarget;
    }

    let result = "";

    // Task A
    if (currentSavings >= target) {

        result += "<h3>You don ready! Japa don land.</h3>";

    } else {

        let amountNeeded = target - currentSavings;
        let months = Math.ceil(amountNeeded / monthlySavings);

        result += "<p>Target: ₦" + target.toLocaleString() + "</p>";
        result += "<p>Amount Needed: ₦" + amountNeeded.toLocaleString() + "</p>";
        result += "<p>Estimated Months: " + months + "</p>";

        if (months <= 12) {
            result += "<h3>Feasible within a year!</h3>";
        } else {
            result += "<h3>You need more time and more hustle.</h3>";
        }

        // Task B
        result += "<h3>Monthly Savings Progress</h3>";

        let savings = currentSavings;

        for (let month = 1; month <= 60; month++) {

            savings += monthlySavings;

            result += "Month " + month + ": ₦" +
            savings.toLocaleString() + "<br>";

            if (savings >= target) {
                result += "<strong>🎉 Target reached in Month "
                + month + "!</strong>";
                break;
            }
        }

    }

    document.getElementById("result").innerHTML = result;

}