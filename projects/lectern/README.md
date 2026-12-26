<p align="center">
  <img src="docs/images/banner.png" alt="Lectern: a free Bible reader for older hardware" width="800">
</p>

# Lectern

Lectern is a free Bible reader for Android, from [Sola Fide](https://solafide.dev), made to run as smoothly as possible on older hardware, and great on any. On a new device it is simply fast. On an inexpensive or forgotten tablet it still opens quickly and scrolls smoothly, which makes that tablet a good Bible.

![Reading John 1, the list of books, the settings, and the night page](docs/images/screens.png)

- **It is quick.** On an inexpensive 2 GB tablet it opens in about a second, and the text scrolls without stutter. There are no animations to wait for.
- **It is quiet.** No internet permission, no accounts, no ads, no notifications. Android's own buttons stay out of the way while you read; swipe up from the foot of the screen to see them.
- **Two Bibles are built in:** the Berean Standard Bible and the King James Version.
- **Add your own Bibles** from OSIS, SWORD, USFM and MySword files.
- **Set it how you like to read:** a Printed or a Modern text style, nine text sizes, and Paper, Lamplight and Night pages.
- **Find a place** in the list of books, by typing it ("John 3:16"), or by searching for words.
- **It can be the tablet's Home screen,** so that the tablet simply opens to the Bible.

## Get it

Download `lectern.apk` from the [releases page](https://github.com/solafide-dev/lectern/releases). It runs on Android 8 or later.

- **On the tablet:** open the file. Android asks whether to allow installing from there; allow it.
- **From a computer:** turn on USB debugging on the tablet, connect it, and run `adb install lectern.apk`.

To update, install the newer version over the old one. Uninstalling Lectern removes the Bibles you added.

## Add a Bible

Copy the file to the tablet, for example to its Download folder over USB. In Lectern, tap **Bibles**, then **Add a Bible**.

| Format | File |
| --- | --- |
| OSIS | `.xml`, or zipped |
| SWORD module | `.zip` |
| USFM | `.usfm`, or many zipped together |
| MySword | `.bbl.mybible` |

Files locked by their publisher can't be opened. Footnotes, cross-references and Strong's numbers are left out.

**The ESV** can't be included here, but CrossWire has permission to share it as a SWORD module: <https://www.crosswire.org/~dmsmith/esv/>. Download the .zip there and add it as above.

## Make a Bible tablet

In Lectern, tap **Settings**, turn on **Home screen**, and choose Lectern when Android asks. From then on the tablet opens to Lectern, and the Home button returns to it. The tablet's other apps and its Android settings are still there, under **Settings**, **Apps and Android settings**. Turn **Home screen** off to go back.

To set up tablets from a computer:

```sh
adb install lectern.apk
adb shell am broadcast -f 32 -n com.lectern/.app.Setup --ez home true
adb shell cmd package set-home-activity com.lectern/.Home
```

## Build from source

You need the Android SDK (build-tools and one platform), a JDK, and `bash` (Git Bash on Windows). There is no Gradle and there are no libraries.

```sh
./build.sh                                    # makes build/lectern.apk, signed with your debug key
adb install -r build/lectern.apk
```

The built-in texts are in `assets/`. To remake them, run `tools/fetch-sources.sh` and then `tools/make-bibles.sh`. How the code is laid out is in [docs/design.md](docs/design.md).

## License

Lectern is MIT licensed; see [LICENSE](LICENSE).

The Berean Standard Bible is in the public domain ([berean.bible](https://berean.bible/terms.htm)). The King James Version is in the public domain in the United States; in the United Kingdom its printing is restricted by Crown patent.

The verse numbering tables come from [Scriptorium](https://github.com/solafide-dev/scriptorium) (MIT). EB Garamond, Cormorant Garamond and Literata are under the SIL Open Font License; their licenses are in `assets/`.
