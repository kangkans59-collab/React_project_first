import './navbar.css'

function Navbar(){
    return(
    <div className="navbar">
            <a>Home</a>
            <div className="navbar_items">
                <a id="home">Items</a>
                <div className="dropdown" id="dropdown_div">
                    <ul className="dropdown" id="dropdown_ul">
                        <li>Item1</li>
                        <li>Item2</li>
                        <li>Item3</li>
                        <li>Item4</li>
                    </ul>
                </div>
            </div>
            <a>Gallery</a>
            <a>Contect Us</a>
        
    </div>
    )
}

export default Navbar