import { useEffect,useState } from "react";
function UseCurrency(baseCurrency){
    const[data,setdata]=useState({});
    useEffect(()=>{
        fetch(`https://api.exchangerate-api.com/v4/latest/${baseCurrency}`).then(res=>res.json()).then(res=>setdata(res["rates"]));

    },[baseCurrency])
    return data;
}
export default UseCurrency;