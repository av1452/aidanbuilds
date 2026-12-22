import Hero from "../components/sections/Hero";
import About from "../components/sections/About";
import Services from "../components/sections/Services";
import SelectedWork from "../components/sections/SelectedWork";
import Contact from "../components/sections/Contact";

export default function Home() {
    return (
        <>
            <Hero />
            <About />
            <Services />
            <SelectedWork />
            <Contact />
        </>
    );
}
