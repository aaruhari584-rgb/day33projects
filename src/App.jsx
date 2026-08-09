import React, { useState } from "react";

import LoginUI from "./LoginUI";
import ThemeToggle from "./ThemeToggle";
import ProductStock from "./ProductStock";
import StudentResult from "./StudentResult";

function App() {

  const [project, setProject] = useState(0);

  return (
    <div>

      <h1>Mini Projects</h1>

      {/* Project Buttons */}

      <button onClick={() => setProject(1)}>
        Project 1
      </button>

      <button onClick={() => setProject(2)}>
        Project 2
      </button>

      <button onClick={() => setProject(3)}>
        Project 3
      </button>

      <button onClick={() => setProject(4)}>
        Project 4
      </button>

      <hr />

      {/* Project 1 */}

      {project === 1 && <LoginUI />}


      {/* Project 2 */}

      {project === 2 && <ThemeToggle />}


      {/* Project 3 */}

      {project === 3 && <ProductStock />}


      {/* Project 4 */}

      {project === 4 && <StudentResult />}

    </div>
  );
}

export default App;
