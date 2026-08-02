import Image from "next/image";

export default function OutfitCollage() {
  return (
    <div className="w-full p-5 gap-3 grid grid-cols-1 md:grid-cols-2 overflow-hidden rounded-[32px] justify-between bg-[#e7ebe8] bg-[url('/images/home/model-bg.jpg')] bg-cover bg-center bg-no-repeat">

      {/* Background Face */}
      {/* <Image
        src="/images/home/model-bg.jpg"
        alt=""
        fill
        className="object-cover"
      /> */}

        {/* Main Model */}
        {/* <div className="max-w-[300px]"> */}
        <div className="relative aspect-[4/5] rounded-2xl">
            <Image
                src="/images/home/model-full.jpg"
                alt=""
                fill
                className="object-contain"
            />
        </div>
        {/* </div> */}

        {/* Product Cards */}
        <div className="flex flex-wrap gap-2">
            <HomeProductCard image="/images/home/shirt.jpg" />
            <HomeProductCard image="/images/home/cap.jpg" />
            <HomeProductCard image="/images/home/shoe.jpg" />
        </div>
    </div>
  );
}

function HomeProductCard({ image }: { image: string }) {
  return (
    <div className="relative w-30 h-30 rounded-xl">
      <Image
        src={image}
        alt=""
        fill
        className="object-cover"
      />
    </div>
  );
}