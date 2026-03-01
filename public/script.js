function loadHits() {
  const output = document.getElementById("hitCount");

  if (!window.PAGE_NAME) {
    output.textContent = "PAGE_NAME not set.";
    return;
  }

  fetch(`/hits/${window.PAGE_NAME}`)
    .then(response => response.json())
    .then(data => {
      output.textContent = data.hits;
    })
    .catch(err => {
      console.log(err);
      output.textContent = "Error contacting server.";
    });
}

loadHits();