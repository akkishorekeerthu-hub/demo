import { useState } from "react";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    college: "",
    workshop: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.email ||
      !formData.college ||
      !formData.workshop
    ) {
      alert("Please fill all fields");
      return;
    }

    setSubmitted(true);
  };

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      college: "",
      workshop: "",
    });
    setSubmitted(false);
  };

  return (
    <div className="container">
      <div className="card">
        {!submitted ? (
          <>
            <h1>Workshop Registration</h1>

            <form onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                placeholder="Enter Name"
                value={formData.name}
                onChange={handleChange}
              />

              <input
                type="email"
                name="email"
                placeholder="Enter Email"
                value={formData.email}
                onChange={handleChange}
              />

              <input
                type="text"
                name="college"
                placeholder="Enter College Name"
                value={formData.college}
                onChange={handleChange}
              />

              <select
                name="workshop"
                value={formData.workshop}
                onChange={handleChange}
              >
                <option value="">Select Workshop</option>
                <option value="React JS">React JS</option>
                <option value="Python">Python</option>
                <option value="AI & ML">AI & ML</option>
                <option value="Cyber Security">Cyber Security</option>
              </select>

              <button type="submit">Register</button>
            </form>
          </>
        ) : (
          <div className="success">
            <h2>Registration Successful 🎉</h2>

            <p>
              <strong>Name:</strong> {formData.name}
            </p>

            <p>
              <strong>Email:</strong> {formData.email}
            </p>

            <p>
              <strong>College:</strong> {formData.college}
            </p>

            <p>
              <strong>Workshop:</strong> {formData.workshop}
            </p>

            <button type="button" onClick={resetForm}>
              Register Another
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
