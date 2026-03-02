import React, { useState } from 'react';
import Navbar from './components/Navbar';
import TextForm from './components/TextForm';
import About from './components/About';
import Alert from './components/Alert';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function App() {
  const [mode, setMode] = useState('light');
  const [bgColor, setBgColor] = useState('white');
  const [alert, setAlert] = useState(null);

  const showAlert = (message, type) => {
    setAlert({ msg: message, type: type });
    setTimeout(() => setAlert(null), 1800);
  };

  const getLightShade = (color) => {
    switch (color) {
      case '#042743': 
        return '#0d3557';
      case '#0d6efd': 
        return '#5a9dfd';
      case '#dc3545': 
        return '#e8707b';
      case '#198754': 
        return '#56b892';
      case '#ffc107': 
        return '#ffde7a';
      default:
        return 'white';
    }
  };

  const removeBodyClasses = () => {
    document.body.classList.remove('bg-light', 'bg-dark', 'bg-primary', 'bg-danger', 'bg-success', 'bg-warning');
  };

  const toggleMode = (cls) => {
    removeBodyClasses();

    if (cls === 'light') {
      setMode('light');
      setBgColor('white');
      document.body.style.backgroundColor = 'white';
      showAlert('Light mode has been enabled', 'success');
    } else {
      let colorHex = '';
      switch (cls) {
        case 'dark':
          colorHex = '#042743';
          break;
        case 'primary':
          colorHex = '#0d6efd';
          break;
        case 'danger':
          colorHex = '#dc3545';
          break;
        case 'success':
          colorHex = '#198754';
          break;
        case 'warning':
          colorHex = '#ffc107';
          break;
        default:
          colorHex = '#042743';
      }
      setMode('dark');
      setBgColor(colorHex);
      document.body.style.backgroundColor = colorHex;
      showAlert(`${cls.charAt(0).toUpperCase() + cls.slice(1)} mode has been enabled`, 'success');
    }
  };

  return (
    <Router>
      <Navbar title="TextUtils" mode={mode} toggleMode={toggleMode} />
      <Alert alert={alert} />
      <div className="container my-3">
        <Routes>
          <Route
            path="/"
            element={
              <TextForm
                heading="Try TextUtils - Word Counter, Character Counter"
                mode={mode}
                bgColor={bgColor}
                getLightShade={getLightShade}
                showAlert={showAlert}
              />
            }
          />
          <Route
            path="/about"
            element={<About mode={mode} bgColor={bgColor} getLightShade={getLightShade} />}
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
