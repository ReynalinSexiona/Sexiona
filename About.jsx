import bgImage from "../assets/background.jpg";

function About() {
  return (
    <div
    className="page-box page-box-bg d-flex flex-column justify-content-center"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        color: "white",
      }}
    >
      <div>
        <h2 className="mb-4 text-center">About Me</h2>

        <p className="text-center text-white">
             I am an Information Technology student passionate about
            building responsive and modern web applications.
            </p>

        <div className="mt-4">
          <ul className="list-group">
            <li className="list-group-item">Bachelor of Science in Information Technology</li>
            <li className="list-group-item">Focused on Frontend Development</li>
            <li className="list-group-item">Goal: Professional Full-Stack Developer</li>
          </ul>
        </div>

        <div className="mt-4">
          <h4 className="text-center mb-3">Hobbies</h4>
          <ul className="list-group">
            <li className="list-group-item">Singing</li>
            <li className="list-group-item">Dancing</li>
            <li className="list-group-item">Cooking</li>
            <li className="list-group-item">And more...</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default About;