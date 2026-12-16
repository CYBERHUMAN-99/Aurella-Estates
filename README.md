# Aurelle Estates — Website Demo

A responsive luxury real-estate website concept created for the DVL Web Studio portfolio.

## Project structure

- `index.html` — semantic page structure and content
- `css/style.css` — visual design, layout and responsive styles
- `js/script.js` — mobile navigation, sample property filtering and WhatsApp enquiry flows
- `assets/images/` — reserved for locally stored project images

## Run locally

1. Extract the project ZIP.
2. Open the `aurelle-estates` folder in Visual Studio Code.
3. Open `index.html` with Live Server, or open the HTML file directly in a browser.

The page uses Google Fonts and remotely hosted Unsplash images, so an internet connection is needed for those assets.

## WhatsApp integration

The demo currently uses the WhatsApp number supplied for this project, formatted for WhatsApp as `2349138270628`.

When adapting this project for a real estate client, replace the number in:
- `js/script.js` (`whatsappNumber`)
- the direct WhatsApp links in `index.html`

WhatsApp does not send messages automatically. The visitor reviews the prefilled message and presses Send.

## Demonstration content

Aurelle Estates is a fictional brand concept. The displayed properties, prices and imagery are illustrative and have not been verified as live listings. The website does not connect to a property database, booking system, CRM or payment processor.

The email contact is intentionally omitted rather than presenting a fake working email address.

## Customisation

Update the brand copy, contact details, property cards and images before using this as a real business website. The sample property filtering runs locally against the cards in `index.html`.
