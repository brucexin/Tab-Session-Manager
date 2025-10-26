# <sub><img src="/src/icons/icon.svg" width=64px height=64px></sub> Tab-Session-Manager

#### Save and restore the state of browser windows and tabs. It also supports automatic saving.

<img src="https://raw.githubusercontent.com/sienori/Tab-Session-Manager/master/other/promotion/screenshots/popup.png" width="640px">

## Download

[<img src="other/promotion/badges/firefox.png" align="left" alt="for Firefox">](https://addons.mozilla.org/firefox/addon/tab-session-manager/)

[<img src="other/promotion/badges/chrome.png" alt="for Chrome" height="60px">](https://chrome.google.com/webstore/detail/tab-session-manager/iaiomicjabeggjcfkbimgmglanimpnae/)

[for Microsoft Edge](https://microsoftedge.microsoft.com/addons/detail/jkjjclfiflhpjangefhgfjhgfbhajadk/)

## Backers

Thank you to the awesome **[backers](https://github.com/sienori/Tab-Session-Manager/blob/master/BACKERS.md)** who support Tab Session Manager!

[<img src="other/promotion/badges/patreon.png" alt="Became a Patreon" height="44px" align="left">](https://www.patreon.com/sienori)
[<img src="other/promotion/badges/paypal.png" alt="Check out with PayPal">](https://www.paypal.me/sienoriExt)

## Sponsors

Support Tab Session Manager by [becoming a sponsor](https://www.patreon.com/join/sienori). Thank you to our wonderful sponsors!

[<img src="docs/img/toucan.png" alt="Toucan" height=110px align="left">](https://jointoucan.com/partners/tab-session-manager)

[<img src="docs/img/becomeSponsor.png" alt="Become a Sponsor" height=110px>](https://www.patreon.com/join/sienori)

## Tools

**[Session Compressor](https://tab-session-manager.sienori.com/compressor/index.html)**  
A tool for compressing sessions created by Tab Session Manager

**[Save Tab Groups for Tab Session Manager](https://chrome.google.com/webstore/detail/aghdiknflpelpkepifoplhodcnfildao)**  
Additional extension for saving tab groups in Tab Session Manager for Chrome

## Translation

You can contribute by translating Tab Session Manager on **[Crowdin](https://crowdin.com/project/tab-session-manager)**.

## Developing

> Required: Node 18.19.1, npm 10.2.4

1. Clone the repository `git clone https://github.com/sienori/Tab-Session-Manager`  
2. Create the file `src/credentials.js`  
  ```src/credentials.js
  export const clientId = "xxx"
  export const clientSecret = "xxx"
  ```
3. Run `npm install`
4. Run `npm run watch-dev`

### Load the extension in Chrome

1. Open Chrome browser and navigate to `chrome://extensions`
2. Select "Developer Mode" and then click "Load unpacked extension..."
3. From the file browser, choose to `tab-session-manager/dev/chrome`

### Load the extension in Firefox

1. Open Firefox browser and navigate to `about:debugging`
2. Click "Load Temporary Add-on" and from the file browser, choose `tab-session-manager/dev/firefox`

## Privacy Policy

[Privacy Policy](https://tab-session-manager.sienori.com/privacy-policy) of Tab Session Manager

## Packaging / creating a Chrome .crx

The repository provides two ways to pack the built Chrome extension into a .crx (and generate a .pem key).

- The project build already produces a zip suitable for Chrome Web Store upload in `dist/` when you run:

```powershell
npm run build
```

- To create a local `.crx` file you can either use the included PowerShell helper or the cross-platform Node helper.

PowerShell helper (Windows)

```powershell
# Uses the PowerShell script bundled into package.json
npm run pack:chrome
```

Node helper (cross-platform)

```powershell
# Extracts the latest chrome zip from dist/ and calls Chrome/Chromium to pack it
npm run pack:chrome:node
```

Environment variables

- `CHROME_PATH` — optional path to the Chrome/Chromium executable if it's not in a standard location.
- `PACK_KEY` — optional path to an existing `.pem` private key to sign the CRX. If omitted Chrome will generate a new `.pem` and `.crx` will be created with that key.

Examples (PowerShell)

```powershell
# Build the extension
npm run build

# Pack using Node script, letting Chrome generate a key
npm run pack:chrome:node

# Pack using a specific Chrome binary and an existing key
$env:CHROME_PATH='C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
$env:PACK_KEY='E:\\\iles\\my-ext-key.pem'
npm run pack:chrome:node
```

Notes

- The `pack:chrome:node` script depends on the Chrome/Chromium binary supporting `--pack-extension` (standard on official Chrome/Chromium builds).
- Use the produced zip (`dist/tab_session_manager-for-chrome-<version>.zip`) to upload to the Chrome Web Store rather than a `.crx` when publishing.
