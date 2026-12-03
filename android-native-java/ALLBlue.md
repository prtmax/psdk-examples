# Java and Android demo SDKs

These standalone projects bundle the Java artifacts built from
[PSDK dc6531f8388040b1d6fb857b7e59660aeebb49b7](https://github.com/prtmax/psdk/commit/dc6531f8388040b1d6fb857b7e59660aeebb49b7).
The version in that reactor's POMs is `0.1.18-GA`. ALLBlue's transport release
is `0.2.0`. Keep the CardPrinter vendor jar, Thai patch, PDF jars, and each
app's existing native libraries alongside its PSDK jar.

## Building the demos

Run the existing Gradle wrapper inside an Android demo, or Maven inside
`java-demo`:

```sh
bash gradlew --no-daemon --max-workers=4 :app:testDebugUnitTest :app:assembleDebug
mvn -T 2 clean package
```

With a package-read credential, export `GITHUB_ACTOR` and `GITHUB_TOKEN`.
For Maven, configure this server in your **user** settings:

```xml
<server>
  <id>allblue-github</id>
  <username>${env.GITHUB_ACTOR}</username>
  <password>${env.GITHUB_TOKEN}</password>
</server>
```

GitHub Packages serves `io.allblue` from
`https://maven.pkg.github.com/fewensa/allblue`. The JitPack fallback at
`https://jitpack.io` uses group `com.github.fewensa.allblue` and tag `v0.2.0`.
Anonymous JitPack requests returned HTTP 401 during verification. Each API 21+
Android demo carries a byte-for-byte copy of the published AAR under
`app/gradle/` for this case and for opening the demo folder separately. The
desktop demo carries the published Java, API, HID and multi-OS JNI jars under
`java-demo/libs/maven/`. Its local Maven descriptors direct failed primary
lookups to the public coordinates and preserve the release dependency graph.
The assembled desktop jar includes all six JNI bridges. The loader also needs
the matching native core on first use or in its offline cache.

## Rebuilding the PSDK jars

Start with a clean copy of the pinned PSDK source and set `EXAMPLES` to the
absolute path of this examples checkout. Apply the desktop patch first and save
the desktop artifact before building the Android variants:

```sh
git apply "$EXAMPLES/java-demo/compat/legacy-network.patch"
env -u GITHUB_TOKEN mvn -T 2 -f java/pom.xml -pl compatible/generic/super-fat-java-sdk -am clean package
cp java/compatible/generic/super-fat-java-sdk/target/dist/*.jar "$EXAMPLES/java-demo/libs/"

git apply "$EXAMPLES/android-native-java/compat/"*.patch
env -u GITHUB_TOKEN mvn -T 2 -f java/pom.xml clean package
```

Copy each corresponding `java/compatible/{generic,external}/*/target/dist/fat-*.jar`
to its Android demo's `app/libs/`. Build the PSDK reactor without its optional
desktop ALLBlue fat-jar profile because the demo build supplies ALLBlue separately.
The patches restore the TCP endpoint constructor and no-argument connect method,
TSPL boot-only constructor, barcode builder spelling, and encoded PNG image
inputs used by the demos. Both TCP entry points use PSDK's socket implementation.

## Transport coverage

Android apps with a minimum SDK of 21 or higher use the Android AAR for the
available discovery and inventory integrations. It contains the Java API, JNI
bridge and native core for four ABIs. CardPrinterSDK retains its two ARM ABI
filters. The six apps with lower minimums use the rebuilt PSDK and its framework
transports, preserving support for API 15 or 19.

ALLBlue v0.2.1 follow-up covers lossless TCP and Classic receive buffering, a
way to pass an Android permission-owned USB file descriptor, and a tokenless
public Maven repository. PSDK retains its stream paths and Android USB I/O in
the meantime. Physical Android, Bluetooth, USB printing and OTA sign-off is
pending. [Upstream transport tracking](https://github.com/prtmax/psdk/issues/90)
