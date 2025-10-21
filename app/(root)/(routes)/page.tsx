import { Categories } from "@/components/categories";
import SearchInput from "@/components/search-input";
import { Category } from "@/lib/generated/prisma";
import prismadb from "@/lib/prismadb";

const RootPage = async () => {
  const categories: Category[] = await prismadb.category.findMany();

  return (
    <div className="h-full p-4 space-y-2">
      <SearchInput />
      <Categories data={categories} />
    </div>
  );
};

export default RootPage;
