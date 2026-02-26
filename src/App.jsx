import { useState } from "react";

function App() {
  const [user, setUser] = useState({
    firstName : "",
    lastName : "",
    email : "",
    password : "",
    phoneNumber : "", 
  });
  const handleInput = (e) =>{
    const {name, value} = e.target;
    setUser((prev)=>(
      {...prev, [name] : value}
    
    ));
  }
  const handleFormSubmit = (e) =>{
    e.preventDefault();
   
    console.log(user)
  }
  return (
    <section className="bg-blue-100 h-full py-8">
      <div className="md:w-100 w-74 mx-auto bg-white rounded-lg shadow-[0px_0px_10px_#cccccc]  px-6 py-6 ">
        <h2 className="text-2xl mb-2 font-bold">Sign Up </h2>
        <p className="text-gray-500 mb-2 text-sm">
          Please fill in this form to create an account
        </p>
        <form action="" onSubmit={handleFormSubmit}>
          <label htmlFor="firstName" className="text-sm">
            {" "}
            First Name
            <input
            value={user.firstName}
              type="text"
              name="firstName"
              placeholder="Enter First Name"
              className="w-full border border-gray-300 rounded-lg mb-4 p-2 outline-0 focus:ring-2 focus:ring-blue-500 text-sm" onChange={handleInput}
            />
          </label>
          <label htmlFor="lastName" className="text-sm">
            Last Name
            <input
            value={user.lastName}
              type="text"
              name="lastName"
              placeholder="Enter Last Name"
              className="w-full border border-gray-300 rounded-lg mb-4 p-2 outline-0 focus:ring-2 focus:ring-blue-500 text-sm"  onChange={handleInput}
            />
          </label>
          <label htmlFor="email" className="text-sm">Email
            <input
            value={user.email}
              type="text"
              name="email"
              placeholder="Enter Email"
              className="w-full border border-gray-300 rounded-lg mb-4 p-2 outline-0 focus:ring-2 focus:ring-blue-500 text-sm"  onChange={handleInput}
            />
          </label>
          <label htmlFor="password" className="text-sm">Password
            <input
            value={user.password}
              type="text"
              name="password"
              placeholder="Enter Password"
              className="w-full border border-gray-300 rounded-lg mb-4 p-2 outline-0 focus:ring-2 focus:ring-blue-500 text-sm " onChange={handleInput}
            />
          </label>
          <label htmlFor="phoneNumber" className="text-sm">Phone Number
            <input
            value={user.phoneNumber}
              type="text"
              name="phoneNumber"
              placeholder="Enter PhoneNumber"
              className="w-full border border-gray-300 rounded-lg mb-4 p-2 outline-0 focus:ring-2 focus:ring-blue-500 text-sm" onChange={handleInput}
            />
          </label>
          <p className="text-gray-400 text-sm">
            By creating an account you agree to our<span> Terms & Privacy</span>
          </p>
          <button className="capitalize bg-blue-500 text-white w-full mt-4 rounded-lg p-2"> sign up</button>
        </form>
      </div>
    </section>
  );
}

export default App;
