function Skills() {
    return (
      <div className="page-box d-flex flex-column justify-content-center">
        <div>
          <h2 className="mb-4 text-center">My Skills</h2>
  
          <div className="row">
            <div className="col-md-6 mb-3">
              <div className="card p-3 shadow-sm">
                <h5>Frontend</h5>
                <ul>
                  <li>HTML</li>
                  <li>CSS</li>
                  <li>JavaScript</li>
                  <li>React</li>
                </ul>
              </div>
            </div>
  
            <div className="col-md-6 mb-3">
              <div className="card p-3 shadow-sm">
                <h5>Tools</h5>
                <ul>
                  <li>Bootstrap</li>
                  <li>Git</li>
                  <li>VS Code</li>
                  <li>Vite</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
  
  export default Skills;