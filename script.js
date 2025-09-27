API = "http://www.official-joke-api.appspot.com/random_joke";

document.getElementById('fetchBtn').addEventListener('click', async () => {
            document.getElementById('jokeInfo').innerHTML = '<p>Loading...</p>';
            const res = await fetch(API);
            const data = await res.json();
            document.getElementById('jokeInfo').innerHTML = `
                <h2>${data.setup}</h2>
                <p>${data.punchline}</p>
            `;
        });