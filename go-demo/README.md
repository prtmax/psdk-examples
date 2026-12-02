# Go printer demo

The demo builds a TSPL label and sends it to a BLE printer. To try it with
hardware, set the printer address in `main.go`. The smoke test sends the same
label and an ESC feed command through the SDK's simulated BLE connection. It
runs without a Bluetooth adapter, printer or D-Bus service.

## Linux setup

Place the `psdk-examples` and `psdk` checkouts next to one another. Both build
modes use the local replacement `github.com/prtmax/psdk-go => ../../psdk/go`.
To reproduce the verified SDK revision, run from their parent directory:

```sh
git clone https://github.com/prtmax/psdk.git
git -C psdk checkout ac69f1e45f40c7ad7f2abc2bec762a35e803ad73
git -C psdk submodule update --init -- go
cd psdk-examples/go-demo
```

## Default build (TinyGo BLE)

```sh
CGO_ENABLED=0 go test -p 2 ./...
CGO_ENABLED=0 go build -mod=mod -p 2 ./...
```

## Optional native build (ALLBlue BLE)

Use Go 1.22 or later, a C compiler and the D-Bus development package
(`libdbus-1-dev` on Debian/Ubuntu). The SDK's make target downloads and
verifies the native archive. The demo's `allblue.mod` pins the matching Go
bindings at v0.1.0.

```sh
make -C ../../psdk/go allblue-native
(
  export CGO_ENABLED=1
  native="$(cd ../../psdk/go/native/"$(go env GOOS)_$(go env GOARCH)" && pwd)"
  export CGO_LDFLAGS="-L$native"
  go test -p 2 -modfile=allblue.mod -tags allblue ./...
  go build -p 2 -modfile=allblue.mod -tags allblue ./...
)
```

Either build produces `./psdk-go-demo`. After the first dependency download
and native archive setup, set `GOPROXY=off` to repeat the checks offline.
