import Image from "next/image";

const Portfolio = ({
	url,
	portfolioTitle,
	portfolioText,
	name,
}: {
	url: string;
	portfolioTitle: string;
	portfolioText: string;
	name: string;
}) => {
	return (
		<div className="relative flex justify-center items-center my-4 md:w-56 lg:w-80 xl:w-96 md:text-xs lg:text-sm">
			{/* card head  */}
			<span className="absolute top-0 right-0 left-0 bottom-0 bg-black-100 opacity-50"></span>
			<Image
				src={url}
				className="h-56 md:h-36 lg:h-64"
				alt={name}
				width={400}
				height={300}
			/>

			{/* card body */}
			<div className="absolute text-center w-64 text-white-100 md:w-56 xl:w-64">
				<h4 className="font-bold text-base xl:text-xl">{portfolioTitle}</h4>
				<p className="text-sm py-3">{portfolioText}</p>
			</div>
		</div>
	);
};

export default Portfolio;
