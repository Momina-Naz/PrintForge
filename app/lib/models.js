import modelsData from "../data/models.json";

export async function getAllModels() {
  return modelsData;
}

export async function getModelById(id) {
  const foundModel = modelsData.find(
    (model) => model.id.toString() === id.toString()
  );
  if (!foundModel) {
    throw new Error("model not found");
  }
  return foundModel;
}

export async function getModelsByCategory(category) {
  const allModelsCopy = [...modelsData];

  if (category) {
    const filteredModels = allModelsCopy.filter(
      (model) => model.category === category
    );
    return filteredModels;
  } else {
    return modelsData;
  }
}
