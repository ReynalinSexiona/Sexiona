import { useLocation, Link } from "react-router-dom";

function SubmissionSuccess() {
  const location = useLocation();
  const { name, email, message } = location.state || {};

  return (
    <div className="page-box d-flex flex-column justify-content-center text-center">
      <div>
        <h2 className="mb-4 text-success">Message Sent Successfully!</h2>

        <p><strong>Name:</strong> {name}</p>
        <p><strong>Email:</strong> {email}</p>
        <p><strong>Message:</strong> {message}</p>

        <Link to="/" className="btn btn-primary mt-4 px-4">
          Back to Home
        </Link>
      </div>
    </div>
  );
}

export default SubmissionSuccess;