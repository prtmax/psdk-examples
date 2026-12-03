# Desktop Java demo

Build with `mvn -T 2 clean package`. Run the desktop UI with
`java -jar target/java-demo-1.0-SNAPSHOT-with-dependencies.jar`.

The PSDK jar is built from commit `dc6531f8388040b1d6fb857b7e59660aeebb49b7`.
ALLBlue 0.2.0 supplies the Java, HID and multi-OS JNI runtimes. Package-read
credentials enable the GitHub Packages route. The demo also includes the
release jars for builds where anonymous JitPack access is unavailable.
[Registry setup, source patches and hardware coverage](../android-native-java/ALLBlue.md)
