import React from "react";

export default function Cform(props){
    return(
        <div>
        <form action={props.submission}>
                <input type="text" name="ingredient" placeholder="e.g curry" aria-label="add ingridient" id="input"/>
                <button type="submit">+ Add Ingredient</button>
            </form>

           { props.ingredientList.length > 0 && (<footer>
                 <h1>Ingredients on Hand:</h1>
                <ul className="ingredients-list" id="ingredients">
                    {props.ingredientListItem}
                </ul>
                {
                props.ingredientList.length > 3 && <div className="get-recipe-container">
                    <div ref={props.ref}>
                        <h3>Ready for Recipe?</h3>
                        <p className="small">Generate a recipe from your list of Ingredients</p>
                    </div>
                    <button onClick={props.display}>Get a recipe</button>
                </div>
                }
                
            </footer>)}
            </div>

    )
}
