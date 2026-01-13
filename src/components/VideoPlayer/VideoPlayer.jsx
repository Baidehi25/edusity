import React,{useRef} from 'react'
import './VideoPlayer.css'
import video from '../../assets/college-students.mp4'

const VideoPlayer = ({playVid, setplayVid}) => {


  const player = useRef(null);

  const closePlayer = (e) => {
    if (e.target === player.current) {
      setplayVid(false);
    }
  }

  return (
    <div className={`videoplayer ${playVid ? '' : 'hide'}`} ref={player} onClick={closePlayer}>
      <video src={video} autoPlay muted controls></video>
    </div>
  )
}

export default VideoPlayer
