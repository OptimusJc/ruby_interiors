import Link from "next/link";
import { FunctionComponent as FC } from "react";

const Button: FC<{
	title: string;
	url: string;
	className: string;
	onClick: any;
}> = ({ title, url, className, onClick = () => {} }) => {
	return (
		<Link
			href={url}
			className={[
				"font-medium capitalize rounded-sm p-3 md:p-2",
				className,
			].join(" ")}
			onClick={onClick}
		>
			{title}
		</Link>
	);
};

export default Button;
