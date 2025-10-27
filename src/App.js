import logo from './logo.svg';
import './App.css';
import { BrowserRouter } from "react-router-dom";
import AppRoutes from './App/routes/AppRoutes';
import store from './App/redux/store';
import { Provider } from 'react-redux';

function App() {
  return (
    <Provider store={store}>

    
    <BrowserRouter>
      {/* <div> */}
        {/* <nav style={{ display: "flex", gap: "1rem" }}>
          <a href="/">Home</a>
          <a href="/about">About</a>
        </nav> */}

        <AppRoutes />
      {/* </div> */}
    </BrowserRouter>
    </Provider>
  );
}

export default App;
