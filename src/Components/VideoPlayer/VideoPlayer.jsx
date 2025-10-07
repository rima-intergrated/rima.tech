<<<<<<< HEAD
import React, { useRef } from 'react'
import './VideoPlayer.css'
import video from '../../assets/video.mp4'

function VideoPlayer({playState, setPlayState}) {
  const player = useRef(null);
  const closePlayer = (e) => {
    if (e.target === player.current) {
      setPlayState(false);
    }
  }
  return (
    <div className={`video-player ${playState?'':'hide'}`} ref={player} onClick={closePlayer}>
      <video src={video} autoPlay muted controls/>
    </div>
  )
}

=======
import React, { useRef } from 'react'
import './VideoPlayer.css'
import video from '../../assets/video.mp4'

function VideoPlayer({playState, setPlayState}) {
  const player = useRef(null);
  const closePlayer = (e) => {
    if (e.target === player.current) {
      setPlayState(false);
    }
  }
  return (
    <div className={`video-player ${playState?'':'hide'}`} ref={player} onClick={closePlayer}>
      <video src={video} autoPlay muted controls/>
    </div>
  )
}

>>>>>>> 19a0cc8a0e1e05d5cacd38408e7a96772c676422
export default VideoPlayer