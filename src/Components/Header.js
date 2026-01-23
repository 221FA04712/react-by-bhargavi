
import URL from "../utils/constants";   

const Header=()=>{
    return(
        <div className="header">
        <div className="logo-container"> 
            <img src= {URL} width={100}/>
        </div>

        <div className="nav-items">
            <ul>
                <li>Home</li>
                  <li>About Us</li>
                    <li>Contact us</li>
                      <li>cart</li>
            </ul>
        </div>
        </div>
    );
};

export default Header;