import ort from "onnxruntime-node";
import path from "path";

let session;

export const loadModel = async () => {
  const modelPath = path.resolve("src/models/onnx/allergen_0.onnx");
  session = await ort.InferenceSession.create(modelPath);
};

export const predictAllergen = async (tensor) => {
  const feeds = { input: tensor };
  const results = await session.run(feeds);
  return results;
};
