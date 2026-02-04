import { Routes, Route } from 'react-router-dom';
import Home from './pages/office.jsx';
import Section from './pages/booksection.jsx';
import Study from './pages/studypage.jsx';
 
function App() {
  return (
    <div> 
    <Routes>
      {/* When path is empty (root), show Home component */}
      <Route path="/" element={<Home />} />
      <Route path="/booksection" element={<Section />} />
      <Route path="/studypage" element={<Study />} />
    </Routes>
    </div>
  );
}

export default App;