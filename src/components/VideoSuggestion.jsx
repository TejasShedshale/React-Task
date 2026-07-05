/* eslint-disable no-unused-vars */
import React from "react";

const VideoSuggestion = (props) => {
//   console.log(props.list);
  console.log(props);

  let handleVideo = (url, currVideoList) => {
    props.setVideo(url);
    props.setCurrVideo(currVideoList)
  };
  return (
    <div className="video-suggestion">
      {props.list.map((videoDetails, index) => {
        return (
          <div
            className="video-details"
            key={index}
            onClick={() => handleVideo(videoDetails.videos.large.url, videoDetails)}
          >
            <div className="thumbnail">
              <img
                src={videoDetails.videos.small.thumbnail}
                alt={videoDetails.name}
              />
              {/* {videoDetails.duration} */}
            </div>
            <div className="details">
              <p className="title">{videoDetails.name}</p>
              <p className="user">{videoDetails.user}</p>
              <p className="views">{videoDetails.views} views</p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default VideoSuggestion;
