import Category from "./{HomePage}/cateGory";
import Filter from "./{HomePage}/filter";
import ListPlans from "./{HomePage}/ListPlans";
import TypeCategory from "./{HomePage}/TypeCategory";

const baseUrl = "https://ababilb2b.ir"

interface RequestsSearchParams {
  category?: string;
  priority?: string;
  status?: string;
  type?: string;
  from?: string;
  to?: string;
  search?: string;
  page?: string;
  pageSize?: string;
  sortBy?: string;
  sortDirection?: string;
}

interface HomePageProps {
  searchParams: Promise<RequestsSearchParams>;
}

async function fetchCategory() {
  try {
    const res = await fetch(`${baseUrl}/api/mock/support/metadata`, {
      cache: "no-store",
    })

    return res.json()
  } catch (error) {
    console.log(error)
    throw error
  }
}

async function fetchData(searchParams: RequestsSearchParams) {
  const params = new URLSearchParams()

  Object.entries(searchParams).forEach(([key, value]) => {
    if (key === "pageSize") return

    if (value !== undefined && value !== null && value !== "" && value !== "all") {
      params.set(key, value)
    }
  })

  if (!params.get("page")) params.set("page", "1")
  if (!params.get("sortBy")) params.set("sortBy", "createdAt")
  if (!params.get("sortDirection")) params.set("sortDirection", "desc")

  const url = `${baseUrl}/api/mock/support/requests?${params.toString()}`

  try {
    const res = await fetch(url, { cache: "no-store" })

    return res.json()
  } catch (error) {
    console.error(error)
    throw error
  }
}

export default async function Home({ searchParams }: HomePageProps) {
  const params = await searchParams

  const [metadata, requests] = await Promise.all([
    fetchCategory(),
    fetchData(params),
  ])

  console.log(metadata)

  return (
    <div className="w-full px-3 mt-4">
      <Category
        data={metadata?.categories}
        priorityOptions={metadata?.priorities}
      />
      <Filter
        priorityOptions={metadata?.priorities}
        dateRange={metadata?.dateRange}
      />
      <TypeCategory data={metadata?.statuses} />
      <ListPlans data={requests} />
    </div>
  );
}