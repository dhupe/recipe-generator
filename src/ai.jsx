import OpenAI from "openai";

const SYSTEM_PROMPT = `
You are an assistant that receives a list of ingredients that a user has and suggests a recipe they could make with some or all of those ingredients. You don't need to use every ingredient they mention in your recipe. The recipe can include additional ingredients they didn't mention, but try not to include too many extra ingredients. Format your response in markdown to make it easier to render to a web page.
`;

const client = new OpenAI({
    baseURL: "https://router.huggingface.co/v1",
    apiKey: import.meta.env.VITE_HF_ACCESS_TOKEN,
    dangerouslyAllowBrowser: true, // <-- add this line
});

export async function getRecipeFromMistral(ingredientsArr) {
    if (!ingredientsArr?.length) {
        throw new Error('No ingredients provided');
    }

    const ingredientsString = ingredientsArr.join(", ");

    try {
        const chatCompletion = await client.chat.completions.create({
            model: "katanemo/Arch-Router-1.5B:hf-inference",
            messages: [
                {
                    role: "system",
                    content: SYSTEM_PROMPT,
                },
                {
                    role: "user",
                    content: `I have ${ingredientsString}. Please give me a recipe you'd recommend I make!`,
                },
            ],
        });

        const message = chatCompletion.choices?.[0]?.message?.content;
        if (!message) {
            throw new Error('Invalid response from API');
        }
        return message;
    } catch (err) {
        console.error('Recipe generation failed:', err.message);
        throw err;
    }
}

