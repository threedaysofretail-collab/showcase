Armytek - Flashlights & Headlamps Showcase
==========================================

This is a self-contained build of the Armytek showcase site. It runs on any
Windows machine with no installation and no internet connection required.

WHAT'S HERE
-----------
  dist/          The pre-built site (HTML, CSS, JS and all images).
  start-site.bat Double-click this to run the site.
  serve.ps1      The tiny static server the .bat uses (PowerShell, built into Windows).
  README.txt     This file.

HOW TO RUN
----------
  1. Extract this zip anywhere (e.g. Desktop or a USB stick).
  2. Double-click "start-site.bat".
  3. Your default browser opens the site at http://127.0.0.1:8080

  Keep the black window open while you use the site. Close it (or press
  Ctrl+C in it) to stop the server.

  If port 8080 is busy, run from a command prompt with another port:
      start-site.bat 9000
  ...then open http://127.0.0.1:9000

NOTES
-----
  * No Node.js, Python or internet connection is needed - everything here is
    pre-built and the server is just Windows PowerShell.
  * Windows SmartScreen / "Unknown publisher" may ask once; choose "Run" /
    "Allow" for start-site.bat.
  * The site is a showcase only - real manufacturer specs, no prices, no store.
