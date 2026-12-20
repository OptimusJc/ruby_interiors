import Image from "next/image";
import Link from "next/link";
import { FileText } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

type HeroPropType = {
  heroImage: string;
};

const STATS = [
  { value: "200+", label: "Wallpaper designs" },
  { value: "10+ yrs", label: "Showroom craft" },
  { value: "On-site", label: "Measurements & samples" },
];

/** Home-page hero: copy and actions beside the showroom photo. */
const Hero: React.FC<HeroPropType> = ({ heroImage }) => {
  return (
    <section className="container grid items-center gap-10 py-10 lg:grid-cols-12 lg:gap-12 lg:py-14">
      <div className="flex flex-col gap-6 lg:col-span-5">
        <div className="flex flex-col gap-3">
          <p className="eyebrow">Nairobi showroom · Est. 2015</p>
          <h1 className="text-balance text-4xl font-semibold tracking-tight text-gray-900 lg:text-5xl">
            Architectural finishes tailored to your space.
          </h1>
          <p className="text-pretty text-lg text-gray-600">
            High-quality window films, made-to-measure blinds, wallpapers, wall
            murals and carpets for Kenyan homes and offices.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link href="/quotes" className={buttonVariants({ size: "lg" })}>
            <FileText aria-hidden />
            Request Quote
          </Link>
          <Link
            href="#products"
            className={buttonVariants({ variant: "secondary", size: "lg" })}
          >
            Browse Products
          </Link>
        </div>

        <dl className="grid grid-cols-3 gap-4 border-t border-gray-200 pt-5">
          {STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-0.5">
              <dt className="order-2 text-sm text-gray-600">{stat.label}</dt>
              <dd className="order-1 text-lg font-semibold tabular-nums text-gray-900">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="lg:col-span-7">
        <div className="card relative aspect-[3/2] w-full bg-gray-100">
          <Image
            src={heroImage}
            alt="Ruby Interiors showroom with window blinds and wall finishes"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 60vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
