import React from 'react'
import ReactMarkdown from 'react-markdown'

const Clauder_recipie = ({ recipe }) => {
    return (
        <section className="recipe-container">
            <ReactMarkdown>
                {recipe || "# No recipe available\nAdd ingredients and click 'Get a recipe' to generate one."}
            </ReactMarkdown>
        </section>
    )
}

export default Clauder_recipie
