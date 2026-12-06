import logo from '../assets/logo.webp'

export default function Nav() {
  return (
    <header className="nav">
      <a className="brand" href="#top" aria-label="Shawarma Hub home">
        <img src={logo} alt="" width="34" height="34" />
        <span>Shawarma Hub</span>
      </a>
      <nav className="links">
        <a href="#gym-plan">Gym plan</a>
        <a href="#menu">Menu</a>
        <a href="#visit">Find us</a>
      </nav>
      <a className="pill" href="#gym-plan">Start gym plan</a>
    </header>
  )
}
