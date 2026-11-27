import { FaCoffee } from "react-icons/fa";
import { motion } from "motion/react";

/* Buy Me A Coffee BTN */
const variants = {
  initial: { scale: 1 },
  hover: { scale: 1.1 },
  transition: {
    duration: 0.2,
    ease: "easeOut",
  },
};

const BuyMeACoffeeBtn = () => {
  return (
    <motion.a
      variants={variants}
      initial="initial"
      whileHover="hover"
      href="https://buymeamalt.com/@bulushamnu"
      className="max-w-62.5 flex flex-row flex-nowrap gap-5 items-center justify-center text-[#a0ecce] p-3 w-full rounded cursor-pointer font-extrabold"
      target="_blank"
      rel="noopener noreferrer"
    >
      Buy me a coffee <FaCoffee size={22} />
    </motion.a>
  );
};

export default BuyMeACoffeeBtn;
