import Welcome from "./Welcome";
import Message from "./Message";
import { useState } from "react";
import Counting from "./Counting";

export default function Nav() {
  const [currentPage, setCurrentPage] = useState("Welcome");

    return (
      <div>
      <nav>
        <ul>
          <li onClick={() => setCurrentPage("Welcome")}>Welcome</li>
          <li onClick={() => setCurrentPage("Message")}>Message</li>
          <li onClick={() => setCurrentPage("Counting")}>Counting</li>
        </ul>
      </nav>
      <div className ="content">
        {currentPage === "Welcome" && <Welcome />}
        {currentPage === "Message" && <Message />}
        {currentPage === "Counting" && <Counting />}
        
      </div>
    </div>
    );
  }
  
