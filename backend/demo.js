async function getData() {
    const response = await fetch("http://localhost:11434/api/generate", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            model: "llama3.2",
            prompt: "Who are you?",
            stream: true,
        }),
    });

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    const data = []

    while (true) {
        const { done, value } = await reader.read();

        if (done) break;

        const chunk = await decoder.decode(value, { stream: true });
        console.log(chunk);
        data.push(await chunk.response)
    }
    return data
}

getData().then(resp => {
    console.log(resp)
})