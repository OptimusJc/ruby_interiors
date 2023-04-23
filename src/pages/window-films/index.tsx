"use client";
import Link from "next/link";
import Image from "next/image";
import { Suspense, useEffect, useState } from "react";
import { createPortal } from "react-dom";

import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import Requests from "../../utils/Requests";
import { Product } from "../../utils/PropTypes";
// import ModalContent from "@/components/modal/ModalContent";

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

const WindowFilms: React.FC = () => {
  const [products, setProducts] = useState<any[]>([]);
  const [finalCurrent, setFinalCurrent] = useState<Product>();
  let [productListFinal, setProductListFinal] = useState<any[]>([]);
  const [count, setCount] = useState<number>(1);
  const [total, setTotal] = useState<number>(0);
  const [showModal, setShowModal] = useState<boolean>(false);
  const [results, setResults] = useState<any[]>([]);

  const fetchProducts = async () => {
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_BASE_URL}${Requests.fetchWindowFilms}`
      );
      const data = await res.json();
      setProducts(data.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  if (!products.length) {
    return <div className="text-center text-sm">loading data...</div>;
  }
  const handleCheck = (e: any) => {
    products &&
      products.map((product: any) => {
        if (product.id == Number(e.target.id)) {
          setResults(product.attributes.productInfo);
        }
      });
  };

  let current = results[0];
  let productList = results?.filter((e) => e !== current);
  let list: any[];

  const buttonHandler = (e: any) => {
    productList.push(current);
    for (let item of productList) {
      if (item.id === Number(e.target.alt)) {
        console.log(item.id, e.target.alt);
        let temp = item;
        current = temp;
        list = productList.filter((e) => e !== item);
        console.log(list);
      }
    }
    setProductListFinal(list);
    setFinalCurrent(current);
  };

  const increament = () => {
    setCount((count) => count + 1);
  };

  const decreament = () => {
    if (count > 1) {
      setCount((count) => count - 1);
    }
  };

  const getPrice = () => {
    const result = finalCurrent
      ? finalCurrent.price * count
      : current.price * count;
    setTotal(result);
  };

  return (
    <div>
      <div className="container text-sm">
        <div>
          <ul className="flex flex-wrap justify-evenly h-24 mt-2 lg:justify-start">
            {products &&
              products.map((product: any) => {
                return (
                  <li onClick={handleCheck} key={product.id}>
                    <Link
                      href="/window-films"
                      className="px-4 py-1 border-r-2 focus:bg-maroon-200 lg:px-6 lg:py-2"
                      id={product.id}
                    >
                      {product.attributes.subCategory}
                    </Link>
                  </li>
                );
              })}
          </ul>

          <Suspense fallback={<div>Data not found!</div>}>
            <div className="my-4 lg:flex lg:justify-between xl:justify-center xl:items-center">
              <div className="w-full h-full relative">
                <Image
                  src={
                    current
                      ? `${current?.image.data.attributes.url}`
                      : `${
                          products &&
                          products[0].attributes.productInfo[0].image.data
                            .attributes.url
                        }`
                  }
                  //   {current?.image.data.attributes.url}
                  width={600}
                  height={600}
                  alt="image"
                  className="py-5 lg:py-0 lg:mr-12 xl:max-w-3xl"
                />
              </div>

              <div className="lg:max-w-xl xl:max-w-2xl">
                <h3 className="text-2xl font-bold mb-4 capitalize">
                  {current
                    ? `${current?.title}`
                    : `${
                        products && products[0].attributes.productInfo[0].title
                      }`}
                </h3>
                <p>
                  {" "}
                  {current
                    ? `${current?.productDescription}`
                    : `${
                        products &&
                        products[0].attributes.productInfo[0].productDescription
                      }`}
                </p>
                <h2 className="font-bold text-lg pt-5 pb-3 capitalize">
                  {current
                    ? `${current?.functionTitle}`
                    : `${
                        products &&
                        products[0].attributes.productInfo[0].functionTitle
                      }`}
                </h2>
                <p>
                  {" "}
                  {current
                    ? `${current?.functionDescription}`
                    : `${
                        products &&
                        products[0].attributes.productInfo[0]
                          .functionDescription
                      }`}
                </p>
              </div>
            </div>

            <div>
              <div className="pb-12 pt-6 flex flex-col justify-between lg:items-end">
                <div className="font-bold flex justify-between my-4">
                  <p className="mr-12">Amount/Meter</p>
                  <p className="text-2xl">
                    <span>ksh</span>
                    {current
                      ? `${current?.price}`
                      : `${
                          products &&
                          products[0].attributes.productInfo[0].price
                        }`}
                  </p>
                </div>
                <div className="font-bold flex justify-between my-4">
                  <p className="mr-12">Total</p>
                  <p className="text-2xl">
                    <span>ksh</span>
                    {current
                      ? `${current?.price * count}`
                      : `${
                          products &&
                          products[0].attributes.productInfo[0].price * count
                        }`}
                  </p>
                </div>
                <div className="flex justify-between items-center">
                  <div className="font-bold lg:mr-12">
                    <button
                      className="rounded-2xl p-5 shadow-lg shadow-maroon-200"
                      onClick={decreament}
                    >
                      -
                    </button>
                    <span className="p-4">{count}</span>
                    <button
                      className="rounded-2xl p-5 shadow-lg shadow-maroon-200"
                      onClick={increament}
                    >
                      +
                    </button>
                  </div>
                  <button
                    className="bg-maroon-500 text-white-100 rounded flex items-center justify-center px-6 py-4 uppercase"
                    onClick={() => setShowModal(true)}
                  >
                    buy now
                  </button>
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
                {productListFinal?.length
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

export default WindowFilms;
