import { motion } from "framer-motion";
import React from "react";

export const WeatherIcon = ({
  icon,
  condition,
  size = "md",
  animated = true,
}) => {
  const sizeClasses = {
    sm: "w-8 h-8 text-2xl",
    md: "w-12 h-12 text-4xl",
    lg: "w-20 h-20 text-6xl",
  };

  const IconComponent = () => (
    <div className={`${sizeClasses[size]} flex items-center justify-center leading-none`}>
      <span 
        role="img" 
        aria-label={condition}
        className="block text-center leading-none"
        style={{ lineHeight: '1' }}
      >
        {icon}
      </span>
    </div>
  );

  if (!animated) {
    return <IconComponent />;
  }

  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      whileHover={{ scale: 1.1 }}
      className="flex items-center justify-center"
    >
      <IconComponent />
    </motion.div>
  );
};
