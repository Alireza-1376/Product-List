import ReactDOM from "react-dom/client" ;
import App from "./App" ;
import ModalProvider from "./context/ModalContext";
const root =document.getElementById('root') ;

ReactDOM.createRoot(root).render(
    <ModalProvider>
        <App />
    </ModalProvider>
) ;