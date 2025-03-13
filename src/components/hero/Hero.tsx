import Image from "next/image";
import Link from "next/link";
import Head from "next/head";

type HeroPropType = {
  heroBackgroundImage: string;
  heroImage: string;
};

const Hero: React.FC<HeroPropType> = ({ heroBackgroundImage, heroImage }) => {
  return (
    <>
      <Head>
        <link rel="preload" href={heroBackgroundImage} as="image" />
      </Head>
      <div className="relative w-full h-[40vh] md:h-[70vh] flex items-center justify-center ">
        <Image
          src={heroBackgroundImage}
          sizes="(max-width: 640px) 100vw, (max-width: 1280px) 1280px, 1920px"
          className="object-cover z-0"
          alt="Hero Background Image"
          fill
          priority
        />

        <div className="absolute inset-0 bg-black bg-opacity-10 z-10"></div>
        <div className="relative z-10 container">
          <div className="md:flex md:flex-row md:items-center md:justify-around md:px-10 md:py-14 xl:py-20">
            <div className="py-8 px-2">
              <h1 className="text-4xl font-bold lg:text-5xl">
                Transform your space
              </h1>
              <p className="text-sm py-2 pb-8 md:w-4/6">
                Our designs must inspire and elevate the hearts and minds of all
                those who lay eyes on it
              </p>
              <Link
                href="quotes"
                className="font-medium capitalize rounded-sm p-4 text-sm md:p-3 lg:p-4 bg-maroon-500 text-white-100"
              >
                Request Quote
              </Link>
            </div>
            <div className="py-6 md:w-full lg:max-w-lg xl:max-w-xl lg:py-auto">
              <Image
                src={heroImage}
                width={400}
                height={400}
                className="lg:min-w-full"
                alt="Hero aside image"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Hero;
