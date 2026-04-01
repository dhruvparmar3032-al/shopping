import { Route, Routes } from "react-router-dom";

import Home from "./Pages/Home";
import Product from "./Pages/Product";
import Footer from "./Layout/Footer";
import Shop from "./Pages/Shop";
import Collection from "./Pages/Collection";
import AboutUs from "./Compoents/Home/AboutUs";
import ContectPage from "./Compoents/Home/ContectPage";
import NavBar from "./Layout/NavBar";


const App = () => {
  return (
    <>
     <NavBar />
      <Routes>
        <Route>
          <Route path="/" element={<Home />} />
          <Route path="/collection" element={<Collection/>}></Route>
          <Route path="/shop" element={<Shop/>}></Route>
          <Route path="/shop/:collection" element={<Shop/>}></Route>
          <Route path="/product/:id" element={<Product />} />
          <Route path="/about" element={<AboutUs/>}></Route>
          <Route path="/Contect" element={<ContectPage/>}></Route>
        </Route>
      </Routes>
       
      <Footer />
    </>
  );
};

export default App;
