import image1 from "../../../../public/products/Carpets.jpg";
import image2 from "../../../../public/products/Contact Papers.jpg";
import image3 from "../../../../public/products/Wall Murals.jpg";
import image4 from "../../../../public/products/Wallpapers.jpg";
import image5 from "../../../../public/products/Window Blinds (2).jpg";
import image6 from "../../../../public/products/Window Films.jpg";

export const images = [image1, image2, image3, image4, image5, image6];

const imageByIndex = (index: number) => images[index % images.length];

export default imageByIndex;
