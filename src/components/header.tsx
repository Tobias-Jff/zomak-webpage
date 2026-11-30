import brand_dark from '../assets/brand-dark.svg'
import '../App.css'

function Header() {
  return (
    <header className="App-header">
        <img src={brand_dark} alt="Zomak" className="header-brand" />

        <div className="flex">
            <button className="accent-button">
                Begin
            </button>
        </div>
    </header>
  );
}

export default Header;