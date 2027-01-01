function Footer() {
  return (
    <footer className="bg-black text-gray-500 py-8">
        <div className="max-w-[90%] lg:max-w-5xl mx-auto flex flex-col  lg:flex-row justify-between items-center">
          <p>Copyright &#169; - Shop</p>
          <ul className="flex gap-4">
            <li><a href="/">Home</a></li>
            <li><a href="">Contact Us</a></li>
            <li><a href="">About Us</a></li>
            <li><a href="">Term and conditional</a></li>
          </ul>
        </div>
      </footer>
  )
}

export default Footer