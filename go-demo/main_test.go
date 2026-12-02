package main

import (
	"bytes"
	"strings"
	"testing"

	"github.com/prtmax/psdk-go/frame/device/bluetooth/manager"
	"github.com/prtmax/psdk-go/frame/device/bluetooth/types"
	"github.com/prtmax/psdk-go/fruits/esc"
)

func TestPrintCommandsOverSimulatedBLE(t *testing.T) {
	conn := manager.NewBLEConnection(&types.BluetoothDevice{Name: "Demo printer"}, &SimpleListener{})
	if err := conn.Connect(types.ServiceUUID); err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() {
		if err := conn.Release(); err != nil {
			t.Error(err)
		}
	})

	label := buildLabel(conn)
	generated := string(label.Binary())
	for _, command := range []string{"SIZE 4.0,6.0", "TEST PRINT", "PRINT 1,1", "CUT"} {
		if !strings.Contains(generated, command) {
			t.Errorf("missing %q in label %q", command, generated)
		}
	}
	if err := label.Execute(); err != nil {
		t.Fatalf("send TSPL label: %v", err)
	}

	feed := esc.Generic(conn).LineDot(10)
	want := []byte{0x10, 0xff, 0xfe, 0x01, // SDK protocol header
		0x1b, 'J', 10, // ESC J: feed 10 dots
		0x10, 0xff, 0xfe, 0x45} // SDK protocol footer
	if got := feed.Binary(); !bytes.Equal(got, want) {
		t.Errorf("ESC feed = % x, want % x", got, want)
	}
	if err := feed.Execute(); err != nil {
		t.Fatalf("send ESC feed: %v", err)
	}
}
