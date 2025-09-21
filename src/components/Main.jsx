import React from 'react'
import Clauder_recipie from './Clauder_recipie'
import IngredientsList from './IngredientsList'
import { getRecipeFromMistral } from '../ai'

const Main = () => {
    const [myingredients, setmyIngredients] = React.useState([])

    const [recipe , setrecipe] = React.useState("")
    const RecipeSection = React.useRef(null)

    React.useEffect(()=>{
      if (RecipeSection.current !== null) {
        RecipeSection.current.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }
    })
    async function getRecipie(){
      const RecipieMarkdown = await getRecipeFromMistral(myingredients)
      setrecipe(RecipieMarkdown)
    }

    function addingredient(formData){
      // Get the values of the form inputs
      const newingridents = formData.get('ingridents')
      setmyIngredients(prevIngredients => [...prevIngredients, newingridents])
  
    } 
  
  
  return (
    <>
            <form className='form' action={addingredient}>
            <input type="text" className='form-input' placeholder='e.g oregano' name='ingridents'/>
            <button type="submit" className='form-button'  >+ Add ingredients</button>
        </form>
        {/* <ul className='ingredients-list'>
            { ingredientsItems}
        </ul> */}

        {myingredients.length > 0 && 
            <IngredientsList 
              ref ={RecipeSection}
              myingredients={myingredients} 
              getRecipie={getRecipie}
            />}

            {setrecipe && <Clauder_recipie  recipe={recipe}/>}
            
    </>
  )
}

export default Main
