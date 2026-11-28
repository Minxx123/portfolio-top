import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import Introduction from "./Introduction";
import About from "./About";

const Home = () => {
    return (
        <>
            <Header />
            <main id="main-content">
                <Introduction/>
                <About/>
            </main>
            <Footer />
        </>

    )
}

export default Home;
