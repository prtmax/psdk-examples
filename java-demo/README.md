# Desktop Java demo

Build with `mvn -T 2 clean package`. Run the desktop UI with
`java -jar target/java-demo-1.0-SNAPSHOT-with-dependencies.jar`.

The PSDK jar is built from commit `0fee1ae80946c7649366777deda8d0fbb1deb2e1`.
ALLBlue 0.2.9 supplies the Java, HID and multi-OS JNI runtimes. Maven resolves
them anonymously from the public ALLBlue Maven repository, with the bundled
copies available through a local file repository.
[Registry setup, source patches and hardware coverage](../android-native-java/ALLBlue.md)
