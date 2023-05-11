import Meta from "@/components/meta/Meta";
import ModalContent from "@/components/modal/ModalContent";
import Image from "next/image";
import Link from "next/link";
import { Suspense, useState } from "react";
import ReactMarkdown from "react-markdown";
import Carousel from "react-multi-carousel";
import { ClapSpinner } from "react-spinners-kit";
import useSWR from "swr";

import { Product } from "../../utils/PropTypes";
import Requests from "../../utils/Requests";
import topFunction from "../../utils/topFunction";

import "react-multi-carousel/lib/styles.css";

const responsive = {
  superLargeDesktop: {
    // the naming can be any, depends on you.
    breakpoint: { max: 4000, min: 3000 },
    items: 6,
    slidesToSlide: 3, // optional, default to 1.
  },
  desktop: {
    breakpoint: { max: 3000, min: 1024 },
    items: 4,
    slidesToSlide: 3, // optional, default to 1.
  },
  tablet: {
    breakpoint: { max: 1024, min: 464 },
    items: 3,
    slidesToSlide: 2, // optional, default to 1.
  },
  mobile: {
    breakpoint: { max: 464, min: 0 },
    items: 1,
    slidesToSlide: 1, // optional, default to 1.
  },
};

const responsiveSwatch = {
  superLargeDesktop: {
    // the naming can be any, depends on you.
    breakpoint: { max: 4000, min: 3000 },
    items: 6,
    slidesToSlide: 3, // optional, default to 1.
  },
  desktop: {
    breakpoint: { max: 3000, min: 1024 },
    items: 4,
    slidesToSlide: 3, // optional, default to 1.
  },
  tablet: {
    breakpoint: { max: 1024, min: 464 },
    items: 3,
    slidesToSlide: 2, // optional, default to 1.
  },
  mobile: {
    breakpoint: { max: 464, min: 0 },
    items: 4,
    slidesToSlide: 1, // optional, default to 1.
  },
};

