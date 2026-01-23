
import URL from "../utils/constants";   


const RestaurantCard=({resData})=>{
    const{resName,cuisine,rating,deliveryTime}=resData;
    return(
<div className="restaurant-card" > 
     <img src={URL} width={100}/>
    <h3>{resName}</h3>
    <h4>{cuisine}</h4>
    <h5>
        {rating} star rating
    </h5>
    <h5>
        {deliveryTime}
    </h5>
    </div>
    )};

    export default RestaurantCard;