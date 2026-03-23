import React, { useEffect, useState } from "react";
import "./Player.css";
import back_arrow_icon from "../../assets/back_arrow_icon.png";
import { useNavigate, useParams } from "react-router-dom";
import netflix_spinner from "../../assets/netflix_spinner.gif";

const Player = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [apiData, setApiData] = useState(null);

  const handleArrowNav = () => {
    navigate(-1);
  };

  useEffect(() => {
    if (!id) return;

    const options = {
      method: "GET",
      headers: {
        accept: "application/json",
        Authorization: "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJlZGE5ODBlYTQyNTc5OGI1NTJkMzc1N2NlM2M4MjA3OSIsIm5iZiI6MTc3NDA3MzA5MS40NjU5OTk4LCJzdWIiOiI2OWJlMzUwMzFmZGRhNmNjMmU5ZWViODEiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.qY4EpiTG_IJqKUSuBHAmIhrpwpfd_r4PVRvIhg2WjAM",
      },
    };

    fetch(
      `https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`,
      options
    )
      .then((res) => res.json())
      .then((data) => {
        if (data.results && data.results.length > 0) {
          const trailer = data.results.find(
            (vid) => vid.site === "YouTube" && vid.type === "Trailer"
          );

          if (trailer) {
            setApiData(trailer);
          } else {
            const anyYoutube = data.results.find(
              (vid) => vid.site === "YouTube"
            );
            if (anyYoutube) {
              setApiData(anyYoutube);
            }
          }
        }
      })
      .catch((err) => console.error(err));
  }, [id]);

  if (!apiData) {
    return (
      <div className="global-spinner">
        <img src={netflix_spinner} alt="loading" />
      </div>
    );
  }

  return (
    <div className="player">
      <img src={back_arrow_icon} alt="back" onClick={handleArrowNav} />

      <iframe
        width="90%"
        height="90%"
        src={`https://www.youtube.com/embed/${apiData.key}?autoplay=1&mute=0`}
        title="trailer"
        frameBorder="0"
        allowFullScreen
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      ></iframe>

      <div className="player-info">
        <p>{apiData.published_at?.slice(0, 10)}</p>
        <p>{apiData.name}</p>
        <p>{apiData.type}</p>
      </div>
    </div>
  );
};

export default Player;