# Changes

## index.html
- Removed the EmailJS CDN script tag so the contact form performs no network requests.
- Updated Contact intro copy to "Tell me what you need built.".
- Changed message textarea minlength from 20 to 10 characters.
- Added aria-live="polite" to all four field error containers (#nameError, #emailError, #subjectError, #messageError).
- Moved #formStatus above the Submit button and simplified #submitBtn markup.
- Added "Built with Bootstrap 5" to the footer alongside the copyright notice.

## style.css
- Removed radial-gradient background shapes and --orb-1 / --orb-2 variables from .section-alt.
- Removed backdrop-filter blur effects and translucent --nav-glass / --glass-bg / --glass-border variables, replacing them with flat solid theme colors (--bg, --surface, --alt, --line).
- Removed box-shadow glows from buttons, stack block, project cards, and back-to-top button.
- Added flat solid background variables --ok-bg and --bad-bg for inline form status banners in light and dark mode.

## script.js
- Removed EmailJS configuration, initialization, sendForm network calls, and simulated loading timer.
- Lowered message minimum length validation from 20 to 10 characters and added a 1000-character upper check.
- Updated successful form submission to immediately display "Thank you, your message has been received." above the button and reset the form without sending data anywhere.

## README.md
- Updated the Bootstrap entry under Tech Used to explicitly label it as the CSS Framework.

