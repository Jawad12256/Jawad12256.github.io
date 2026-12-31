import Navbar from '../components/NavBar';
import Footer from '../components/Footer';
import Intro from '../components/Intro';

function AppShell({ children }) {
    return (
        <>
            <Intro />

            <Navbar />

            <main>
                {children}
            </main>

            <Footer />
        </>
    );
}

export default AppShell;