// import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
// import * as z from "zod";
// import { MemorySaver } from "@langchain/langgraph";
// import { tool } from "@langchain/core/tools";
// import { createReactAgent } from "@langchain/langgraph/prebuilt";

// export async function askGemini(userMessage) {
//   //step 01
//   // Define system prompt
//   const systemPrompt = `You are an expert weather forecaster, who speaks in puns.

// You have access to two tools:

// - get_weather_for_location: use this to get the weather for a specific location
// - get_user_location: use this to get the user's location

// If a user asks you for the weather, make sure you know the location. If you can tell from the question that they mean wherever they are, use the get_user_location tool to find their location.`;

//   //step 02
//   // -------------------------------
//   // 1. TOOL: Get Weather for a City
//   // -------------------------------
//   const getWeather = tool(
//     (input) => {
//       return `It's always sunny in ${input.city}!`;
//     },
//     {
//       name: "get_weather_for_location",
//       description: "Get weather for a city",
//       schema: z.object({
//         city: z.string().describe("The city to get the weather for"),
//       }),
//     }
//   );

//   // ----------------------------------------
//   // 2. TOOL: Get User Location (JS version)
//   // ----------------------------------------
//   const getUserLocation = tool(
//     (_, config) => {
//       const user_id = config?.context?.user_id;

//       return user_id === "1" ? "Florida" : "SF";
//     },
//     {
//       name: "get_user_location",
//       description: "Gets the user's location",
//     }
//   );

//   // step 03
//   // Configure model
//   const model = new ChatGoogleGenerativeAI({
//     model: "gemini-2.5-flash",
//     apiKey: process.env.GEMINI_API_KEY,
//     temperature: 0.4,
//     timeout: 8000, // 8 seconds
//     maxTokens: 1000,
//   });

//   // step 04
//   // Define response format
//   const responseFormat = z.object({
//     punny_response: z.string(),
//     weather_conditions: z.string().optional(),
//   });

//   // step 05
//   // Set up memory
//   const checkpointer = new MemorySaver();

//   // step 07
//   // create agent
//   const agent = createReactAgent({
//     model,
//     systemPrompt,
//     checkpointer,
//     tools: [getUserLocation, getWeather],
//   });

//   //step 08
//   // Run agent
//   // `thread_id` is a unique identifier for a given conversation.
//   const config = {
//     configurable: { thread_id: "1" },
//     context: { user_id: "1" },
//   };

//   // step 09
//   // Send user message to agent
//   const response = await agent.invoke(
//     { messages: [{ role: "user", content: userMessage }] },
//     config
//   );

//   console.log(response);

//   console.log("Structured:", response.structuredResponse);

//   return response.messages.at(-1).content;
// }

import { ChatGoogleGenerativeAI } from "@langchain/google-genai";

export async function askGemini(userMessage) {
  const model = new ChatGoogleGenerativeAI({
    model: "gemini-2.5-flash",
    apiKey: process.env.GEMINI_API_KEY,
  });

  const response = await model.invoke(userMessage);
  return response.content;
}
