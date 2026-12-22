import { NavLink, Link } from "react-router-dom";
import { siteConfig } from "../../config/site";

export default function Header() {
    return (
        <header className="site-header">
            <div className="container header-inner">
                <Link to="/" className="site-logo">
                    {siteConfig.name}
                </Link>

                <nav className="main-navigation">
                    {siteConfig.navigation.map((item) => (
                        <NavLink key={item.href} to={item.href}>
                            {item.label}
                        </NavLink>
                    ))}
                </nav>
            </div>
        </header>
    );
}
