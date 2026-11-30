import groovy.json.JsonSlurper

plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
    // The Flutter Gradle Plugin must be applied after the Android and Kotlin Gradle plugins.
    id("dev.flutter.flutter-gradle-plugin")
}

// Use the same PSDK checkout that Pub resolved for the Dart application.
val packageConfig = rootProject.file("../.dart_tool/package_config.json")
val packages = (JsonSlurper().parse(packageConfig) as Map<*, *>)["packages"] as List<*>
val colorCore = packages.filterIsInstance<Map<*, *>>().single { it["name"] == "psdk_color_core" }
val colorCoreRoot = file(packageConfig.toURI().resolve(colorCore["rootUri"] as String))

android {
    namespace = "com.psdk.examples.cloud_print_demo"
    compileSdk = flutter.compileSdkVersion
    ndkVersion = flutter.ndkVersion

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }

    defaultConfig {
        // TODO: Specify your own unique Application ID (https://developer.android.com/studio/build/application-id.html).
        applicationId = "com.psdk.examples.cloud_print_demo"
        // You can update the following values to match your application needs.
        // For more information, see: https://flutter.dev/to/review-gradle-config.
        minSdk = flutter.minSdkVersion
        targetSdk = flutter.targetSdkVersion
        // Uses the version code from pubspec.yaml. When using split APKs, 1000 * ABI_VERSION
        // is added automatically by Flutter. (https://developer.android.com/studio/build/configure-apk-splits#configure-APK-versions)
        // You can force using the value of versionCode by specifying the `-P force-version-code-ignoring-abi=true`
        // flag during build.
        versionCode = flutter.versionCode
        versionName = flutter.versionName

        externalNativeBuild {
            cmake {
                arguments("-DBUILD_TESTING=OFF", "-DBUILD_SHARED_LIBS=ON")
            }
        }
    }

    externalNativeBuild {
        cmake {
            path = colorCoreRoot.resolve("../../../clang/color_core/CMakeLists.txt").normalize()
        }
    }

    buildTypes {
        release {
            // Release publishing signing is intentionally not configured for this demo.
        }
    }
}

kotlin {
    compilerOptions {
        jvmTarget = org.jetbrains.kotlin.gradle.dsl.JvmTarget.JVM_17
    }
}

flutter {
    source = "../.."
}
