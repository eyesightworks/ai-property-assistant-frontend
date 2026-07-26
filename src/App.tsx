import PropertyForm from "./components/PropertyForm";
import "./App.css";


function App() {

  return (

    <main className="app-container">

      <header className="app-header">

        <h1>
          AI Property Assistant
        </h1>

        <p>
          Generate professional real estate
          descriptions using AI
        </p>

      </header>


      <PropertyForm />


      <footer className="app-footer">

        © 2026 EyesightWorks
        <br />

        Full Stack AI Property Platform

      </footer>


    </main>

  );

}


export default App;