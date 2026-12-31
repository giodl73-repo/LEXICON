# The command line for QGIS on a Mac

A command line is a place to type a command and its arguments. On macOS, open Terminal to get a shell prompt. The shell can ask macOS to launch QGIS or run a command line program installed with it. This is different from the Python console inside QGIS.

## Launch an application

If the app is installed as QGIS, try `open -a "QGIS"` and press Return. Here open is the program, -a selects an application and the name identifies it. To send a saved project, use `open -a "QGIS" "/Users/lee/Maps/City parks.qgz"` with the actual name and path. Quotes keep spaces together.

## Read a manual example

The command `qgis --help` assumes the shell can find an executable named qgis. A Mac app can be installed and open normally from Finder even when the shell cannot resolve that name. Check the installation’s executable path before trying options intended for the program itself.

## Change one thing

The shell reports “command not found” for qgis. Has the project failed to load?

The shell failed to locate that command. It has yet to ask QGIS to read a project. Try the application launch separately.

## Follow the Tables

- [Identity, Namespace, Naming, Classification, and Versioning](../../../../tables/entries/identity-naming-classification-versioning.md) · `identifier`
- [Information, Data, Record, Schema, Signal, and Noise](../../../../tables/entries/information-data-signal-noise.md) · `field`
- [State, Event, Transition, Process, and Lifecycle](../../../../tables/entries/state-event-transition-process-lifecycle.md) · `process`

## Sources

- [Apple · Running commands in Terminal](https://support.apple.com/en-bh/guide/terminal/apdb66b5242-0d18-49fc-9c47-a2498b7c91d5/mac)
- [QGIS · Starting the application and command line options](https://docs.qgis.org/3.44/en/docs/user_manual/introduction/getting_started.html)
