import React, { useState,useCallback ,useEffect,useRef} from "react";
function Password(){
    const [length,setlength]=useState(8);
    const [password,setpassword]=useState("");
    const [charAllowed,setcharAllowed]=useState(false);
    const [digitAllowed,setdigitAllowed]=useState(false);
    let passwordref=useRef(null);//useRef is a React Hook that lets you create a reference to a DOM element (like an <input>).
    // const passwordgenerater=useCallback(()=>{
    //     let pass=""
    //     let str="mnbvcxzlkjhgfdsapoiuytrewq";
    //     if(charAllowed){
    //         str+="{}[]()!@#$%^&*"
    //     }
    //     if(digitAllowed) str+="0987654321"
    //     for(let i=0;i<=length;i++){
    //         let index=Math.ceil(Math.random()*str.length+1);
    //         pass+=str.charAt(index);
    //     }
    //     setpassword(pass);

    // },[length,password,charAllowed,digitAllowed]);
    useEffect(()=>{
let pass=""
        let str="mnbvcxzlkjhgfdsapoiuytrewq";
        if(charAllowed){
            str+="{}[]()!@#$%^&*"
        }
        if(digitAllowed) str+="0987654321"
        for(let i=0;i<=length;i++){
            let index=Math.ceil(Math.random()*str.length+1);
            pass+=str.charAt(index);
        }
        setpassword(pass);
    },[length,charAllowed,digitAllowed]);
//     .current gives access to the real input element.

// .select() is a built-in DOM method for <input> and <textarea> elements. (ctrl+A)
    function passwordcopy(){
        passwordref.current.select();
        navigator.clipboard.writeText(password);
        setTimeout(() => {
    alert("Password copied to clipboard!");
  }, 100);
}

    return(
        <>
        <h1>password generater</h1>
        <input ref={passwordref} className=" w-80 border-2 border-red-200 p-1.5 rounded-lg bg-blue-50 mb-2 mt-1.5 mr-1.5" type="text" placeholder="password" value={password} readOnly/>
        <button className=" w-20 border-2 border-red-200 p-1.5 rounded-lg bg-blue-50 mb-2 mt-1.5" onClick={passwordcopy}>copy</button>
        <br/>
        <input className=" w-80 border-2 border-red-200 rounded-lg bg-blue-50 " type="range" min={8} max={100} value={length} onChange={(e)=>{setlength(e.target.value)}}/><label  className="w-20  ml-2 text-lg">length:{length}</label>
        <br/><label>Number</label><input className=" w-9 border-2 border-red-200 p-1.5 rounded-lg bg-blue-50 mb-2 mt-1.5 mr-5" type="checkbox" defaultChecked={digitAllowed} onChange={()=>{setdigitAllowed((pve)=>!pve)}}/>
        <label>SpecialCharacter</label><input className=" w-9 border-2 border-red-200  rounded-lg bg-blue-50 mb-2 mt-1.5" type="checkbox" defaultChecked={charAllowed} onChange={()=>{setcharAllowed((pve)=>!pve)}}/>
      
        </>
    )
}
export default Password;