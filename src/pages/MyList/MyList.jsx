import React from "react";
import "./MyList.css";
import { useList } from "../../context/ListContext";
import { Link } from "react-router-dom";
import netflix_spinner from "../../assets/netflix_spinner.gif";
import Navbar from "../../components/Navbar/Navbar";

const MyList = () => {
  const { list, loading } = useList();

  if (loading) {
    return (
      <div className="global-spinner">
        <img src={netflix_spinner} alt="loading" />
      </div>
    );
  }

  return (
    <>
      <Navbar />

      <div className="my-list-container">
        <h2 className="my-list-title">My List</h2>

        {list.length > 0 ? (
          <div className="my-list-grid">
            {list.map((item) => (
              <Link
                to={`/movie/${item.id}`}
                key={item.id}
                className="my-list-card"
              >
                <img
                  src={
                    item.backdrop_path
                      ? `https://image.tmdb.org/t/p/w500${item.backdrop_path}`
                      : "https://via.placeholder.com/500x281?text=No+Image"
                  }
                  alt={item.original_title}
                />
                <p className="movie-name">{item.original_title}</p>
              </Link>
            ))}
          </div>
        ) : (
          <div className="empty-list">
            <h3>Your list is empty</h3>
            <p>Add movies to your watchlist to see them here.</p>
          </div>
        )}
      </div>
    </>
  );
};

export default MyList;