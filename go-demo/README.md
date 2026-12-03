# Go printer demo

The demo builds a TSPL label and sends it to a BLE printer. To try it with
hardware, set the printer address in `main.go`. The smoke test sends the same
label and an ESC feed command through the SDK's simulated BLE connection. It
runs without a Bluetooth adapter, printer or D-Bus service.

## Linux setup

Run the commands below from `go-demo/`. Both module files pin
`github.com/prtmax/psdk-go` to `6d69855d2fa36f49cf0cf782d56d7e2e895a90f0`,
the Go revision in PSDK `79f6632bcf5f1a2b2a69bc862201746a67711c15`.
Go downloads the SDK into its module cache.

## Default build (TinyGo BLE)

```sh
CGO_ENABLED=0 go test -p 2 ./...
CGO_ENABLED=0 go build -mod=mod -p 2 ./...
```

## Optional native build (ALLBlue BLE)

Use Go 1.22 or later, a C compiler and the D-Bus development package
(`libdbus-1-dev` on Debian/Ubuntu). The SDK's make target downloads and
verifies the native archive. The demo's `allblue.mod` pins the matching Go
bindings at v0.2.1.

```sh
go mod download -modfile=allblue.mod
sdk="$(go list -modfile=allblue.mod -m -f '{{.Dir}}' github.com/prtmax/psdk-go)"
native="${XDG_CACHE_HOME:-$HOME/.cache}/psdk-go-demo/allblue-v0.2.1/$(go env GOOS)_$(go env GOARCH)"
make -C "$sdk" NATIVE_DIR="$native" allblue-native
(
  export CGO_ENABLED=1
  export CGO_LDFLAGS="-L$native"
  go test -p 2 -modfile=allblue.mod -tags allblue ./...
  go build -p 2 -modfile=allblue.mod -tags allblue ./...
)
```

Either build produces `./psdk-go-demo`. After the first dependency download
and native archive setup, set `GOPROXY=off` to repeat the checks offline.
