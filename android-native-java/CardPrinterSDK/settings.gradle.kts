import java.net.URI

pluginManagement {
    repositories {
        google {
            content {
                includeGroupByRegex("com\\.android.*")
                includeGroupByRegex("com\\.google.*")
                includeGroupByRegex("androidx.*")
            }
        }
        mavenCentral()
        gradlePluginPortal()
    }
}
dependencyResolutionManagement {
    repositoriesMode.set(RepositoriesMode.FAIL_ON_PROJECT_REPOS)
    repositories {
        google()
        mavenCentral()
        maven { url = URI("https://jitpack.io") }
    }
}

rootProject.name = "CardPrinterSDK"
include(":app")
//include(":sdk")
//project(":sdk").name = "CardPrinter_SDK"
//include(":aars")

val allBlueSettings = file("../allblue.settings.gradle")
if (allBlueSettings.isFile) apply(from = allBlueSettings)
