document.getElementById('img').addEventListener('change',function(e){
 const file=e.target.files[0];
 if(file){
  const img=new Image();
  img.onload=function(){
   document.querySelector('.collar').style.backgroundImage=`url(${img.src})`;
   document.querySelector('.collar').style.backgroundSize='80px 80px';
  }
  img.src=URL.createObjectURL(file);
 }
});