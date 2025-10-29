import { Link,NavLink } from "react-router-dom"
export default function Headers(){
    return(
        <>
        <div className="flex justify-between w-full bg-blue-200 h-15 pt-4 px-4">
            <div>
                Demo
            </div>
            <nav className=" space-x-6 text-gray-700">
                
            
                <NavLink to="/Home" className={({isActive})=>(isActive?"text-blue-800":"text-gray-700")}>Home</NavLink>
                <NavLink to="/About" className={({isActive})=>(isActive?"text-blue-800":"text-gray-700")}>About</NavLink>
                <NavLink to="/Password_currency" className={({isActive})=>(isActive?"text-blue-800":"text-gray-700")}>Password_currency</NavLink>  
            </nav>
            <div className=" w-20 border-2 text-center border-e-indigo-300 text-cyan-50 rounded-lg bg-blue-400 mb-2 mt-1.5 outline-none">
                <button>Logout</button>
            </div>
        </div>
        </>
    )
}