"use client";
import Link from "next/link";
import Image from "next/image";
import { Suspense, useEffect, useState } from "react";

import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import Requests from "../../utils/Requests";
import { OptionalImages, Product } from "../../utils/PropTypes";
import topFunction from "../../utils/topFunction";
import useSWR from "swr";
import ModalContent from "@/components/modal/ModalContent";
import { ClapSpinner } from "react-spinners-kit";
import ReactMarkdown from "react-markdown";
import Meta from "@/components/meta/Meta";

const responsive = {
  superLargeDesktop: {
    // the naming can be any, depends on you.
    breakpoint: { max: 4000, min: 3000 },
    items: 6,
    slidesToSlide: 5, // optional, default to 1.
  },
  desktop: {
    breakpoint: { max: 3000, min: 1024 },
    items: 4,
    slidesToSlide: 4, // optional, default to 1.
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

const fetcher = async () => {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}${Requests.fetchContactPaper}`
  );
  const data = await res.json();

  return data.data;
};

const ContactPaper: React.FC = () => {
  const [count, setCount] = useState<number>(1);
  const [itemCode, setItemCode] = useState("");
  const [showModal, setShowModal] = useState<boolean>(false);
  const [results, setResults] = useState<any[]>([]);
  const [imageArrayFinal, setImageArrayFinal] = useState<OptionalImages[]>([]);
  let [finalTemp, setFinalTemp] = useState<any>();

  let current: any = undefined;

  const { data: products, isLoading, error } = useSWR("contact-paper", fetcher);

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
          setImageArrayFinal([]);
          setFinalTemp(undefined);
          setResults(product.attributes.productInfo);
          setFinalTemp(product.attributes.productInfo[0].image.data);
          setImageArrayFinal(
            product.attributes.productInfo[0].optionalImages.data
          );
        }
      });
  };

  let initialData = products[0].attributes.productInfo[0];

  let initialImageList = initialData.optionalImages.data;
  let currentImage: any;
  let optionalImagesTotal: any[] = [];

  if (products.length && results.length == 0) {
    const result = Array.from(
      new Set(initialImageList.map((a: any) => a.id))
    ).map((id) => {
      return initialImageList.find((a: any) => a.id === id);
    });
    optionalImagesTotal = result;
    current = initialData;
    currentImage = initialData.image.data;
  } else if (results.length) {
    const category = results[0]?.optionalImages.data;
    const result = Array.from(new Set(category.map((a: any) => a.id))).map(
      (id) => {
        return category.find((a: any) => a.id === id);
      }
    );

    optionalImagesTotal = result;
    current = results[0];
    currentImage = results[0].image.data;
  }

  const buttonHandler = (e: any) => {
    optionalImagesTotal.push(currentImage);
    for (let item of optionalImagesTotal) {
      if (item.id === Number(e.target.alt)) {
        let temp = item;
        currentImage = temp;
        let array: any[] = [];

        for (let image of optionalImagesTotal) {
          if (image.id === item.id) {
            array = optionalImagesTotal.filter((a: any) => a.id !== image.id);
          }
        }

        setImageArrayFinal(array);
        setFinalTemp(currentImage);
      }
    }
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
    const itemCode = finalTemp
      ? finalTemp.attributes.name.replace(/.jpg|.png/, "").replace(/-/gi, " ")
      : currentImage.attributes.name
          .replace(/.jpg|.png/, "")
          .replace(/-/gi, " ");
    setItemCode(() => itemCode);
  };

  return (
    <div>
      <Meta
        title="Contact Papers"
        description="Contact papers are self-adhesive decorative papers that can be used for a variety of projects, such as lining shelves and drawers, covering furniture, and creating new home decor items. Discover how versatile and practical they can be."
        keywords="Contact Papers for walls, Contact Papers, Contact Papers Designs"
      />
      <div className="container text-sm">
        <div>
          <ul className="flex flex-wrap justify-evenly h-24 mt-2 lg:justify-start">
            {products &&
              products.map((product: any) => {
                return (
                  <li onClick={handleCheck} key={product.id}>
                    <Link
                      href={`/contact-paper`}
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
              <div className="max-w-sm mb-4 overflow-hidden md:mb-0 md:h-96 md:max-w-2xl lg:max-w-4xl lg:h-2/3">
                <Image
                  priority
                  src={
                    finalTemp
                      ? finalTemp.attributes.url
                      : currentImage.attributes.url
                  }
                  width={600}
                  height={600}
                  alt={
                    finalTemp
                      ? finalTemp.attributes.name
                      : currentImage.attributes.name
                  }
                  className="md:w-full md:object-cover md:object-center"
                />
                <p className="py-4">
                  <span className="font-bold">Item Code: </span>
                  {finalTemp
                    ? finalTemp.attributes.name
                        .replace(/.jpg|.png/, "")
                        .replace(/-/gi, " ")
                    : currentImage.attributes.name
                        .replace(/.jpg|.png/, "")
                        .replace(/-/gi, " ")}
                </p>
              </div>

              <div className="p-4 lg:pl-6 md:max-w-xl lg:w-1/2">
                <h3 className="text-2xl font-bold mb-4 capitalize">
                  {current.title}
                </h3>
                <article className="prose text-sm">
                  <ReactMarkdown>
                    {`${current?.productDescription}`}
                  </ReactMarkdown>
                </article>
                <h2 className="font-bold text-lg pt-5 pb-3 capitalize">
                  {current.functionTitle}
                </h2>
                <article className="prose text-sm">
                  <ReactMarkdown>
                    {`${current?.functionDescription}`}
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
                    <p className="text-2xl">{current.price}</p>
                  </div>
                </div>
                <div className="font-bold flex justify-between my-4">
                  <p className="mr-12">Total</p>
                  <div className="flex">
                    <p className="text-lg mr-4">ksh</p>
                    <p className="text-2xl">{current.price * count}</p>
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
              <Carousel
                ssr
                draggable={true}
                showDots={false}
                itemClass="image-item"
                responsive={responsive}
                keyBoardControl={true}
                className="bg-white-200"
              >
                {imageArrayFinal.length
                  ? imageArrayFinal?.map((product) => {
                      const regex = /\bcontact\s+papers\b/i;
                      return (
                        <button
                          type="button"
                          key={product.id}
                          // title={product.attributes.name}
                          className="w-full h-full p-5 md:h-56 md:w-56 lg:h-60 lg:w-60"
                          onClick={buttonHandler}
                        >
                          <Image
                            src={`${product?.attributes.url}`}
                            alt={product.id}
                            width={400}
                            height={400}
                            className="h-44"
                          />
                          <p className="pt-2">
                            {product.attributes.name
                              .replace(regex, " ")
                              .replace(/.jpg|.png/, " ")
                              .replace(/-/gi, " ")}
                          </p>
                        </button>
                      );
                    })
                  : initialData.optionalImages.data.map((singleData: any) => {
                      const regex = /\bcontact\s+papers\b/i;

                      return (
                        <button
                          type="button"
                          key={singleData.id}
                          // title={singleData.attributes.name}
                          className="w-full h-full p-5 md:h-56 md:w-56 lg:h-60 lg:w-60"
                          onClick={buttonHandler}
                        >
                          <Image
                            src={`${singleData?.attributes.url}`}
                            alt={singleData.id}
                            width={400}
                            height={400}
                            className="h-44"
                          />
                          <p className="pt-2">
                            {singleData.attributes.name
                              .replace(regex, " ")
                              .replace(/.jpg|.png/, " ")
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

export default ContactPaper;
