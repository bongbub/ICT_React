import './App.css';
import Header from './edu/Header';
import Footer from './edu/Footer';
import Comp1 from './edu/Comp1';
import Comp2 from './edu/Comp2';
import Comp3 from './edu/Comp3';
import Home from './edu/Home';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Comp4 from './edu/Comp4';


function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Header />
        <Routes>
          {/* URL에서 '/'로 들어가면 Home.js 출력 */}
          <Route path="/" element={<Home />} />
          <Route path="/Comp1" element={<Comp1 />} />
          <Route path="/Comp2" element={<Comp2 />} />
          <Route path="/Comp3" element={<Comp3 />} />
          <Route path="/Comp4" element={<Comp4 />} />
        </Routes>

        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;
