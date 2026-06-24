import 'dotenv/config';

const OpenAIAPIResponse = async (message) => {
    const options = {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        },
        body: JSON.stringify({
            model: "gpt-4o-mini",
            messages: [{
                role: "user",
                content: message
            }]
        })
    };
    try {
        const response = await fetch("https://api.openai.com/v1/chat/completions", options);
        const data = await response.json();
        console.log("Status:", response.status); // for cureenlty showing api tokean are not avaiable
        console.log("Response:", data);
        return data.choices[0].message.content;
    } catch (err) {
        console.log(err);
        throw new Error("Error occurred");
    }
}

export default OpenAIAPIResponse;