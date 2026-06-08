import { Link } from 'react-router-dom'

function Header() {
  return (
    <>
      <div className="bg-black text-white text-sm py-2 px-6 flex justify-between">
        <p>Email: info@example.com</p>
        <p>Call: +91 9876543210</p>
      </div>

      <header className="sticky top-0 z-50 bg-white shadow-md">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

          <h1 className="text-2xl font-bold">
            MyBrand
          </h1>

          <nav>
            <ul className="flex gap-6 font-medium">

              <li>
                <Link to="/">Home</Link>
              </li>

              <li>
                <Link to="/about">About</Link>
              </li>

              <li>
                <Link to="/services">Services</Link>
              </li>

              <li>
                <Link to="/blog">Blog</Link>
              </li>

              <li>
                <Link to="/faq">FAQ</Link>
              </li>

              <li>
                <Link to="/contact">Contact</Link>
              </li>

            </ul>
          </nav>

        </div>
      </header>
    </>
  )
}

export default Header