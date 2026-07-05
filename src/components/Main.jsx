/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import VideoPlayer from "./VideoPlayer";
import VideoSuggestion from "./VideoSuggestion";
import Data from "../assests/Data.json";
import "./Main.css"

const Main = () => {
//   console.log(Data);
  let [videoList, setVideoList] = useState(Data.hits);
  let [video, setVideo] = useState(null);
  let [currVideo, setCurrVideo] = useState({})

  return (
    <div className="main-container">
      <VideoPlayer state={video} currVideo = {currVideo}></VideoPlayer>
      <VideoSuggestion list={videoList} setVideo={setVideo} setCurrVideo = {setCurrVideo}></VideoSuggestion>
    </div>
  );
};

export default Main;
