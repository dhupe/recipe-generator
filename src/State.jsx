//  import React from "react"

// export default function App() {
//     let [Count, setCount] = React.useState(0)
//     function handlepluskey(){
//         setCount(prevCount => prevCount + 1)
//     }

//     function handleminuskey(){
//         setCount(prevCount => prevCount - 1)
//     }
//     return (
//         <main className="container">
//             <h1>How many times will Bob say "state" in this section?</h1>
//             <div className="counter">
//                 <button className="minus" onClick={handleminuskey} aria-label="Decrease count">–</button>
//                 <h2 className="count">{Count}</h2>
//                 <button className="plus" aria-label="Increase count" onClick={handlepluskey}>+</button>
//             </div>
//         </main>
//     )
// }
// toggling state

// export default function State() {
//     let [isGoingOut, setIsGoingOut] = React.useState(yes)
//     const handleToggle = () => {
//         setIsGoingOut(prevState =>!prevState)
//     }
    

//     return (
//         <main>
//             <h1 className="title">Do I feel like going out tonight?</h1>
//             <button className="value">{isGoingOut}</button>
//         </main>
//     )
// }


import React from 'react'

const State = () => {
    const [isGoingOut, setIsGoingOut] = React.useState(false)
    
    function handleClick() {
        setIsGoingOut(prevState => !prevState)
    }

    return (
        <div className="state-container">
            <h1 className="title">Do I feel like going out tonight?</h1>
            <button 
                className="value"
                onClick={handleClick}
            >
                {isGoingOut ? "Yes" : "No"}
            </button>
        </div>
    )
}

export default State