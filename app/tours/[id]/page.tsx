import React from "react";
import mapsImg from "../../images/maps.jpg";
import Image from "next/image";
const url = "https://www.course-api.com/images/tours/tour-1.jpeg";

const page = async ({ params }: { params: { id: string } }) => {
  return (
    <div>
      <h1 className="text-4xl">Tour ID: {params.id} </h1>
      <section className="flex gap-x4 mt-4">
        <div>
          <Image
            src={mapsImg}
            alt="maps"
            width={192}
            height={192}
            className="w-48 h-48 object-cover rounded-lg"
          />
          <h1>local images</h1>
          <div>
            <Image
              src={url}
              alt="tour"
              width={192}
              height={192}
              priority
              unoptimized
              className="w-48 h-48 object-cover rounded"
            />
            <h2>remote image</h2>
          </div>
        </div>
      </section>
    </div>
  );
};

export default page;
