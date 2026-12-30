import OpenAI from "openai";

// Create the 0G client
const client = new OpenAI({
  baseURL: "https://router-api.0g.ai/v1",
  apiKey: process.env.ZG_API_KEY, // This will be set in Vercel environment variables
  defaultHeaders: { "X-0G-Source-Id": "advent-of-0g" },
});

async function testFunctionCalling() {
  const output = document.getElementById("function-output");
  output.textContent = "Testing...";
  
  try {
    const res = await client.chat.completions.create({
      model: "0gm-2.0",
      messages: [{ role: "user", content: "Add a scarf for my sister to the gift list." }],
      tools: [{
        type: "function",
        function: {
          name: "add_to_gift_list",
          description: "Add a gift idea for a person",
          parameters: {
            type: "object",
            properties: { person: { type: "string" }, gift: { type: "string" } },
            required: ["person", "gift"],
          },
        },
      }],
    });

    const toolCall = res.choices[0].message.tool_calls[0];
    const args = JSON.parse(toolCall.function.arguments);
    
    output.textContent = `✅ Function called: ${toolCall.function.name}\n   Arguments: person="${args.person}", gift="${args.gift}"`;
  } catch (error) {
    output.textContent = `❌ Error: ${error.message}`;
  }
}

async function testContextRecall() {
  const output = document.getElementById("context-output");
  output.textContent = "Testing...";
  
  try {
    const res = await client.chat.completions.create({
      model: "0gm-2.0",
      messages: [
        { role: "user", content: "I want a scarf for my sister." },
        { role: "assistant", content: "Got it! A scarf for your sister." },
        { role: "user", content: "What was my Christmas wish? Quote my words." },
      ],
    });

    output.textContent = `📝 Model's response:\n   "${res.choices[0].message.content}"`;
  } catch (error) {
    output.textContent = `❌ Error: ${error.message}`;
  }
}

// Make functions available globally for the HTML buttons
window.testFunctionCalling = testFunctionCalling;
window.testContextRecall = testContextRecall;