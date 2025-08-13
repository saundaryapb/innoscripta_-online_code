import { Provider } from "react-redux";
// import "./App.css";
import Navigation from "./navigation";
import store from "./store";
import { BrowserRouter } from "react-router";

function App() {
   return (
      <Provider store={store}>
         <BrowserRouter>
            <Navigation />
         </BrowserRouter>
      </Provider>
   );
}

export default App;
