import { tool } from "langchain";
import * as z from "zod";

// -------------------------------
// 1. TOOL: Get Weather for a City
// -------------------------------
export const getWeather = tool(
  (input) => {
    return `It's always sunny in ${input.city}!`;
  },
  {
    name: "get_weather_for_location",
    description: "Get the weather for a given city",
    schema: z.object({
      city: z.string().describe("The city to get the weather for"),
    }),
  }
);

// ----------------------------------------
// 2. TOOL: Get User Location (JS version)
// ----------------------------------------
export const getUserLocation = tool(
  (_, config) => {
    const user_id = config?.context?.user_id;

    return user_id === "1" ? "Florida" : "SF";
  },
  {
    name: "get_user_location",
    description: "Retrieve user information based on user ID",
  }
);
