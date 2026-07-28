import logo from './logo.svg';
import './App.css';
import Home from './components/Home';
import Add from './components/Add';
import Search from './components/Search';
import Delete from './components/Delete';
import Viewall from './components/Viewall';

function App() {
  return (
    <div>
      <Home></Home>
      <Add></Add>
      <Search></Search>
      <Delete></Delete>
      <Viewall></Viewall>
    </div>
  );
}

export default App;
