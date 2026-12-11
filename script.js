async function loadRestaurants() {

    try {

        const response = await fetch("restaurants.json");

        if (!response.ok) {
            throw new Error("Failed to fetch restaurant data");
        }

        const restaurants = await response.json();

        const restaurantList =
            document.getElementById("restaurantList");

        restaurantList.innerHTML = "";

        restaurants.forEach(function(restaurant) {

            const div = document.createElement("div");

            div.className = "restaurant";

            div.innerHTML = `
                <h2>${restaurant.name}</h2>
                <p><b>Category:</b> ${restaurant.category}</p>
                <p><b>Location:</b> ${restaurant.location}</p>
            `;

            restaurantList.appendChild(div);

        });

    }
    catch (error) {

        document.getElementById("restaurantList").innerHTML =
            "<p>Error loading restaurant details!</p>";

        console.error("Error:", error);

    }

}