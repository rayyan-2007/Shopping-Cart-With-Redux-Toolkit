import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx';
import Store from './Redux.jsx/Store.jsx';
import { Provider } from 'react-redux';
//Provider makes your Redux store accessible to all components inside it.
createRoot(document.getElementById("root")).render(
  <Provider store={Store}>
    <StrictMode>
      <App />
    </StrictMode>
  </Provider>
);
