// CardGrid.tsx
import { motion } from "framer-motion";
import HeroCard from "./hero-card";



const logos = [
  "/card-1.png", 
  "/card-2.png", 
  "/card-3.png", 
  "/card-4.png", 
  "/card-5.png", 
  "/card-6.png", 
  "/card-7.png", 
  "/card-8.png", 
  "/card-9.png", 
  "/card-10.png", 
  "/card-11.png", 
  "/card-12.png", 
  "/card-13.png", 
  "/card-14.png", 
  "/card-15.png"
];

// Card Grid Layout
export const CardGrid = () => {
  return (
    <motion.div
      className="grid xs:grid-cols-2 grid-cols-3 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-2 sm:gap-4 w-full "
      variants={{
        hidden: { opacity: 0 },
        show: { opacity: 1 },
      }}
      transition={{
        duration: 1.5,
        ease: "easeOut",
      }}
    >
      {/* Generate 15 Cards */}
      {logos.map((logo, index) =>(
        <motion.div
          key={index}
          className="flex justify-center items-center"
          variants={{
            hidden: { y: 60, opacity: 0 },
            show: { y: 0, opacity: 1 },
          }}
          transition={{
            duration: 1,
            ease: "easeOut",
          }}
        >
          <HeroCard logo={logo} />
        </motion.div>
      ))}
    </motion.div>
  );
};
