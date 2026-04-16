import Link from "next/link";
import React from "react";
const url = "https://www.course-api.com/react-tours-project";
import Image from "next/image";

type Tour = {
  id: string;
  name: string;
  info: string;
  image: string;
  price: string;
};

async function TourPage() {
  await new Promise((resolve) => setTimeout(resolve, 3000));
  const response = await fetch(url);
  const data: Tour[] = await response.json();
  console.log(data);
  return (
    <section>
      <h1 className="text-3xl mb-4">Tours</h1>

      <div className="grid md:grid-cols-2 gap-8">
        {data.map((tour) => (
          <Link
            key={tour.id}
            href={`/tours/${tour.id}`}
            className="border rounded-lg p-4 hover:shadow-lg transition-shadow"
          >
            <Image
              src={tour.image}
              alt={tour.name}
              width={400}
              height={300}
              className="w-full h-48 object-cover rounded"
            />
            <h3 className="text-center pt-3">{tour.name}</h3>
          </Link>
        ))}
      </div>
    </section>
  );
}
export default TourPage;
