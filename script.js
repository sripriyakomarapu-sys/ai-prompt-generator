function generatePrompt() {

    const topic = document.getElementById("topic").value;
    const format = document.getElementById("format").value;
    const audience = document.getElementById("audience").value;
    const tone = document.getElementById("tone").value;
    const length = document.getElementById("length").value;
    const purpose = document.getElementById("purpose").value;
    const instructions = document.getElementById("instructions").value;

    const seo = document.getElementById("seo").checked;
    const visuals = document.getElementById("visuals").checked;

    let prompt = "";

    if(format === "blog") {

        prompt = `
Act as an expert blog writer.

Create a detailed blog post on:

Topic: ${topic}
Audience: ${audience}
Tone: ${tone}
Length: ${length}
Purpose: ${purpose}

Requirements:
1. Engaging introduction
2. Clear headings and subheadings
3. Examples where relevant
4. Practical insights
5. Strong conclusion
`;

        if(seo){
            prompt += `
6. Include SEO keywords
7. Add meta title and meta description
`;
        }

    } else {

        prompt = `
Act as a professional presentation designer.

Create a presentation on:

Topic: ${topic}
Audience: ${audience}
Tone: ${tone}
Slides: ${length}
Purpose: ${purpose}

For every slide provide:

1. Slide Title
2. Bullet Points
3. Speaker Notes
`;

        if(visuals){
            prompt += `
4. Visual Suggestions
5. Icons
6. Charts or Diagrams
`;
        }

        prompt += `
Presentation Structure:

- Title Slide
- Introduction
- Main Content
- Summary
- Q&A
`;
    }

    if(instructions){
        prompt += `

Additional Instructions:
${instructions}`;
    }

    document.getElementById("output").value = prompt;
}

function copyPrompt() {

    const output = document.getElementById("output");

    output.select();

    navigator.clipboard.writeText(output.value);

    alert("Prompt Copied Successfully!");
}
