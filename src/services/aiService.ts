import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000",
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