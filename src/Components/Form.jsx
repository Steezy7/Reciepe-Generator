import React from "react"
import Recipe from "./Recipe"
import Cform from "./Cform"
import getRecipeFromMistral from "./ai"
export default function Form(){
    const [recipeShown, setRecipeShown] = React.useState("");
    const [ingredients, setIngredients] = React.useState([]);
    const ingredientListItem = ingredients.map(ingredient => (<li 
        key={ingredient}>
            {ingredient}
        </li>))

    async function getRecipe(){
        const generatedRecipe = await getRecipeFromMistral(ingredients)
        setRecipeShown(generatedRecipe);
    }

    const recipeSection = React.useRef(null)
    
    React.useEffect(()=>{
        if (recipeShown !== "" && recipeSection.current !== null){
            recipeSection.current.scrollIntoView()
        }
    }, [recipeShown])

    function submit(formData){
        const newIngredient = formData.get("ingredient")

        setIngredients(prevIngredient => [...prevIngredient, newIngredient])
    }

    return (
        <main>
            <Cform 
                ingredientList = {ingredients} 
                submission = {submit} 
                display={getRecipe} 
                ingredientListItem = {ingredientListItem} 
                ref = {recipeSection}
            />
            <Recipe shown= {recipeShown}/>          

        </main>
    )
}

// import React from "react"

// export default function Main() {
//     const [text, setText] = React.useState({
//         "bottomText": "how hard",
//         "topText": "Walk into Mordor",
//         "image": "http://i.imgflip.com/1bij.jpg"
//       });

//       const [memeImages, setMemeImages] = React.useState([])

//     React.useEffect(()=>{
//         fetch(`https://api.imgflip.com/get_memes`)
//             .then(res => res.json())
//             .then(data => setMemeImages(data.data.memes))
//     }, [])

//       function handleChange(event){
//         const {value, name} = event.currentTarget;
//         setText(prevText => ({...prevText, [name]: value}))
//       }
//       React.useEffect(()=> 
//     console.log("ran"), [])

//     function getMemeImage(){
//         const randomNumber = Math.floor(Math.random() * memeImages.length)
//         const newMemeUrl = memeImages[randomNumber].url
//         setText(prevMeme => ({...prevMeme, image:newMemeUrl}))
//     }

//     return (
//         <main>
//             <div className="form">
//                 <label>Top Text
//                     <input
//                         type="text"
//                         placeholder="One does not simply"
//                         name="topText"
//                         defaultValue={text.topText}
//                         onChange={handleChange}
//                     />
//                 </label>

//                 <label>Bottom Text
//                     <input
//                         type="text"
//                         placeholder="Walk into Mordor"
//                         name="bottomText"
//                         defaultValue={text.bottomText}
//                         onChange={handleChange}
//                     />
//                 </label>
//                 <button onClick={getMemeImage}>Get a new meme image 🖼</button>
//             </div>
//             <div className="meme">
//                 <img src= {text.image} />
//                 <span className="top">{text.topText}</span>
//                 <span className="bottom">{text.bottomText}</span>
//             </div>
//         </main>
//     )
// }