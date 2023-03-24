import Image from "next/image";

import styles from './home.module.css';
import Button from "./components/button/Button";
import hero_image from '../../public/desktop_hero.jpg';
import image1 from '../../public/wallpaper.jpg';

export default function Home() {
  return (
    <main>
      <div className={[styles.hero_section, 'md:flex'].join(' ')}>
        <div className={[styles.heroText, 'py-6 px-2 md:w-82 md:border-2'].join(' ')}>
          <h1 className="text-2xl font-bold">Transform your home</h1>
          <p className="text-sm py-2 pb-8">Lorem ipsum dolor sit amet consectetur adipisicing elit. Sunt culpa distinctio reiciendis pariatur molestiae eaque harum.</p>
          <Button url='quotes' title='Request Quote' className="text-sm bg-maroon-500 text-white-100"/>
        </div>
        <div className={[styles.hero_image, 'py-6'].join(' ')}>
          <Image src={image1} alt="Wallpaper Image"/>
        </div>
      </div>
    </main>
  )
}
