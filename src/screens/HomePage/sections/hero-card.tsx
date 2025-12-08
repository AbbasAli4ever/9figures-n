// HeroCard.tsx
import { motion } from "framer-motion";

// Define the props interface
interface HeroCardProps {
  logo: string; // Accept logo URL as a prop
}

// Define the HeroCard component
const HeroCard: React.FC<HeroCardProps> = ({ logo }) => (
  <motion.div
    className="bg-[#0E335F] w-[100px] h-[100px] md:w-[124px] md:h-[121px] lg:w-[235px] lg:h-[170px]  p-[0.01px] rounded-[9.3px] border-[0.93px] border-t-[0.93px] border-solid border-[#FFFFFF33] flex justify-center items-center"
    style={{
     
      opacity: 1,
      transform: "rotate(0deg)",
    }}
    variants={{
      hidden: { scale: 0.85, opacity: 0 },
      show: { scale: 1, opacity: 1 },
    }}
    transition={{
      duration: 0.8,
      ease: "easeOut",
    }}
  >
    <img
      src={logo}
      alt="Card Logo"
      className="w-auto h-auto max-w-[100px] max-h-[100px] sm:max-h-[120px] sm:max-w-[120px] object-contain" // Centered and max size to avoid pixelation
    />
  </motion.div>
);

export default HeroCard; 