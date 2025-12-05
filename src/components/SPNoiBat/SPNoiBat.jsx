import React from "react";
import ProductCard from "../ProductCard/ProductCard";
import styles from "./SPNoiBat.module.css";

const SPNoiBat = ({ products = [], title = "", loadingSPMoiNhat = false }) => {
  
  // Skeleton hiển thị mượt
  const renderSkeletons = () =>
    Array.from({ length: 10 }).map((_, i) => (
      <div className={styles.skeletonCard} key={i}>
        <div className={styles.skeletonImg}></div>
        <div className={styles.skeletonText}></div>
        <div className={styles.skeletonTextSmall}></div>
      </div>
    ));

  const showProducts = products.slice(0, 10);

  return (
    <div className={styles.wrapper}>
      <div className={styles.container}>
        
        {/* --- Title --- */}
        {title && <h2 className={styles.title}>{title}</h2>}

        {/* --- Grid Content --- */}
        <div className={styles.gridContainer}>
          {loadingSPMoiNhat
            ? renderSkeletons()
            : showProducts.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
        </div>

        {/* --- See More --- */}
        {!loadingSPMoiNhat && products.length > 10 && (
          <div className={styles.seeMoreWrapper}>
            <a href="/cua-hang" className={styles.seeMoreButton}>
              Xem thêm {title}
            </a>
          </div>
        )}
      </div>
    </div>
  );
};

export default SPNoiBat;
