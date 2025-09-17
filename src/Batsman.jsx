import { useState } from "react";

export default function Batsman(){
 
 const  [runs, setRun] = useState(0); 

  const [sixes, setSixes] = useState(0);
    
    const handleSingle = () => {
        const updateRuns = runs + 1;
        setRun(updateRuns);
    }
    
    const handleFour =() => {
        const updateRuns = runs + 4;
        setRun(updateRuns);
    }

    const handleSix =() => {
        const updateRuns = runs + 6;
        const updatedSixes = sixes + 1;
        setSixes(updatedSixes)
        setRun(updateRuns);
    }
    return(
        <div>
            <h3>Player: Bangla Batsman</h3>
            <p><small>sixes: {sixes}</small></p> 
            {
                runs > 100 && <p>Your Score: Century</p>
            }
            <h1>Score: {runs}</h1>
            <button onClick={handleSingle}>Singles</button>
            <button onClick={handleFour}>Four</button>
            <button onClick={handleSix}>Six</button >
        </div>
    )
}