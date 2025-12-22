class CounterModel {
  int _count;

  CounterModel([this._count = 0]);

  int get count => _count;

  int get value => _count;

  void increment() {
    _count++;
  }

  void decrement() {
    _count--;
  }
}
