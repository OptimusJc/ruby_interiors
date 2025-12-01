import Link from "next/link";
import { FunctionComponent as FC } from "react";

const Button: FC<{
  title: string;
  url: string;
  className: string;
  onClick?: any;
}> = ({ title, url, className, onClick = () => {} }) => {
  return (
    <Link
      href={url}
      onClick={onClick}
      className={[
        "font-medium capitalize rounded-sm p-3 text-sm md:p-2 lg:p-4  hover:bg-maroon-200 active:bg-maroon-500 focus:bg-maroon-500 focus:text-white-100",
        className,
      ].join(" ")}
    >
      {title}
    </Link>
  );
};

export default Button;
