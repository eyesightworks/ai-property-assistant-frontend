import axios from "axios";

const api = axios.create({
  baseURL: "https://ai-property-assistant-backend.onrender.com",
});

export const generateDescription = async (data: {
  title: string;
  type: string;
  location: string;
  features: string;
}) => {
  const response = await api.post("/ai/generate-description", data);

  return response.data;
};