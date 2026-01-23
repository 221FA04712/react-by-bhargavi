
import resList from "../utils/MockData";

import RestaurantCard from "./RestaurantCard"; 
import { useState } from "react";   


const Body=()=>{
    const[listOfRestaurants,setListOfRestaurants]=useState(resList);
    return(
       <div className="body">
             <div className="filter">
                <button className="filter-btn "   
                onClick={()=>{
                   const filteredList=listOfRestaurants.filter(
                    (res)=>Number(res.rating)>4.5
                   );
                   setListOfRestaurants(filteredList);
                }}>Top rated restaurant</button>
             </div>
             <div className="restaurant-container">
             
             {listOfRestaurants.map((restaurant,)=>(<RestaurantCard key={restaurant.id }resData={restaurant}/>))
}
             </div>
       </div>
    );
}; 
export default Body;