# Go printer demo

The demo builds a TSPL label and sends it to a BLE printer. To try it with
hardware, set the printer address in `main.go`. The smoke test sends the same
label and an ESC feed command through the SDK's simulated BLE connection. It
runs without a Bluetooth adapter, printer or D-Bus service.

## Linux setup

Use Go 1.22 or later and run the commands below from `go-demo/`. `go.mod` pins
`github.com/prtmax/psdk-go` to `2b5ebabaee3cb3ab0718ebbd8233797de6b869ab`,
the Go revision in PSDK `3e83615bebba3e730979736b846d94d3d540d5a0`.
Go downloads the SDK into its module cache.

## Default build (TinyGo BLE)

```sh
CGO_ENABLED=0 go test -p 2 ./...
CGO_ENABLED=0 go build -p 2 ./...
```

## Optional native build (ALLBlue BLE)

Install a C compiler and the D-Bus development package
(`libdbus-1-dev` on Debian/Ubuntu). The SDK's make target downloads and
verifies the native archive. The standard `go.mod` resolves the matching Go bindings at v0.2.9.

```sh
go mod download
sdk="$(go list -m -f '{{.Dir}}' github.com/prtmax/psdk-go)"
native="${XDG_CACHE_HOME:-$HOME/.cache}/psdk-go-demo/allblue-v0.2.9/$(go env GOOS)_$(go env GOARCH)"
make -C "$sdk" NATIVE_DIR="$native" allblue-native
(
  export CGO_ENABLED=1
  export CGO_LDFLAGS="-L$native"
  go test -p 2 -tags allblue ./...
  go build -p 2 -tags allblue ./...
)
```

Either build produces `./psdk-go-demo`. After the first dependency download
and native archive setup, set `GOPROXY=off` to repeat the checks offline.
