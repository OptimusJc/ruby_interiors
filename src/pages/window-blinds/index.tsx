"use client";
import Link from "next/link";
import Image from "next/image";
import { Suspense, useEffect, useState } from "react";

import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import Requests from "../../utils/Requests";
import { Product } from "../../utils/PropTypes";

const responsive = {
  desktop: {
    breakpoint: { max: 3000, min: 1024 },
    items: 3,
    paritialVisibilityGutter: 60,
  },
  tablet: {
    breakpoint: { max: 1024, min: 464 },
    items: 2,
    paritialVisibilityGutter: 50,
  },
  mobile: {
    breakpoint: { max: 464, min: 0 },
    items: 1,
    paritialVisibilityGutter: 30,
  },
};

const WindowBlinds: React.FC = () => {
  const [products, setProducts] = useState<any[]>([]);
  const [finalCurrent, setFinalCurrent] = useState<Product>();
  let [productListFinal, setProductListFinal] = useState<any[]>([]);
  const [count, setCount] = useState<number>(1);

  const fetchProducts = async () => {
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_BASE_URL}${Requests.fetchProducts}`
      );
      const data = await res.json();

      setProducts(data.data[7].attributes.productInfo);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  if (!products.length) {
    return (
      <div className="text-center text-2xl capitalize">
        Will be fetched after setting up domains...
      </div>
    );
  }

  let current = products[0];
  let productList = products?.filter((e) => e !== current);
  let list: any[];

  const buttonHandler = (e: any) => {
    productList.push(current);

    for (let product of productList) {
      if (product.id === Number(e.target.alt)) {
        let temp = product;
        current = temp;

        list = productList.filter((e) => e !== product);
      }
    }

    setProductListFinal(list);
    setFinalCurrent(current);
  };

  const inc = () => {
    setCount(count + 1);
  };

  const dec = () => {
    setCount(count - 1);
  };

  console.log(finalCurrent);

  return (
    <div>
      <div className="container text-sm">
        <div>
          <ul className="flex flex-wrap justify-evenly h-24 mt-2 lg:justify-start">
            <li>
              <Link
                href="/window-blinds/vertical-blinds"
                className="px-4 py-1 border-r-2 bg-maroon-200 lg:px-6 lg:py-2"
              >
                Vertical Blinds
              </Link>
            </li>
          </ul>
          <Suspense fallback={<div>Data not found!</div>}>
            <div className="my-4 lg:flex lg:justify-between xl:justify-center xl:items-center">
              <div className="w-full h-full relative">
                <Image
                  src={
                    finalCurrent
                      ? `${finalCurrent?.image.data.attributes.url}`
                      : `${current?.image.data.attributes.url}`
                  }
                  width={600}
                  height={600}
                  alt="image"
                  className="py-5 lg:py-0 lg:mr-12 xl:max-w-3xl"
                />
                <div className="h-46 w-96 mt-4">
                  <h4 className="font-bold text-lg">Swatches:</h4>
                  <Carousel
                    ssr
                    showDots
                    partialVisbile
                    itemClass="image-item"
                    responsive={responsive}
                    className="bg-white-200"
                  >
                    {finalCurrent
                      ? finalCurrent?.swatches?.data.map((product) => {
                          return (
                            <div key={product?.id} className="mx-1">
                              <Image
                                src={`${product?.attributes.url}`}
                                alt={product.id}
                                width={120}
                                height={120}
                              />
                            </div>
                          );
                        })
                      : products[0].swatches.data.map((product: any) => {
                          console.log(product);
                          return (
                            <div key={product?.id} className="mx-1">
                              <Image
                                src={`${product?.attributes?.url}`}
                                alt={product.id}
                                width={120}
                                height={120}
                              />
                            </div>
                          );
                        })}
                  </Carousel>
                </div>
              </div>

              <div className="lg:max-w-xl xl:max-w-2xl">
                <h3 className="text-2xl font-bold mb-4 capitalize">
                  {finalCurrent ? finalCurrent.title : current?.title}
                </h3>
                <p>
                  {finalCurrent
                    ? finalCurrent.productDescription
                    : current?.productDescription}
                </p>
                <h2 className="font-bold text-lg pt-5 pb-3 capitalize">
                  {finalCurrent
                    ? finalCurrent.functionTitle
                    : current?.functionTitle}
                </h2>
                <p>
                  {finalCurrent
                    ? finalCurrent.functionDescription
                    : current?.functionDescription}
                </p>
              </div>
            </div>

            {/* gallery section */}
            <div>
              <div className="pb-12 pt-6 flex flex-col justify-between lg:items-end">
                {/* amount */}
                <div className="font-bold flex justify-between my-4">
                  <p className="mr-12">Amount/Meter</p>
                  <p className="text-2xl">
                    <span>ksh</span>
                    {finalCurrent ? finalCurrent.price : current?.price}
                  </p>
                </div>
                {/* counter and button */}
                <div className="flex justify-between items-center">
                  <div className="font-bold lg:mr-12">
                    <button
                      className="rounded-2xl p-5 shadow-lg shadow-maroon-200"
                      onClick={(e) => console.log(e)}
                    >
                      -
                    </button>
                    <span className="p-4">{count}</span>
                    <button
                      className="rounded-2xl p-5 shadow-lg shadow-maroon-200"
                      onClick={inc}
                    >
                      +
                    </button>
                  </div>
                  <Link
                    className="bg-maroon-500 text-white-100 rounded flex items-center justify-center px-6 py-4 uppercase"
                    href="#"
                  >
                    buy now
                  </Link>
                </div>
              </div>
            </div>

            <div>
              <Carousel
                ssr
                partialVisbile
                // deviceType={deviceType}
                itemClass="image-item"
                responsive={responsive}
                className="bg-white-200"
              >
                {productListFinal.length
                  ? productListFinal?.map((product) => {
                      return (
                        <button
                          type="button"
                          key={product.id}
                          title={product.title}
                          className="w-full h-full p-5 md:h-56 md:w-56 lg:h-60 lg:w-60"
                          onClick={buttonHandler}
                        >
                          <Image
                            src={`${product?.image.data.attributes.url}`}
                            alt={product.id}
                            width={600}
                            height={600}
                          />
                        </button>
                      );
                    })
                  : productList?.map((product) => {
                      return (
                        <button
                          type="button"
                          title={product.title}
                          className="h-full w-full p-5 md:h-56 md:w-56 lg:h-60 lg:w-60"
                          key={product.id}
                          onClick={buttonHandler}
                        >
                          <Image
                            src={`${product?.image.data.attributes.url}`}
                            alt={product.id}
                            width={600}
                            height={600}
                          />
                        </button>
                      );
                    })}
              </Carousel>
            </div>
          </Suspense>
        </div>
      </div>
    </div>
  );
};

export default WindowBlinds;
