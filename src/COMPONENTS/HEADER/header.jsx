import './header.css'
import img1 from '../../assets/image 1 (1).png'
import { FaApple } from "react-icons/fa";
import { FaGooglePlay } from "react-icons/fa";
export function Header(){ 
    return(
        <header>
            <nav>
                <h1 className='nav-h1'>harbor</h1>
                <div className="nav-div">
                    <button className='nav-btn'></button>
                     <p><a href="">Home</a></p>
                    <p><a href="">About</a></p>
                    <p><a href="">Know Your Risks</a></p>
                    <p><a href="">For Work</a></p>
                    <p><a href="">Journal</a></p>
                    <p><a href="">Shop</a></p>
                </div>
            </nav>
<section className="header-section">
    <h1>Reimagining readiness for <br /> life's uncertain moments.</h1>
    <p>The app that makes disaster preparedness easy and accessible. <br /> Because sometimes tomorrow doesn't look like today.</p>
    <div className="h-div">
    <button className='btn-a'><FaApple color='#fff' /><p>App Store</p></button>
    <button className='btn-b'><FaGooglePlay color='lightblue'/><p>Play Store</p></button>
    </div>
    <img src={img1} alt="" />

</section>
        </header>
    )
}