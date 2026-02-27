const Navbar: React.FC = () => {
    return (
        <nav className="max-w-6xl mx-auto py-6 px-2.5 flex justify-between border-b-2 border-b-red-500">
            <a href="/">
                Movies
            </a>
            <div className="flex gap-x-4">
                <a className="hidden md:block" href="/about">About</a>
                <a className="hidden md:block" href="/contact">Contact Us</a>
                <a className="md:hidden" href="/menu">Menu</a>
            </div>
        </nav>
    );
}

export default Navbar;