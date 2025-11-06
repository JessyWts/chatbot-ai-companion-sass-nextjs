import { Categories } from "@/components/categories";
import { Companions } from "@/components/companions";
import SearchInput from "@/components/search-input";
import { Category } from "@/lib/generated/prisma";
import prismadb from "@/lib/prismadb";

type RootPageProps = {
  searchParams: Promise<{
    categoryId: string;
    name: string;
  }>;
};

const RootPage = async ({ searchParams }: RootPageProps) => {
  const { categoryId, name } = await searchParams;
  const categories: Category[] = await prismadb.category.findMany();
  const companions = await prismadb.companion.findMany({
    where: {
      categoryId: categoryId,
      name: {
        contains: name,
        mode: "insensitive",
      },
    },
    orderBy: { createdAt: "desc" },
    include: {
      _count: { select: { messages: true } },
    },
  });

  return (
    <div className="h-full p-4 space-y-2">
      <SearchInput />
      <Categories data={categories} />
      <Companions data={companions} />
    </div>
  );
};

export default RootPage;
