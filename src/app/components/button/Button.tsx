import Link from "next/link";
import { FunctionComponent as FC } from "react";

const Button: FC<{title: string, url: string, className: string}> = ({title, url, className}) => {
    return (
        <Link href={url} className={['font-medium capitalize rounded-sm p-3 md:p-2', className].join(' ')}>{title}</Link>
    )
}

export default Button;