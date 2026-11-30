import 'package:flutter/material.dart';

/// Location oof screen
class TipWithIconScreen extends StatelessWidget {
  final IconData icon;
  final double iconSize;
  final Color iconColor;
  final String tipText;
  final Color textColor;
  final IconData? actionIcon;
  final Color? actionIconColor;
  final Function()? onTap;

  TipWithIconScreen({super.key,
    this.icon = Icons.info,
    this.iconSize = 200,
    this.iconColor = Colors.lightBlue,
    this.tipText = '',
    this.textColor = Colors.redAccent,
    this.actionIconColor,
    this.actionIcon,
    this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    return Center(
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: <Widget>[
          Icon(
            this.icon,
            size: this.iconSize,
            color: this.iconColor,
          ),
          Padding(
            padding: const EdgeInsets.fromLTRB(15, 0, 15, 0),
            child: Text(
              this.tipText,
              style: Theme.of(context)
                  .primaryTextTheme
                  .titleMedium
                  ?.copyWith(color: this.textColor),
            ),
          ),
          if (this.onTap != null)
            IconButton(
              icon: Icon(this.actionIcon ?? Icons.replay),
              color: this.actionIconColor ?? Theme.of(context).primaryColor,
              onPressed: this.onTap,
            ),
        ],
      ),
    );
  }
}
