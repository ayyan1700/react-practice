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



// import { useState } from "react";

// const defaultValue = {
//   name: "",
//   email: "",
//   password: "",
//   gender: "",
//   termsAccepted: false,
// };

// function Ayyan() {
//   const [inputs, setInputs] = useState(defaultValue);

//   function handleChange(e) {
//     const { name, checked, value, type } = e.target;
//     setInputs((prevData) => ({
//       ...prevData,
//       [name]: type === "checkbox" ? checked : value,
//     }));
//   }

//   const handleSubmit = (e) => {
//     e.preventDefault();

//      if (!inputs.termsAccepted) {
//       alert("Please accept the terms and conditions.");
//       return;
//     }
//     console.log("Form submitted:", inputs);
//     setInputs(defaultValue);
//   };

//   return (
//     <form
//       onSubmit={handleSubmit}
//       className="max-w-md mx-auto p-6 bg-white shadow-lg rounded-lg space-y-4"
//     >
//       <h2 className="text-2xl font-bold mb-4 text-center">User Registration</h2>

//       {/* Name */}
//       <div>
//         <label className="block text-sm font-medium mb-1">Name</label>
//         <input
//           type="text"
//           name="name"
//           value={inputs.name}
//           onChange={handleChange}
//           placeholder="Enter Name"
//           required
//           className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//         />
//       </div>

//       {/* Email */}
//       <div>
//         <label className="block text-sm font-medium mb-1">Email</label>
//         <input
//           type="email"
//           name="email"
//           value={inputs.email}
//           onChange={handleChange}
//           placeholder="Enter Email"
//           required
//           className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//         />
//       </div>

//       {/* Password */}
//       <div>
//         <label className="block text-sm font-medium mb-1">Password</label>
//         <input
//           type="password"
//           name="password"
//           value={inputs.password}
//           onChange={handleChange}
//           placeholder="Enter Password"
//           required
//           className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//         />
//       </div>

//       {/* Gender */}
//       <div>
//         <p className="text-sm font-medium mb-1">Gender</p>
//         <div className="flex items-center gap-4">
//           <label className="flex items-center gap-1">
//             <input
//               type="radio"
//               name="gender"
//               value="male"
//               checked={inputs.gender === "male"}
//               onChange={handleChange}
//               required
//             />
//             Male
//           </label>

//           <label className="flex items-center gap-1">
//             <input
//               type="radio"
//               name="gender"
//               value="female"
//               checked={inputs.gender === "female"}
//               onChange={handleChange}
//             />
//             Female
//           </label>

//           <label className="flex items-center gap-1">
//             <input
//               type="radio"
//               name="gender"
//               value="other"
//               checked={inputs.gender === "other"}
//               onChange={handleChange}
//             />
//             Other
//           </label>
//         </div>
//       </div>

//       {/* Terms and Conditions */}
//       <div className="flex items-center">
//         <input
//           type="checkbox"
//           name="termsAccepted"
//           checked={inputs.termsAccepted}
//           onChange={handleChange}
//           className="mr-2"
//         />
//         <label className="text-sm">I accept the terms and conditions</label>
//       </div>

//       {/* Submit Button */}
//       <button
//         type="submit"
//         className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
//       >
//         Register
//       </button>
//     </form>
//   );
// }

// export default Ayyan;







// import React, { useState } from 'react'

// function Abc() {

//     const [items, setitems] = useState(['ali', 'rizwan', 'umer', 'wajid'])
//     const [editIndex, seteditIndex] = useState()
//     const [editValue, seteditValue] = useState("")

//     const handleDel = (i) => {
//         console.log(i);
//         const update = items.filter((item, index) => index !== i)
//         console.log(update);
//         setitems(update)
//     }


//     const handleEdit = (i) => {
//         console.log(i)
//         seteditIndex(i)
//         seteditValue(items[i])

//     }

// const handleUpdate = () => {
//   let update = [...items];
//   update[editIndex] = editValue;
//   setitems(update);
//   seteditIndex(null);
//   seteditValue('');
// };



//     return (
//         <div>
//             {
//                 items.map((item, index) => (
//                     <li key={index}>

//                         {
//                             editIndex == index ?
//                                 <>
//                                     <input type="text"
//                                     onChange={(e) => seteditValue(e.target.value)}
//                                     value={editValue}
//                                     />
//                                     <button onClick={handleUpdate}>Update</button>
//                                 </> :
//                                 <>
//                                     {item}

//                                     <button onClick={() => handleDel(index)}>Del</button>
//                                     <button onClick={() => handleEdit(index)}>Edit</button>

//                                 </>



//                         }



//                     </li>

//                 ))
//             }


//         </div>
//     )
// }

// export default Abc











    //     name: "",
    //     email: "",
    //     age: ""
    // });
    
    // function handleChange(e) {
    //     const updatedInput = { ...input };
    //     updatedInput[e.target.name] = e.target.value;
    //     getInput(updatedInput);
    // }

    // function handleClick() {
    //     alert(`name: ${input.name}\nemail: ${input.email}\nage: ${input.age}`);
    // }

    // return (
    //     <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4">
    //         <h1 className="text-3xl font-bold mb-6 text-gray-800">Ayyan Here</h1>

    //         <input
    //             type="text"
    //             onChange={handleChange}
    //             name="name"
    //             placeholder="Type name"
    //             className="mb-4 p-2 border border-gray-300 rounded w-64 focus:outline-none focus:ring-2 focus:ring-blue-500"
    //         />

    //         <input
    //             type="text"
    //             onChange={handleChange}
    //             name="email"
    //             placeholder="Type email"
    //             className="mb-4 p-2 border border-gray-300 rounded w-64 focus:outline-none focus:ring-2 focus:ring-blue-500"
    //         />

    //         <input
    //             type="text"
    //             onChange={handleChange}
    //             name="age"
    //             placeholder="Type age"
    //             className="mb-6 p-2 border border-gray-300 rounded w-64 focus:outline-none focus:ring-2 focus:ring-blue-500"
    //         />

    //         <button
    //             onClick={handleClick}
    //             className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition"
    //         >
    //             Show Input
    //         </button>
    //     </div>
    // );
