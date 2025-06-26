import Image from "next/image";
import errorImage from "/public/error-404.png";

export default function Error404() {
  return (
    <div className="flex flex-col justify-center items-center">
      <Image
        src={errorImage}
        width={500}
        height={500}
        alt="Error Image"
        className="w-44 lg:w-96"
      />

      <div className="flex flex-col items-center">
        <h1 className="font-bold text-5xl">Oooop's!</h1>
        <h2 className="font-bold text-xl">
          Looks like your in the wrong place.
        </h2>
        <p className="p-2">We can't find the page you&apos;re looking for!</p>
      </div>
    </div>
  );
}
