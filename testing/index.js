const app = document.getElementById('app');

app.innerHTML = `
    <h1>Testing</h1>
    <div class="badge-base LI-profile-badge" data-locale="en_US" data-size="medium" data-theme="dark" data-type="VERTICAL" data-vanity="tharun-kumar-budde" data-version="v1"><a class="badge-base__link LI-simple-link" href="https://in.linkedin.com/in/tharun-kumar-budde/en?trk=profile-badge">Budde TharunKumar</a></div>
`;

const script = document.createElement('script');
script.src = 'https://platform.linkedin.com/badges/js/profile.js';
script.async = true;
script.defer = true;
document.head.appendChild(script);