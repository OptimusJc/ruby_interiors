import design40 from "../../public/client_logos/design40.png";
import kenya_orient from "../../public/client_logos/kenya_orient.png";
import b_arcade from "../../public/client_logos/logo.png";
import optiven from "../../public/client_logos/optiven-group-logo.png";
import national_treasury from "../../public/client_logos/TNT_Logo_New_Compressed.png";
// client logos and background images
// import heroBackgroundImage from "../../public/desktop_hero.webp";
// import aside_hero_image from "../../public/new-hero-image.jpeg";
import carpets from "../../public/products/Carpets-min.jpg";
import contact_paper from "../../public/products/Contact Papers-min.jpg";
import wall_murals from "../../public/products/Wall Murals-min.jpg";
import wallpapers from "../../public/products/Wallpapers-min.jpg";
import window_blinds from "../../public/products/Window Blinds (2)-min.jpg";
// products n services images
import window_films from "../../public/products/Window Films-min.jpg";

const clients = [design40, kenya_orient, b_arcade, optiven, national_treasury];
const productServices = [
  {
    href: "carpets",
    url: carpets,
    description:
      "We have a wide collection of superior quality Artificial grass, wall to wall carpets and carpet tiles ideal for home and office use.",
    title: "Carpets",
    tag: "Home & Office",
  },
  {
    href: "contact-paper",
    url: contact_paper,
    description:
      "Self Adhesive waterproof contact papers for covering spaces like kitchen tops, bathrooms, table tops and more",
    title: "Contact Paper",
    tag: "Waterproof",
  },
  {
    href: "wall-murals",
    url: wall_murals,
    description:
      "We print 3D wallpapers or wall murals on order. You get unique and personalised wallpaper designs.",
    title: "Wall Murals",
    tag: "Custom Print",
  },
  {
    href: "wallpapers",
    url: wallpapers,
    description:
      "We have modern design premium quality wallpapers with over 200 different designs to choose from.",
    title: "Wallpapers",
    tag: "200+ Designs",
  },
  {
    href: "window-blinds",
    url: window_blinds,
    description:
      "One stop shop for vertical blinds, roller blinds and zebra blinds. Fabricated upon order to fit your window.",
    title: "Window Blinds",
    tag: "Made to Fit",
  },
  {
    href: "window-films",
    url: window_films,
    description:
      "We stick window films on window glass to offer privacy, reduce sun heat, light, glare and also to decorate the windows.",
    title: "Window Films",
    tag: "Privacy & Solar",
  },
];
export { clients, productServices };
