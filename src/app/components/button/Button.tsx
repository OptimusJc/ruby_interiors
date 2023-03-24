import Link from "next/link";
import { FunctionComponent as FC } from "react";

const Button: FC<{title: string, url: string}> = ({title, url}) => {
    return (
        <Link href={url} className='text-xs text-maroon-500 font-medium capitalize border-2 rounded-sm p-3 border-maroon-500'>{title}</Link>
    )
}

export default Button;