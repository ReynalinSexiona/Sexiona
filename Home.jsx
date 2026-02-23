import profile from "../assets/profile.jpg";

function Home() {
  return (
    <div className="page-box text-center">

      {/* Profile Image */}
      <div className="mb-4">
        <img
          src={profile}
          alt="Profile"
          className="profile-img"
        />
      </div>

      {/* Name & Title */}
      <h2 className="mb-2">Hi, I'm Reynalin Sexiona 👋</h2>
      <p className="lead mb-4">
        IT Student | Aspiring Web Developer
      </p>

      <hr className="my-4" />

      {/* About Intro */}
      <p className="mb-3">
        I am passionate about building responsive and modern web applications.
        I enjoy transforming ideas into interactive and user-friendly digital experiences.
      </p>

      <p className="mb-4">
        I am currently focusing on front-end development using modern
        technologies like React and Bootstrap while continuously
        improving my problem-solving and programming skills.
      </p>

    </div>
  );
}

export default Home;