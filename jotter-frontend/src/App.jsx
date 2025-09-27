import { BrowserRouter } from "react-router-dom";
import "./App.css";
import Router from "./router/Router";
import AuthcontextProvider from "./context/AuthcontextProvider";
import { pdfjs } from 'react-pdf';

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url,
).toString();

function App() {
  return (
    <BrowserRouter>
      <AuthcontextProvider>
        <Router />
      </AuthcontextProvider>
    </BrowserRouter>
  );
}

export default App;
