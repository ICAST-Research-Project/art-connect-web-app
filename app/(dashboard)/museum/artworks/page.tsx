// import { Button } from "@/components/ui/button";
// import Link from "next/link";
// import React from "react";

// import ListWrapper from "./ListWrapper";
// import { getAllArtworks } from "@/actions/artwork";
// import { db } from "@/lib/db";

// export type ArtworkRow = {
//   id: string;
//   title: string;
//   artist: string;
//   categoryName: string;
//   description: string;
//   published: boolean;
// };

// async function getData(): Promise<ArtworkRow[]> {
//   const artworks = await getAllArtworks();
//   return artworks.map((a) => ({
//     id: a.id,
//     title: a.title,
//     artist: a.artistRel?.name ?? "Unknown",
//     description: a.description,
//     categoryName: a.category.name,
//     published: a.published,
//   }));
// }

// async function getCategories(): Promise<string[]> {
//   const cats = await db.category.findMany({
//     select: { name: true },
//     orderBy: { name: "asc" },
//   });
//   return cats.map((c) => c.name);
// }

// const Page = async () => {
//   const data = await getData();
//   const categories = await getCategories();
//   return (
//     <section className="w-full rounded-2xl bg-white p-7">
//       <div className="flex flex-wrap items-center justify-between gap-2">
//         <h2 className="text-2xl font-bold">All Artworks</h2>
//         <div className="flex gap-2">
//           <Button className="bg-blue-500" asChild>
//             <Link href="/museum/artworks/new" className="text-white">
//               + Add Artwork
//             </Link>
//           </Button>
//         </div>
//       </div>
//       <div className="">
//         <ul role="list" className="mt-2 space-y-8 text-gray-600 text-justify">
//           <li className="flex gap-x-3">
//             <span>
//               Here, you will able to upload new artowrks and manage all of the
//               artworks uploaded by this account.
//             </span>
//           </li>
//           <li className="flex gap-x-3">
//             <span>
//               <strong className="font-semibold text-gray-900">
//                 Add Artworks:
//               </strong>{" "}
//               you will able to upload new artowrks.
//             </span>
//           </li>
//         </ul>
//       </div>
//       <ListWrapper initialData={data} categories={categories} />
//     </section>
//   );
// };

// export default Page;

import React from "react";
import Link from "next/link";
import { getAllArtworks } from "@/actions/artwork";
import type { Artwork } from "@prisma/client";

import { Button } from "@/components/ui/button";
import { ArtworkCard } from "@/components/museum/ArtworkCard";

const Page = async () => {
  const artworks = await getAllArtworks();

  return (
    <div className="p-6">
      <div className="flex flex-wrap items-center justify-between pb-4 gap-3">
        <h1 className="text-3xl font-bold">All Artworks</h1>
        <Button className="bg-blue-500" asChild>
          <Link href="/museum/artworks/new" className="text-white">
            + Add Artwork
          </Link>
        </Button>
      </div>

      <div className="mb-4">
        <ul role="list" className="mt-2 space-y-8 text-gray-600 text-justify">
          <li className="flex gap-x-3">
            <span>
              Here, you will able to upload new artworks and manage all of the
              artworks uploaded by this account.
            </span>
          </li>
          <li className="flex gap-x-3">
            <span>
              <strong className="font-semibold text-gray-900">
                Add Artworks:
              </strong>{" "}
              you will able to upload new artworks.
            </span>
          </li>
        </ul>
      </div>

      {artworks.length === 0 ? (
        <p className="text-gray-600">
          No artworks found.{" "}
          <Link href="/museum/artworks/new" className="text-blue-500 underline">
            Create one now
          </Link>
          .
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {artworks.map(
            (
              art: Artwork & {
                images: { url: string }[];
                category: { name: string };
              },
            ) => (
              <ArtworkCard key={art.id} art={art} />
            ),
          )}
        </div>
      )}
    </div>
  );
};

export default Page;
