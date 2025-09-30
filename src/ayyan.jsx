import { useState } from "react";

function Ayyan() {
  const defaultValue = {
    name: "",
    email: "",
    password: "",
    gender: "",
    confirmation: false,
  };

  const [input, setInput] = useState(defaultValue);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setInput((prevData) => ({
      ...prevData,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  function handleSubmit() {
    if (!input.confirmation || !input.name ||!input.email ||!input.password || !input.gender) {
      alert("Please confirm the data or fill the inputs");
      return;
    }
    console.log(input);
    setInput(defaultValue);
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-6">
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-700">
          Registration Form
        </h2>

        {/* Name */}
        <input
          type="text"
          name="name"
          value={input.name}
          onChange={handleChange}
          placeholder="Name"
          className="w-full px-4 py-2 mb-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        {/* Email */}
        <input
          type="email"
          name="email"
          value={input.email}
          onChange={handleChange}
          placeholder="Email"
          className="w-full px-4 py-2 mb-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        {/* Password */}
        <input
          type="password"
          name="password"
          value={input.password}
          onChange={handleChange}
          placeholder="Password"
          className="w-full px-4 py-2 mb-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        {/* Gender */}
        <div className="mb-3">
          <label className="mr-4">
            <input
              type="radio"
              name="gender"
              value="Male"
              checked={input.gender === "Male"}
              onChange={handleChange}
              className="mr-1"
            />
             Male
          </label>
          <label>
            <input
              type="radio"
              name="gender"
              value="Female"
              checked={input.gender === "Female"}
              onChange={handleChange}
              className="mr-1"
            />
             Female
          </label>
        </div>

        {/* Confirmation */}
        <div className="mb-4">
          <label className="flex items-center">
            <input
              type="checkbox"
              name="confirmation"
              checked={input.confirmation}
              onChange={handleChange}
              className="mr-2"
            />
             Confirm the data
          </label>
        </div>

        {/* Submit button */}
        <button
          onClick={handleSubmit}
          className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition duration-300"
        >
           Save
        </button>
      </div>
    </div>
  );
}

export default Ayyan;
