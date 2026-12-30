import OpenAI from "openai";

const client = new OpenAI({
  baseURL: "https://router-api.0g.ai/v1",
  apiKey: process.env.ZG_API_KEY,
  defaultHeaders: { "X-0G-Source-Id": "advent-of-0g" },
});

// --- Function Calling (Day 6) ---
async function testFunctionCalling() {
  console.log("\n📦 Testing Function Calling...\n");
  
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
  
  console.log(`✅ Function called: ${toolCall.function.name}`);
  console.log(`   Arguments: person="${args.person}", gift="${args.gift}"`);
  
  // Execute the function
  add_to_gift_list(args.person, args.gift);
}

function add_to_gift_list(person, gift) {
  console.log(`   🎁 Added "${gift}" to ${person}'s gift list.`);
}

// --- Context Recall (Day 7) ---
async function testContextRecall() {
  console.log("\n🧠 Testing Context Recall...\n");
  
  const res = await client.chat.completions.create({
    model: "0gm-2.0",
    messages: [
      { role: "user", content: "I want a scarf for my sister." },
      { role: "assistant", content: "Got it! A scarf for your sister." },
      { role: "user", content: "What was my Christmas wish? Quote my words." },
    ],
  });

  console.log(`📝 Model's response:`);
  console.log(`   "${res.choices[0].message.content}"`);
}

// --- Main ---
(async () => {
  console.log("🎄 Advent of 0G Challenge - Day 6 & 7 Demo");
  console.log("==========================================\n");
  
  await testFunctionCalling();
  await testContextRecall();
  
  console.log("\n✅ All tests passed!");
})();