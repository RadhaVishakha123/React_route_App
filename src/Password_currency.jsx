import Password from "./Password _gerenerater";
import CurrencyConverter from "./CurrencyConverters";
import Headers from "./Headers";
export default function Password_currency(){
return(
    <>
   <Headers/>
    <div className="flex justify-center items-center h-screen bg-blue-100">
  <div className=" p-6 rounded-lg shadow bg-blue-200">
    <div className=' bg-cyan-50 w-full p-3 rounded-2xl shadow-cyan-300'>
    <CurrencyConverter/>
    </div>
    <div className='bg-cyan-100 w-full p-3 rounded-2xl shadow-cyan-300 mt-2'>
    <Password/>
    </div>
    <br/>
    
  </div>
</div>
    </>
)
}