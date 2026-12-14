
const Card = ({ title, children }) => {
  return (
    <>
 
     <div className="p-2 w-60 mt-5">
     <div className="rounded-lg border bg-white p-4 shadow-md">
      <h2 className="text-xl font-bold">{title}</h2>

      {children}
    </div>
   </div>
   </>
  
  );
};

export default Card;
