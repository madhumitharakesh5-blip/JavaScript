function showSongs(){

let director=document.getElementById("director").value;
let playlist=document.getElementById("playlist");

playlist.innerHTML="";

if(director=="Anirudh"){

playlist.innerHTML=`
<li onclick="playSong(1)">Vaathi Coming</li>
<li onclick="playSong(2)">Donu Donu</li>
<li onclick="playSong(3)">Sodakku</li>
<li onclick="playSong(4)">Sirikadhey</li>
<li onclick="playSong(5)">Kutty Story</li>
`;

}

if(director=="Yuvan"){

playlist.innerHTML=`
<li onclick="playSong(6)">Rowdy Baby</li>
<li onclick="playSong(7)">Paiya Song</li>
<li onclick="playSong(8)">Oru Kal</li>
<li onclick="playSong(9)">Loosu Penne</li>
<li onclick="playSong(10)">Idhu Varai</li>
`;

}

}

function playSong(song){

let result=document.getElementById("result");

if(song<=5){

if(song==1){result.innerHTML="Playing 🎵 Vaathi Coming";}
if(song==2){result.innerHTML="Playing 🎵 Donu Donu";}
if(song==3){result.innerHTML="Playing 🎵 Sodakku";}
if(song==4){result.innerHTML="Playing 🎵 Sirikadhey";}
if(song==5){result.innerHTML="Playing 🎵 Kutty Story";}

}

if(song>5){

if(song==6){result.innerHTML="Playing 🎵 Rowdy Baby";}
if(song==7){result.innerHTML="Playing 🎵 Paiya Song";}
if(song==8){result.innerHTML="Playing 🎵 Oru Kal";}
if(song==9){result.innerHTML="Playing 🎵 Loosu Penne";}
if(song==10){result.innerHTML="Playing 🎵 Idhu Varai";}

}

}