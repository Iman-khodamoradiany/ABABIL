import Image from "next/image";
import Category from "./{HomePage}/cateGory";
import Filter from "./{HomePage}/filter";

export default function Home() {
  return (
    <div className="w-full px-3 mt-4">
      <Category />
      <Filter />
    </div>
  );
}
