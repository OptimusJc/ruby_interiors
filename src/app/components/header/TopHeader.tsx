import Image from "next/image";
import styles from "./header.module.css";
import logo from "../../../../public/ruby_logo.webp";
import Button from "../button/Button";

const TopHeader = () => {
    return (
        <div className="flex flex-row justify-between">
            <div className="hidden">
                <p className="text-xs"><span className={styles.span}>call us: </span>0791 333689 | 0797 982789 <br/>
                <span className={styles.span}>email us: </span>info@rubyinteriors.co.ke
                </p>   
            </div>
  
            <div>
                <Image src={logo} className="w-28" width="112" height="150" alt="Logo Image" />
            </div>

            <div className="flex flex-row justify-between items-center">
                <Button url="quotes" title="request quote"/>

                <div className={styles.check}>
                    <input type="checkbox" id="check"/>
                    <label htmlFor="check" >

                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 ml-3">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 9h16.5m-16.5 6.75h16.5" />
                        </svg>
                    </label>
                </div>
            </div>
        </div>
    )
}

export default TopHeader;