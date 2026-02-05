import ModelsGrid from "@/app/components/ModelsGrid";
import { getModelsByCategory } from "@/app/lib/models";

export default async function CategoryPage({ params }) {
  const { categoryName } = await params;
  const models = await getModelsByCategory(categoryName);

  return <ModelsGrid models={models} title={categoryName} />;
}
