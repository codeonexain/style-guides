import 'package:flutter/material.dart';

import '../constants/app_constants.dart';
import '../controllers/home_controller.dart';
import '../utils/validators.dart';

class HomeScreen extends StatefulWidget {
  const HomeScreen({super.key});

  @override
  State<HomeScreen> createState() => _HomeScreenState();
}

class _HomeScreenState extends State<HomeScreen> {
  late final HomeController _controller;

  @override
  void initState() {
    super.initState();
    _controller = HomeController();
  }

  @override
  Widget build(BuildContext context) {
    final isValid = Validators.isValidEmail('user@example.com');

    return Scaffold(
      appBar: AppBar(title: const Text(AppConstants.appName)),
      body: Center(
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            Text('Counter: ${_controller.counter}'),
            const SizedBox(height: 16),
            FilledButton(
              onPressed: () => setState(_controller.increment),
              child: const Text('Increment'),
            ),
            const SizedBox(height: 16),
            Text('Sample email valid: $isValid'),
          ],
        ),
      ),
    );
  }
}
