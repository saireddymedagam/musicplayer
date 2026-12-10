import React, { useState } from 'react';

const Music = () => {
    let musicRef = useRef();
    let [songPlay, setSongPlay]=useState(true);

    let handlePlay = () => {
        console.log(musicRef);
        musicRef.current.play();
    };
    let handlePause = () => {
        musicRef.cuurent.pause();
    };
    let handleMusic = () => {
        setSongPlay(!songplay);
        if (songPlay){
            handlePlay();
        }else{
            handlePause();
        }
    };
  return (
    <div>
        <img src="https://naasongs.com.co/wp-content/uploads/2026/06/Raviteja-priya-bhavai-shankar-irumudi-2026-naa-songs-download.jpg" alt="" onClick={handleMusic}/>

        <button onClick={handleMusic}>{songPlay ? "play" : "pause"}</button>


      <audio src="../public/Irumudi Kattu.mp3" ref={musicRef}></audio>
    </div>
  );
};

export default Music;
