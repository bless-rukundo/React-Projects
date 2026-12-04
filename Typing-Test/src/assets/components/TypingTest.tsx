import { useState, useEffect } from "react";

async function handleFetch(){
  try{
    const response = await fetch("https://dummyjson.com/quotes/random");
    if(!response.ok){
      throw new Error(`Error: ${response.status}`);
    }
   const data = response.json();
   return data;
  }catch(error){
    alert(error);
  }
}

const [timer, setTimer] = useState(0)
const [start, setStart] = useState(false);
const [isRunning, setIsRunning] = useState(false);
export default function TypingTest(){

useEffect(()=>{
  if(!start) return;

  const timer = setInterval(()=>{
    if(timer>0){
     setIsRunning(true);
     setTimer((prevTimer)=> prevTimer-1);
    }
  }, 1000);

  return ()=>{
    handleFetch();
    clearInterval(timer)
  }
}, [])

  return (
      <div className="flex gap-3 mt-4">
        <p>Time Left: <strong>{timer}</strong>s</p>
        <p>Mistakes: <strong>0</strong></p>
        <p>WPM: <strong>0</strong></p>
        <p>CPM: <strong>0</strong></p>
        <button className="button">Try Again</button>
      </div>

  );
};


