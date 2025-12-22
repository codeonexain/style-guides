import '../models/counter_model.dart';

class HomeController {
  HomeController() : _counter = CounterModel();

  final CounterModel _counter;

  int get counter => _counter.value;

  void increment() {
    _counter.increment();
  }
}
