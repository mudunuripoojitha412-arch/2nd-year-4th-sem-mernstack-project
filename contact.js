*{
margin:0;
padding:0;
box-sizing:border-box;
}

body{

font-family:Segoe UI, sans-serif;

min-height:100vh;

display:flex;

justify-content:center;

align-items:center;

background:linear-gradient(
135deg,
#ffcc00,
#f50093,
#00ff88,
#ffee00
);

background-size:400% 400%;

animation:bgMove 12s ease infinite;

}



@keyframes bgMove{

0%{background-position:0% 50%;}
50%{background-position:100% 50%;}
100%{background-position:0% 50%;}

}



.container{

background:rgb(255, 255, 255);

width:380px;

padding:25px;

border-radius:12px;

box-shadow:0 10px 25px rgba(0,0,0,0.2);

}



h1{

text-align:center;

margin-bottom:5px;

}



h3{

text-align:center;

color:#555;

margin-bottom:15px;

}



input,select{

width:100%;

padding:10px;

margin-bottom:10px;

border-radius:6px;

border:1px solid #a88a8a;

font-size:14px;

}



button{

width:100%;

padding:10px;

background:#8359b3;

color:white;

border:none;

border-radius:6px;

font-size:15px;

cursor:pointer;

transition:0.3s;

}



button:hover{

background:#8cb5db;

}



ul{

list-style:none;

margin-top:15px;

max-height:230px;

overflow-y:auto;

}



li{

background:#f5f5f5;

padding:10px;

margin-bottom:8px;

border-radius:6px;

display:flex;

justify-content:space-between;

align-items:center;

}



li button{

background:#ff4d4d;

padding:6px 10px;

font-size:12px;

border:none;

color:white;

border-radius:4px;

cursor:pointer;

}



li button:hover{

background:#e60000;

}