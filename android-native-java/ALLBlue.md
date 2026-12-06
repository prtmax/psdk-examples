# Java and Android demo SDKs

These standalone projects bundle the Java artifacts built from
[PSDK 0fee1ae80946c7649366777deda8d0fbb1deb2e1](https://github.com/prtmax/psdk/commit/0fee1ae80946c7649366777deda8d0fbb1deb2e1).
The version in that reactor's POMs is `0.1.18-GA`. ALLBlue's transport release
is `0.2.9`. Keep the CardPrinter vendor jar, Thai patch, PDF jars, and each
app's existing native libraries alongside its PSDK jar.

## Building the demos

Run the existing Gradle wrapper inside an Android demo, or Maven inside
`java-demo`:

```sh
bash gradlew --no-daemon --max-workers=2 :app:testDebugUnitTest :app:assembleDebug
mvn -T 2 clean package
```

The demos resolve `io.allblue` artifacts from the public Maven repository at
`https://raw.githubusercontent.com/fewensa/allblue/maven-repo`. Maven and
Gradle can download them anonymously.

Each API 21+ Android demo carries a copy of the published AAR under
`app/gradle/`. Gradle uses it with `--offline` or when the demo folder is
opened on its own. The desktop demo has a secondary file repository under
`java-demo/libs/maven/` with the published Java, API, HID and JNI artifacts
at the same coordinates. Maven's offline mode requires a populated local
cache for all build dependencies.

The assembled desktop jar includes all six JNI bridges. The loader also needs
the matching native core on first use or in its offline cache.

## Rebuilding the PSDK jars

Start with a clean copy of the pinned PSDK source and set `EXAMPLES` to the
absolute path of this examples checkout. Apply the demo compatibility and
packaging patches before building the reactor:

```sh
git apply "$EXAMPLES/java-demo/compat/"*.patch "$EXAMPLES/android-native-java/compat/"*.patch
mvn -T 2 -f java/pom.xml clean package
```

Copy each corresponding `java/compatible/{generic,external}/*/target/dist/fat-*.jar`
to its Android demo's `app/libs/` or to `java-demo/libs/` for the desktop
artifact. The desktop packaging patch leaves ALLBlue runtime bundling to the
demo's Maven assembly. The compatibility patches preserve the TCP endpoint
constructor and no-argument connect method, TSPL boot-only constructor,
barcode builder spelling, and encoded PNG image inputs used by the demos.

## Transport coverage

Android apps with a minimum SDK of 21 or higher use the Android AAR for the
available discovery and inventory integrations. It contains the Java API, JNI
bridge and native core for four ABIs. CardPrinterSDK retains its two ARM ABI
filters. The six apps with lower minimums use the rebuilt PSDK and its framework
transports, preserving support for API 15 or 19.

Physical Android, Bluetooth, USB printing and OTA sign-off is pending.
[Upstream transport tracking](https://github.com/prtmax/psdk/issues/90)
