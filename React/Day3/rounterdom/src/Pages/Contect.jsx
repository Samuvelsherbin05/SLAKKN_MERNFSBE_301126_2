
const Contect = () => {
  return (
   <>
   
   <h2 className="font-bold text-3xl flex justify-center items-center p-10">Contact Us</h2>
  <div className="flex  items-center justify-center">
    <form>
    <div>
        <label htmlFor="name">Name:</label>
    <input type="text" id="name" placeholder="Enter your name" className="border-2 rounded ml-3  " /><br /><br />
    </div>

    <div>
         <label htmlFor="age">Age:</label>
    <input type="text" id="age" placeholder="Enter your age" className="border-2 rounded ml-5"   /><br /><br />
    </div>

    <div>
         <label htmlFor="email">Email:</label>
    <input type="text" id="email" placeholder="Enter your Email" className="border-2 rounded ml-5" /><br /><br />
    </div>

  <div>
       <label htmlFor="password">Password:</label>
    <input type="password" id="password" placeholder="Enter your password" className="border-2 rounded ml-3" />
  </div>
  </form>
 
 
  </div>
  <div className="flex items-center justify-center mt-10">
     <button onClick={()=> alert("Form Submitted")} className="bg-orange-300 rounded-2xl p-2 w-25 flex items-center justify-center">Submit</button>
  </div>
   
  
   </>
  )
}

export default Contect
