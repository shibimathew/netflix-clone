import React, { useEffect, useRef, useState } from "react";
import "./TitleCards.css";
import { Link } from "react-router-dom";

const TitleCards = ({ title, category }) => {
  const cardsRef = useRef(null);
  const [apiData, setApiData] = useState([]);

  useEffect(() => {
    console.log("Fetching movies...");

    fetch(
      `https://api.themoviedb.org/3/movie/${
        category || "popular"
      }?api_key=eda980ea425798b552d3757ce3c82079&language=en-US&page=1`
    )
      .then((res) => res.json())
      .then((data) => {
        console.log("API DATA:", data);
        setApiData(data.results || []);
      })
      .catch((err) => console.error("ERROR:", err));

    // Horizontal scroll
    const handleWheel = (e) => {
      e.preventDefault();
      if (cardsRef.current) {
        cardsRef.current.scrollLeft += e.deltaY;
      }
    };

    const el = cardsRef.current;
    if (el) el.addEventListener("wheel", handleWheel);

    return () => {
      if (el) el.removeEventListener("wheel", handleWheel);
    };
  }, [category]);

  return (
    <div className="title-cards">
      <h2>{title || "Popular on Netflix"}</h2>

      <div className="card-list" ref={cardsRef}>
        {apiData.map((card) => (
          <Link to={`/movie/${card.id}`} className="card" key={card.id}>
            <img
              src={
                card.poster_path
                  ? `https://image.tmdb.org/t/p/w500${card.poster_path}`
                  : "https://via.placeholder.com/300x450?text=No+Image"
              }
              onError={(e) =>
                (e.target.src =
                  "https://via.placeholder.com/300x450?text=No+Image")
              }
              alt={card.title}
            />

            <h3>{card.title || "No Title"}</h3>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default TitleCards;