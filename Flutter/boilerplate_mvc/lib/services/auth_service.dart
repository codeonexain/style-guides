import '../models/counter_model.dart';

/// Example service demonstrating where to place domain logic.
class AuthService {
  const AuthService();

  Future<CounterModel> signInAnonymously() async {
    return CounterModel();
  }
}
