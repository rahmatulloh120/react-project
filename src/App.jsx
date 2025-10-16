
import './App.css'
import logo from "./assets/logos.png"
import reactImage from "./assets/react.svg"


function App() {


  return (
  <>
  <header>
    <div className="container">
      <div className="navbar">
        <img className='img1' src={logo} alt="" />
        <nav>
          <ul>
            <li><a href="">Home</a></li>
            <li><a href="">Features</a></li>
            <li><a href="">Community</a></li>
            <li><a href="">Blog</a></li>
            <li><a href="">Pricing</a></li>
          </ul>
        </nav>
        <button className='button1'>

        </button>
      </div>
    </div>
  </header>
  <main></main>
  <footer></footer>
  </>
  )
}

export default App
