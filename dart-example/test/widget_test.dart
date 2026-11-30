import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:printer_demo/main.dart';

void main() {
  testWidgets('Shows the printer connection options', (tester) async {
    await tester.pumpWidget(const MyApp());

    expect(find.text('Printer Demo'), findsOneWidget);
    expect(find.text('蓝牙连接'), findsOneWidget);
    expect(find.text('tcp连接'), findsOneWidget);

    await tester.pumpWidget(const SizedBox.shrink());
    // Let the cancelled polling stream finish its outstanding delay.
    await tester.pump(const Duration(seconds: 1));
  });
}
