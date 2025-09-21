import React, { useState } from 'react'

const Array = () => {

    const [myFavoriteThings, setmyFavoriteThings] = useState([])
    const allFavoriteThings = ["💦🌹", "😺", "💡🫖", "🔥🧤", "🟤🎁", 
  "🐴", "🍎🥧", "🚪🔔", "🛷🔔", "🥩🍝"]
  const thingsElements = myFavoriteThings.map(thing => <p key={thing}>{thing}</p>)

  function addFavoriteThing() {

    setmyFavoriteThings(prevThings => [...prevThings, allFavoriteThings[prevThings.length]
    ]
)
}
  return (
    <>
     <button onClick={addFavoriteThing}>Add item</button>
      <section aria-live="polite">
        {thingsElements}
      </section>
    </>
  )
}

export default Array
