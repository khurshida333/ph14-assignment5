function topRatedRestaurant(restaurants) {
    if (!Array.isArray(restaurants) || restaurants.length === 0) {
        return "Invalid";
    }
   
    let topRestaurant = restaurants[0];

    for(const restaurant of restaurants) {
        if(restaurant.rating > topRestaurant.rating) {
            topRestaurant = restaurant;
        }
    }
    return topRestaurant.name.toUpperCase();
}

// let restaurants1 = [
//     { name: "Chillox", rating: 4.5 }, 
//     { name: "Sultan's Dine", rating: 4.8 }

// ]
// let restaurants2 = [
//     {name:"KFC",rating:4.2},
//     {name:"Pizza Hut",rating:4.6}]

// let restaurants3 = []
// let restaurants4 = "restaurants"


// console.log(topRatedRestaurant(restaurants1));  
// console.log(topRatedRestaurant(restaurants2));
// console.log(topRatedRestaurant(restaurants3));
// console.log(topRatedRestaurant(restaurants4));  