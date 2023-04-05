import Image from "next/image";
import styles from "./gallery.module.css";

type PropType = {
	selected: boolean;
	imgSrc: string;
	index: number;
	onClick: () => void;
};

export const Thumb: React.FC<PropType> = ({
	selected,
	imgSrc,
	index,
	onClick,
}) => {
	return (
		<div
		// className={styles["embla-thumbs__slide"].concat(
		// 	selected ? styles["embla-thumbs__slide--selected"] : ""
		// )}
		>
			<button
				onClick={onClick}
				// className={styles["embla-thumbs__slide__button"]}
				type="button"
			>
				<div
				// className={styles["embla-thumbs__slide__number"]}
				>
					<span>{index + 1}</span>
				</div>
				<Image
					// className={styles["embla-thumbs__slide__img"]}
					src={imgSrc}
					alt="Your alt text"
				/>
			</button>
		</div>
	);
};
