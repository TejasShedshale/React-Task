/* eslint-disable no-unused-vars */
import React from 'react'

const VideoPlayer = (props) => {
    // console.log(props);
    console.log(props.currVideo);
    
  return (
    <div className='video-player-container'>
        <video src={props.state} controls autoPlay></video>

        <h1>{props.currVideo.name ? props.currVideo.name : "Title"}</h1>

        {
               
        }
    </div>
  )
}

export default VideoPlayer