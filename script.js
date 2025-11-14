 const button = document.getElementById('confirmBtn');
    const statusDiv = document.getElementById('status');

    button.addEventListener('click', () => {
      const userConfirmed = confirm('ano kaya mo?');

      if (userConfirmed) {
        statusDiv.textContent = 'User owkey: owkey clicked.';
      } else {
        statusDiv.textContent = 'User kanseled: kansel clicked.';
      }
    });