import ModelsGrid from "../components/ModelsGrid";
import { getAllModels } from "../lib/models";
import Form from "next/form";

export default async function ModelsList({ searchParams }) {
  const resolvedSearchParams = await searchParams;
  const query = resolvedSearchParams.query ?? "";
  const models = await getAllModels();

  const filteredModels = models.filter((model) =>
    model.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <>
      <div className="flex items-center justify-end px-5 md:px-0 mb-8">
        <Form action="/3d-models" className="w-full px-5 md:px-0 md:max-w-xl">
          <input
            defaultValue={query}
            type="text"
            name="query"
            className="w-full py-3 pl-5 pr-5 text-sm placeholder-gray-500 bg-white border border-[#606060] rounded-full focus:border-[#606060] focus:outline-none focus:ring-0 md:text-base"
            placeholder="Search for a model"
          />
        </Form>
      </div>

      <ModelsGrid models={filteredModels} title="All Models" />
    </>
  );
}
