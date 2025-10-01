function churchService(){
  const songs = ['Only Believe', 'Near the Cross', 'Great is Thy Faithfulness']
  function songService(){
    function inner (){
    for (let song of songs){
      console.log(`I Love Church Songs like: ${song}`)}
      }
    inner ();
  }
   songService();               
}