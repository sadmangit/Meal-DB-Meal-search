
function connect() {

    var mealTitle = document.getElementById("mealBox").value;

    var url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${mealTitle}`;

    // Connect with API
    fetch(url)
    .then(res => res.json())
    .then(data => display(data));

}

function display(data) {

    console.log(data);

    var oldContent = document.getElementById("showArea");

    oldContent.textContent = "";

    // If no meal is found
    if (data.meals == null) {

        oldContent.textContent = "No meal found. Try another name.";

        return;
    }

    // Show only the first 5 results
    var total = data.meals.length;

    if (total > 5) {
        total = 5;
    }

    for (var i = 1; i <= total; i++) {

        var newDiv = document.createElement("div");

        newDiv.innerHTML = `
            Meal Title: <b>${data.meals[i-1].strMeal}</b> <br>

            Category: ${data.meals[i-1].strCategory} <br>

            Area: ${data.meals[i-1].strArea} <br>

            <img src="${data.meals[i-1].strMealThumb}">
        `;

        newDiv.classList.add("innerStyle");

        oldContent.appendChild(newDiv);

    }

}