const fetcher = async () => {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}${Requests.fetchBlinds}`
  );
  const data = await res.json();

  return data.data;
};

const WindowBlinds: React.FC = () => {
  let [finalCurrent, setFinalCurrent] = useState<any>();
  let [productListFinal, setProductListFinal] = useState<any[]>([]);
  const [count, setCount] = useState<number>(1);
  const [itemCode, setItemCode] = useState("");
  const [showModal, setShowModal] = useState<boolean>(false);
  const [results, setResults] = useState<any[]>([]);

  let current: any = undefined;

  const { data: products, isLoading, error } = useSWR("window-blinds", fetcher);

  if (isLoading)
    return (
      <div className="flex justify-center items-center">
        <ClapSpinner size={30} frontColor="#9b1c21" />
      </div>
    );
  if (error)
    return (
      <div className="text-maroon-500 text-lg font-semibold text-center">
        Error loading data!
      </div>
    );

  const handleCheck = (e: any) => {
    products &&
      products.map((product: any) => {
        if (product.id == Number(e.target.id)) {
          setResults(product.attributes.productInfo);
          setFinalCurrent(undefined);
          setProductListFinal([]);
        }
      });
  };

  let initialCurrent = products[0].attributes.productInfo[0];

  let resultsList = results.filter((p) => p !== results[0]);
  let initialProductList = products[0].attributes.productInfo.filter(
    (p: any) => p !== initialCurrent
  );

  let productList: any;

  if (products.length && results.length == 0) {
    productList = initialProductList;
    current = initialCurrent;
  } else if (results.length) {
    productList = resultsList;
    current = results[0];
  }

  let list: any[];

  const buttonHandler = (e: any) => {
    productList.push(current);
    for (let item of productList) {
      if (item.id === Number(e.target.alt)) {
        let temp = item;
        current = temp;

        list = productList.filter((p: any) => p !== item);
      }
    }
    setProductListFinal(list);
    setFinalCurrent(current);

    topFunction();
  };

  const increament = () => {
    setCount((count) => count + 1);
  };

  const decreament = () => {
    if (count > 1) {
      setCount((count) => count - 1);
    }
  };

  const getItemCode = () => {
    const itemCode = finalCurrent
      ? finalCurrent.image.data.attributes.name
          .replace(/.jpg|.png/, "")
          .replace(/-/gi, " ")
      : current.image.data.attributes.name
          .replace(/.jpg|.png/, "")
          .replace(/-/gi, " ");
    setItemCode(() => itemCode);
    return itemCode;
  };

  return (
    <div>
      <Meta
        title="Window Blinds"
        description="Window blinds are essential for any office space, providing privacy, light control, and sun protection. Choose from a variety of blind types, including roller blinds, sunscreen blinds, and office blinds, to create the perfect ambiance for your workspace."
        keywords="Window Blinds in Kenya, Blinders, Office blinds, Office vertical blinds, Zebra blinds, Roller blinds, Sunscreen window blinds, Curtain blinds, Vertical Blind for Windows"
      />
      <div className="container text-sm">
        <div>
          <ul className="flex flex-wrap justify-evenly h-24 mt-2 lg:justify-start">
            {products &&
              products.map((product: any) => {
                return (
                  <li onClick={handleCheck} key={product.id}>
                    <Link
                      href={`/window-blinds`}
                      className="px-4 py-1 border-r-2 focus:bg-maroon-200 lg:px-6 lg:py-2 capitalize"
                      id={product.id}
                    >
                      {product.attributes.subCategory}
                    </Link>
                  </li>
                );
              })}
          </ul>

          <Suspense fallback={<div>Data not found!</div>}>
            <div className="my-4 lg:flex lg:justify-between xl:items-center xl:justify-around">
              <div className="max-w-sm mb-4 overflow-hidden md:mb-0 md:h-96 md:max-w-2xl lg:max-w-4xl xl:max-w-6xl lg:h-2/3">
                <Image
                  src={
                    finalCurrent
                      ? `${finalCurrent?.image.data.attributes.url}`
                      : `${current && current.image.data.attributes.url}`
                  }
                  width={500}
                  height={500}
                  alt={
                    finalCurrent
                      ? `${finalCurrent?.image.data.attributes.name}`
                      : `${current && current.image.data.attributes.name}`
                  }
                  className="md:w-full md:object-cover md:object-center xl:max-w-6xl"
                />
                <div className="h-46 max-w-sm">
                  <h4 className="font-bold text-lg my-4 lg:mb-0">Swatches:</h4>
                  <Carousel
                    ssr
                    // showDots={true}
                    itemClass="image-item"
                    responsive={responsiveSwatch}
                    className="mb-6 lg:mb-0"
                    keyBoardControl={true}
                  >
                    {finalCurrent
                      ? finalCurrent?.swatches?.data.map((product: any) => {
                          const pattern = [
                            "-Vertical Blinds Fabric.jpg",
                            "Vertical Blinds Fabric.jpg",
                            "-Vertical Blinds Fabric.jpg",
                            "- Vertical Blinds Fabric.jpg",
                            "-Vertical-blinds-.jpg",
                            "Office-roller-blinds-in-Kenya.jpg",
                            "office-blinds.jpg",
                            "Sheer-roller-Blinds.jpg",
                            "(2).jpg",
                            "Sunscreen-roller-blinds.jpg",
                            ".jpg",
                          ];
                          let regex = new RegExp(pattern.join("|"), "gi");

                          return (
                            <div key={product?.id} className="mx-1">
                              <Image
                                src={`${product?.attributes.url}`}
                                alt={product.id}
                                width={120}
                                height={120}
                                className="w-24 h-24"
                              />

                              <p className="text-xs">
                                {product?.attributes.name.replace(regex, "")}
                              </p>
                            </div>
                          );
                        })
                      : current &&
                        current.swatches?.data.map((product: any) => {
                          return (
                            <div key={product?.id} className="mx-1">
                              <Image
                                src={`${product?.attributes?.url}`}
                                alt={product.id}
                                width={120}
                                height={120}
                                className="w-24 h-24"
                              />

                              <p className="text-xs">
                                {product?.attributes.name.replace(
                                  "Vertical Blinds Fabric.jpg",
                                  ""
                                )}
                              </p>
                            </div>
                          );
                        })}
                  </Carousel>
                </div>
              </div>

              <div className="p-4 lg:pl-6 md:max-w-xl lg:w-1/2">
                <h3 className="text-2xl font-bold mb-4 capitalize">
                  {finalCurrent
                    ? `${finalCurrent?.title}`
                    : `${current?.title}`}
                </h3>
                <article className="prose text-sm">
                  <ReactMarkdown>
                    {finalCurrent
                      ? `${finalCurrent?.productDescription}`
                      : `${current?.productDescription}`}
                  </ReactMarkdown>
                </article>
                <h2 className="font-bold text-lg pt-5 pb-3 capitalize">
                  {finalCurrent
                    ? `${finalCurrent?.functionTitle}`
                    : `${current?.functionTitle}`}
                </h2>
                <article className="prose text-sm">
                  <ReactMarkdown>
                    {finalCurrent
                      ? `${finalCurrent?.functionDescription}`
                      : `${current?.functionDescription}`}
                  </ReactMarkdown>
                </article>
              </div>
            </div>

            <div>
              <div className="pb-12 pt-6 flex flex-col justify-between lg:items-end">
                <div className="font-bold flex justify-between my-4">
                  <p className="mr-12">Amount/Meter</p>
                  <div className="flex">
                    <p className="text-lg pr-4">ksh</p>
                    <p className="text-2xl">
                      {finalCurrent
                        ? `${finalCurrent?.price}`
                        : `${current?.price}`}
                    </p>
                  </div>
                </div>
                <div className="font-bold flex justify-between my-4">
                  <p className="mr-12">Total</p>
                  <div className="flex">
                    <p className="text-lg pr-4">ksh</p>
                    <p className="text-2xl">
                      {finalCurrent
                        ? `${finalCurrent?.price * count}`
                        : `${current?.price * count}`}
                    </p>
                  </div>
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
                    onClick={() => {
                      setShowModal(true);
                      getItemCode();
                    }}
                  >
                    Place Order
                  </button>
                  <ModalContent
                    itemCode={itemCode}
                    onClose={() => setShowModal(false)}
                    show={showModal}
                  ></ModalContent>
                </div>
              </div>
            </div>

            <div className="mb-12">
              <h3 className="text-lg font-semibold capitalize">
                Colors available:{" "}
              </h3>
              <Carousel
                ssr
                draggable={true}
                showDots={false}
                itemClass="image-item"
                responsive={responsive}
                keyBoardControl={true}
                className="bg-white-200"
              >
                {productListFinal?.length
                  ? productListFinal?.map((product: any) => {
                      return (
                        <button
                          type="button"
                          key={product.id}
                          // title={product.title}
                          className="h-full w-full p-5 md:h-56 md:w-56 lg:h-60 lg:w-60"
                          onClick={buttonHandler}
                        >
                          <Image
                            src={`${product?.image.data.attributes.url}`}
                            alt={product.id}
                            width={400}
                            height={400}
                            className="h-44"
                          />
                          <p className="pt-2">
                            {product?.image.data.attributes.name
                              .replace(/.jpg|.png/, "")
                              .replace(/-/gi, " ")}
                          </p>
                        </button>
                      );
                    })
                  : productList?.map((product: any) => {
                      return (
                        <button
                          type="button"
                          // title={product.title}
                          className="h-full w-full p-5 md:h-56 md:w-56 lg:h-60 lg:w-60"
                          key={product.id}
                          onClick={buttonHandler}
                        >
                          <Image
                            src={`${product?.image.data.attributes.url}`}
                            alt={product.id}
                            width={400}
                            height={400}
                            className="h-44"
                          />
                          <p className="pt-2">
                            {product?.image.data.attributes.name
                              .replace(/.jpg|.png/, "")
                              .replace(/-/gi, " ")}
                          </p>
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
