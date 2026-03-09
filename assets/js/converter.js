/*
====================================================

MP4 to WebM Converter
Author: Rodrigo Miranda

This script converts MP4 videos into WebM format
directly in the browser using MediaRecorder
and captureStream().

No server upload required.

Supported browsers:
Chrome
Edge
Opera

====================================================
*/

const input = document.getElementById("inputVideo");
const convertBtn = document.getElementById("convert");
const statusEl = document.getElementById("status");
const progressBox = document.getElementById("progressBox");
const progressBar = document.getElementById("progressBar");
const downloadLink = document.getElementById("downloadLink");
const workVideo = document.getElementById("workVideo");

let mediaRecorder;
let recordedChunks = [];
let progressTimer;


/* Update status text */

function setStatus(text){
statusEl.textContent = text;
}


/* Update progress based on video playback */

function updateProgress(){

if(!workVideo.duration) return;

const percent = Math.round(
(workVideo.currentTime / workVideo.duration) * 100
);

progressBar.style.width = percent + "%";
progressBar.textContent = percent + "%";

}


/* Start conversion */

convertBtn.addEventListener("click", async () => {

const file = input.files[0];

if(!file){
alert("Please select an MP4 video.");
return;
}


/* Browser compatibility checks */

if(!HTMLMediaElement.prototype.captureStream){

setStatus("Your browser does not support captureStream().");

return;

}

if(typeof MediaRecorder === "undefined"){

setStatus("Your browser does not support MediaRecorder.");

return;

}


/* Load video */

workVideo.src = URL.createObjectURL(file);

setStatus("Loading video...");


await new Promise(resolve => {

workVideo.onloadedmetadata = resolve;

});


await workVideo.play();


/* Capture stream */

const stream = workVideo.captureStream();


/* Supported codecs */

const mimeTypes = [

"video/webm;codecs=vp9,opus",
"video/webm;codecs=vp8,opus",
"video/webm"

];

let mimeType = mimeTypes.find(type =>
MediaRecorder.isTypeSupported(type)
);

if(!mimeType){

mimeType = "video/webm";

}


/* Create MediaRecorder */

mediaRecorder = new MediaRecorder(stream,{mimeType});

recordedChunks = [];


/* Collect data */

mediaRecorder.ondataavailable = e => {

if(e.data.size > 0){

recordedChunks.push(e.data);

}

};


/* Recording started */

mediaRecorder.onstart = () => {

setStatus("Recording video...");

progressBox.classList.remove("d-none");

progressTimer = setInterval(updateProgress,250);

};


/* Recording finished */

mediaRecorder.onstop = () => {

clearInterval(progressTimer);

setStatus("Processing file...");

const blob = new Blob(recordedChunks,{type:mimeType});

const url = URL.createObjectURL(blob);

downloadLink.href = url;

downloadLink.download =
file.name.replace(/\.[^/.]+$/,"") + ".webm";

downloadLink.classList.remove("d-none");

setStatus("✅ Conversion completed!");

};


/* Stop recording when video ends */

workVideo.onended = () => {

if(mediaRecorder.state === "recording"){

mediaRecorder.stop();

}

};


/* Start recording */

mediaRecorder.start(1000);

});