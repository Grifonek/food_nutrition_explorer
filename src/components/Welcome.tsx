import { motion } from "framer-motion";

function Welcome() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.7 }}
      className="mt-10 bg-white p-6 rounded-2xl shadow max-w-7xl mx-auto"
    >
      <h1 className="text-2xl lg:text-3xl font-bold text-orange-500">
        Welcome to our app
      </h1>
      <h2 className="text-xl lg:text-2xl italic my-3">
        Start selecting items by opening menu, enjoy!
      </h2>
    </motion.div>
  );
}

export default Welcome;
