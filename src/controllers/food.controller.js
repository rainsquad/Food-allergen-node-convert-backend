import { predictAllergen } from "../services/foodAllergen.service.js";

export const predictFood = async (req, res) => {
  const { input } = req.body;
  const result = await predictAllergen(input);
  res.json(result);
};
