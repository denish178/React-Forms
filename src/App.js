import React, { useState } from "react";

// The main App component
export default function App() {
  // State to hold all form data in a single object
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    comments: "",
    isVisible: true,
    mode: "",
    favCar: "defender", // Setting a default value
  });

  /**
   * Handles changes for all input fields.
   * It dynamically updates the corresponding property in the formData state.
   * @param {object} event - The event object from the input field.
   */
  function changeHandler(event) {
    const { name, value, checked, type } = event.target;
    setFormData((prevFormData) => {
      return {
        ...prevFormData,
        [name]: type === "checkbox" ? checked : value,
      };
    });
  }

  /**
   * Handles the form submission.
   * Prevents the default page reload and logs the form data.
   * @param {object} event - The form submission event.
   */
  function submitHandler(event) {
    event.preventDefault();
    // Here you can process the form data, e.g., send it to a server.
    console.log("Final Form Data:");
    console.log(formData);
  }

  return (
    // Main container with flexbox to center the form
    <div className="w-full min-h-screen bg-gray-900 text-gray-200 flex flex-col items-center justify-center p-4 font-sans">
      <div className="w-full max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8 text-white">
          Contact Us
        </h1>

        {/* The main form element with an onSubmit handler */}
        <form
          onSubmit={submitHandler}
          className="bg-gray-800 p-8 rounded-2xl shadow-lg space-y-6"
        >
          {/* First Name and Last Name in a responsive row */}
          <div className="flex flex-col sm:flex-row gap-6">
            <div className="flex-1">
              <label
                htmlFor="firstName"
                className="block text-sm font-medium mb-2 text-gray-400"
              >
                First Name
              </label>
              <input
                type="text"
                placeholder="Enter First Name"
                onChange={changeHandler}
                name="firstName"
                value={formData.firstName}
                id="firstName"
                className="w-full bg-gray-700 border border-gray-600 text-gray-200 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none transition duration-200"
              />
            </div>
            <div className="flex-1">
              <label
                htmlFor="lastName"
                className="block text-sm font-medium mb-2 text-gray-400"
              >
                Last Name
              </label>
              <input
                type="text"
                placeholder="Enter Last Name"
                onChange={changeHandler}
                name="lastName"
                value={formData.lastName}
                id="lastName"
                className="w-full bg-gray-700 border border-gray-600 text-gray-200 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none transition duration-200"
              />
            </div>
          </div>

          {/* Email Input */}
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium mb-2 text-gray-400"
            >
              Email Address
            </label>
            <input
              type="email"
              placeholder="you@example.com"
              onChange={changeHandler}
              name="email"
              value={formData.email}
              id="email"
              className="w-full bg-gray-700 border border-gray-600 text-gray-200 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none transition duration-200"
            />
          </div>

          {/* Comments Textarea */}
          <div>
            <label
              htmlFor="comments"
              className="block text-sm font-medium mb-2 text-gray-400"
            >
              Your Comments
            </label>
            <textarea
              placeholder="Enter your comments here"
              onChange={changeHandler}
              name="comments"
              value={formData.comments}
              id="comments"
              rows="4"
              className="w-full bg-gray-700 border border-gray-600 text-gray-200 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none transition duration-200"
            />
          </div>

          {/* Checkbox */}
          <div className="flex items-center">
            <input
              type="checkbox"
              onChange={changeHandler}
              name="isVisible"
              id="isVisible"
              checked={formData.isVisible}
              className="h-5 w-5 rounded border-gray-500 bg-gray-700 text-blue-600 focus:ring-blue-500"
            />
            <label htmlFor="isVisible" className="ml-3 text-sm text-gray-300">
              Am I visible to you?
            </label>
          </div>

          {/* Radio Buttons with Fieldset */}
          <fieldset>
            <legend className="text-sm font-medium mb-2 text-gray-400">
              Mode
            </legend>
            <div className="flex items-center gap-6 mt-2">
              <div className="flex items-center">
                <input
                  type="radio"
                  onChange={changeHandler}
                  name="mode"
                  value="Online-Mode"
                  id="Online-Mode"
                  checked={formData.mode === "Online-Mode"}
                  className="h-4 w-4 border-gray-500 bg-gray-700 text-blue-600 focus:ring-blue-500"
                />
                <label
                  htmlFor="Online-Mode"
                  className="ml-2 text-sm text-gray-300"
                >
                  Online Mode
                </label>
              </div>
              <div className="flex items-center">
                <input
                  type="radio"
                  onChange={changeHandler}
                  name="mode"
                  value="Offline-Mode"
                  id="Offline-Mode"
                  checked={formData.mode === "Offline-Mode"}
                  className="h-4 w-4 border-gray-500 bg-gray-700 text-blue-600 focus:ring-blue-500"
                />
                <label
                  htmlFor="Offline-Mode"
                  className="ml-2 text-sm text-gray-300"
                >
                  Offline Mode
                </label>
              </div>
            </div>
          </fieldset>

          {/* Select Dropdown */}
          <div>
            <label
              htmlFor="favCar"
              className="block text-sm font-medium mb-2 text-gray-400"
            >
              Choose Your Favourite Car
            </label>
            <select
              onChange={changeHandler}
              name="favCar"
              id="favCar"
              value={formData.favCar}
              className="w-full bg-gray-700 border border-gray-600 text-gray-200 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none transition duration-200"
            >
              <option value="scorpio">Scorpio</option>
              <option value="fortuner">Fortuner</option>
              <option value="thar">Thar</option>
              <option value="legender">Legender</option>
              <option value="defender">Defender</option>
            </select>
          </div>

          {/* Submit Button */}
          <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-blue-500">
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}
