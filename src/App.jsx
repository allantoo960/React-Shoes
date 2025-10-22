import Header from './components/Header';
import './App.css';
import BrandFilter from './components/BrandFilter';
import BrandLIst from './components/BrandList';

function App() {   
 
  
  return (      
     <div className="App">
      <Header />
      <BrandFilter/>
      <BrandLIst/>
    </div>
  );
}
export default App;