import styles from "./Home.module.css";

// Import images
import img1 from "../assets/images/1.jpg";
import img2 from "../assets/images/2.jpg";
import img6 from "../assets/images/6.jpg";
import img4 from "../assets/images/4.jpeg";

export default function Home() {
  const gallery = [
    { img: img1, title: "Wedding" },
    { img: img2, title: "Bratabandha" },
    { img: img6, title: "Birthday" },
    { img: img4, title: "Pasni" },
  ];

  return (
    <div className={styles.container}>
      <h1>Welcome to Aakar Events</h1>

      <div className={styles.gallery}>
        {gallery.map((item, index) => (
          <div key={index} className={styles.card}>
            <img src={item.img} alt={item.title} />
            <p className={styles.caption}>{item.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
