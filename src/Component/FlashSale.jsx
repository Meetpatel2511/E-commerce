import React, { useState, useEffect } from "react";
import "./FlashSale.css";

 function FlashSale() {
  const [time, setTime] = useState(10000);

  useEffect(() => {
    const timer = setInterval(() => setTime((t) => t - 1), 1000);
    return () => clearInterval(timer);
  }, []);

  const hours = String(Math.floor(time / 3600)).padStart(2, "0");
  const minutes = String(Math.floor((time % 3600) / 60)).padStart(2, "0");
  const seconds = String(time % 60).padStart(2, "0");

  return (
    <section className="flash-sale">
      <div className="flash-text">
        FLASH <br /> SALE.
      </div>
      <div className="flash-timer">
        {hours}:{minutes}:{seconds}
      </div>
    </section>
  );
}

export default FlashSale;