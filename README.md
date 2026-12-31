# QR generator

Turn text or a link into a downloadable QR code without sending it to a server.

![QR generator overview](preview.png)

## Use offline

Download and extract the project. Open `index.html` in a current browser. No installation or external scripts. If local file restrictions block scripts, run `python3 -m http.server 8080 --bind 127.0.0.1` in the extracted folder and open the loopback site on port 8080.

Enter a URL such as https://example.org and select **Create QR code**, then **Save SVG**. Scan the result before printing. Use up to 512 UTF-8 bytes.

## FAQ

**Is a QR code private?** Anyone with the code can read its contents. Opening a destination may contact a website. Error correction is level M.

## Checks and support

Run `node test.cjs` with Node 22 or later. [Contact support](https://www.fullstopsolution.in/contact) · [contact@fullstopsolution.in](mailto:contact@fullstopsolution.in) · [Report a security issue](SECURITY.md) · [Contribute](CONTRIBUTING.md) · [Changes](CHANGELOG.md)

[License](LICENSE) · MIT for original code. Bundled qrcode 1.5.4 and dijkstrajs 1.0.3 retain their MIT notices in encoder.js. Brand marks and product imagery remain reserved.

[Fullstop Solution](https://www.fullstopsolution.in) · [Browser tools](https://www.fullstopsolution.in/tools)

## Related projects

[sha256 calculator](https://github.com/FullstopSolution/fullstop-sha256-calculator) · [privacy tools](https://github.com/FullstopSolution/fullstop-privacy-tools) · [documentation](https://github.com/FullstopSolution/fullstop-documentation)
