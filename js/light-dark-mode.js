// Light/dark mode. Load this at the very top of <body>: it applies the mode
// straight away, so the page never flashes the wrong one, then wires up the
// switch once the rest of the page has loaded.
//
// The mode is the visitor's saved choice if they have used the switch, and
// their device's setting otherwise.
(function() {
    var STORAGE_KEY = 'theme';
    var systemDark = window.matchMedia('(prefers-color-scheme: dark)');

    // Storage can be blocked (e.g. private browsing); the switch still works without it.
    function savedTheme() {
        try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
    }

    function saveTheme(theme) {
        try { localStorage.setItem(STORAGE_KEY, theme); } catch (e) { /* ignore */ }
    }

    function setDark(dark) {
        document.body.classList.toggle('dark', dark);
    }

    // Briefly enables colour transitions so a change fades instead of snapping.
    function fade() {
        var root = document.documentElement;
        root.classList.add('transition');
        window.setTimeout(function() { root.classList.remove('transition'); }, 500);
    }

    var saved = savedTheme();
    setDark(saved ? saved === 'dark' : systemDark.matches);

    document.addEventListener('DOMContentLoaded', function() {
        var checkbox = document.querySelector('#light-dark-toggle input[type=checkbox]');
        checkbox.checked = document.body.classList.contains('dark');

        checkbox.addEventListener('change', function() {
            setDark(checkbox.checked);
            saveTheme(checkbox.checked ? 'dark' : 'light');
            fade();
        });

        // Follow the device if it changes mode, unless the visitor has chosen one here.
        systemDark.addEventListener('change', function(event) {
            if (savedTheme()) return;
            setDark(event.matches);
            checkbox.checked = event.matches;
            fade();
        });
    });
})();
