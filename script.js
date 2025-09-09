async function fetchJokeByUrl(url) {
    const res = await fetch(url);
    if (!res.ok) throw new Error('Hiba történt');
    return res.json();
  }
  
  function showJoke(data) {
   
  }
  
  document.getElementById('random-btn').addEventListener('click', async () => {
    const data = await fetchJokeByUrl('https://official-joke-api.appspot.com/jokes/random');
    showJoke(data);
  });
  
  
  