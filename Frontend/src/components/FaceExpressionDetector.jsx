import React, { useEffect, useRef, useState } from "react";
import * as faceapi from "face-api.js";
import "./facialExpression.css";
import axios from "axios";

const FaceExpressionDetector = ({ setSongs, setCurrentMood }) => {
  const videoRef = useRef();
  const [currentExpression, setCurrentExpression] = useState("");
  const [displayedExpression, setDisplayedExpression] = useState("");

  const startVideo = () => {
    navigator.mediaDevices
      .getUserMedia({ video: true })
      .then((stream) => {
        videoRef.current.srcObject = stream;
      })
      .catch((err) => console.error("Camera error:", err));
  };

  useEffect(() => {
    const loadModels = async () => {
      const MODEL_URL = "/models";
      await Promise.all([
        faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
        faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL),
      ]);
      startVideo();
    };
    loadModels();
  }, []);

  useEffect(() => {
    const handleVideoPlay = () => {
      const interval = setInterval(async () => {
        if (!videoRef.current) return;

        const detections = await faceapi
          .detectAllFaces(
            videoRef.current,
            new faceapi.TinyFaceDetectorOptions()
          )
          .withFaceExpressions();

        if (detections && detections.length > 0) {
          const exp = detections[0].expressions;
          const topExpression = Object.keys(exp).reduce((a, b) =>
            exp[a] > exp[b] ? a : b
          );

          setCurrentExpression((prev) =>
            prev !== topExpression ? topExpression : prev
          );
        } else {
          setCurrentExpression((prev) => (prev !== "" ? "" : prev));
        }
      }, 500);

      return () => clearInterval(interval);
    };

    if (videoRef.current) {
      videoRef.current.addEventListener("play", handleVideoPlay);
    }
  }, []);


  const handleDetectClick = async () => {
    if (!currentExpression) {
      setDisplayedExpression("No face detected");
      return;
    }

    setDisplayedExpression(currentExpression);
    if (setCurrentMood) setCurrentMood(currentExpression);

    try {
      const response = await axios.get(`http://localhost:3000/spotify/recommendations?mood=${currentExpression}`);

      if (response.data?.songs) {
        setSongs(response.data.songs);
      }
    } catch (error) {
      console.error("Failed to fetch recommendations:", error);
    }
  };


  return (
    <div className="mood-element">
      <div>
        <video ref={videoRef} autoPlay muted className="user-video-feed" />
      </div>

      <button onClick={handleDetectClick}>Detect Expression</button>

      {displayedExpression && (
        <h2 style={{ marginTop: "15px", color: "#333" }}>
          Current Mood:{" "}
          <span style={{ color: "#007BFF" }}>{displayedExpression}</span>
        </h2>
      )}
    </div>
  );
};

export default FaceExpressionDetector;
