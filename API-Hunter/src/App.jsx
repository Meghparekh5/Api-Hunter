import ApiForm from "./components/ApiForm";
import ApiResult from "./components/ApiResult";
import "./App.css";

function App() {
  return (
    <div className="container">
      <h1 className="title">API Hunter</h1>
      <ApiForm />
      <ApiResult />
    </div>
  );
}

export default App;