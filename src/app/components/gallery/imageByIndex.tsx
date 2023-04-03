import image1 from "../../../../public/frosted_films/005 (2).jpg";
import image2 from "../../../../public/frosted_films/005 (3).jpg";
import image3 from "../../../../public/frosted_films/287708755_10227395276205651_895575748398899490_n.jpg";
import image4 from "../../../../public/frosted_films/289041142_10227393705646388_7681609229819882846_n.jpg";
import image5 from "../../../../public/frosted_films/86969552_10221093563306767_3868688905653977088_n.jpg";
import image6 from "../../../../public/frosted_films/M100.jpg";
import image7 from "../../../../public/frosted_films/S000.jpg";

export const images = [image1, image2, image3, image4, image5, image6, image7];

const imageByIndex = (index: number) => images[index % images.length];

export default imageByIndex;
