import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import Student from "./Student.jsx";

function App() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh",
      }}>
      <Header />
      <main
        style={{
          display: "flex",
          flex: "1",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "10px",
        }}>
        <Student name="Sudhakar" age={20} />
        <Student name="Ramesh" age={22} />
        <Student name="Suresh" age={21} />
        <Student name="Mahesh" age={23} />
        <Student name="Rohit" age={24} />
      </main>
      <Footer />
    </div>
  );
}

export default App;
