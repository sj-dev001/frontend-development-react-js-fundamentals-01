import "bootstrap/dist/css/bootstrap.min.css";
import { Card, Container } from "react-bootstrap";
import Name from "./Name.jsx";
import Price from "./Price.jsx";
import Description from "./Description.jsx";
import Image from "./Image.jsx";
import "./App.css";

const firstName = "Alex";

function App() {
  return (
    <Container className="app-container">
      <Card className="product-card shadow-lg">
        <Image />
        <Card.Body>
          <Name />
          <Price />
          <Description />
        </Card.Body>
      </Card>

      <div className="greeting">
        <p className="greeting-text">
          Hello, {firstName ? firstName : "there"}!
        </p>
        {firstName && (
          <img
            src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&q=80"
            alt="User avatar"
            className="avatar"
          />
        )}
      </div>
    </Container>
  );
}

export default App;
