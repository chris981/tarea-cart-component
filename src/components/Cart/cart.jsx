import React from "react";
import style from "./Cart.module.css";

function Cart({ 
  title, 
  description, 
  imgSrc, 
  altText, 
  category, 
  features = [] 
}) {
  return (
    <div className={style.card}>
      <div className={style.badge}>HOT SALE</div>
      <div className={style.tilt}>
        <div className={style.img}>
          <img
            src={imgSrc}
            alt={altText}
          />
        </div>
      </div>
      <div className={style.info}>
        <div className={style.cat}>{category}</div>
        <h2 className={style.title}>{title}</h2>
        <p className={style.desc}>{description}</p>
        
        <div className={style.feats}>
          {features.map((feat, index) => (
            <span key={index} className={style.feat}>{feat}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Cart;
