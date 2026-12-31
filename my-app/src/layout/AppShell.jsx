import Navbar from '../components/NavBar';
import Footer from '../components/Footer';
import Intro from '../components/Intro';
// TEMPORARY: A/B heading-font toggle. Remove with Spec task T7 once the
// font is chosen (delete this import + the <FontToggle /> mount below).
import FontToggle from '../components/FontToggle';

function AppShell({ children }) {
    return (
        <>
            <Intro />

            <Navbar />

            <main>
                {children}
            </main>

            <Footer />

            <FontToggle />
        </>
    );
}

export default AppShell;