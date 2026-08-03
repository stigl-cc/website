// true - dark, false - light
var currentTheme = true;

const bg_light = 'rgb(0, 0, 164)';
const bg_dark = 'rgb(0, 0, 78)';

const txt_light = 'rgb(87, 191, 255)';
const txt_dark = 'rgb(87, 191, 255)'

document.getElementById('bio_scroll').addEventListener('click', function () {
    const targetElement = document.getElementById('spacer_for_bio');
    targetElement.scrollIntoView({ behavior: 'smooth' });
});

document.getElementById('projects_scroll').addEventListener('click', function () {
    const targetElement = document.getElementById('spacer_for_projects');
    targetElement.scrollIntoView({ behavior: 'smooth' });
});

function dark() {
    document.documentElement.style.setProperty('--background-color', bg_dark);
    document.documentElement.style.setProperty('--background-inv-color', bg_light);

    document.documentElement.style.setProperty('--text-color', txt_dark);
    document.documentElement.style.setProperty('--text-inv-color', txt_light);
}

function light() {
    document.documentElement.style.setProperty('--background-color', bg_light);
    document.documentElement.style.setProperty('--background-inv-color', bg_dark);

    document.documentElement.style.setProperty('--text-color', txt_light);
    document.documentElement.style.setProperty('--text-inv-color', txt_dark);
}

function toggle_theme() {
    currentTheme = !currentTheme;
    if(currentTheme) {
        dark();
    } else {
        light();
    }
}

document.getElementById('theme_switcher').addEventListener('click', toggle_theme);

dark();
