import 'dart:convert';

import 'package:http/http.dart' as http;

/// Very small example HTTP client wrapper.
class ApiClient {
  ApiClient(this.baseUrl, {http.Client? httpClient})
      : _httpClient = httpClient ?? http.Client();

  final String baseUrl;
  final http.Client _httpClient;

  Future<Map<String, Object?>> getJson(String path) async {
    final uri = Uri.parse('$baseUrl$path');
    final response = await _httpClient.get(uri);

    if (response.statusCode < 200 || response.statusCode >= 300) {
      throw Exception('Request failed: ${response.statusCode}');
    }

    return jsonDecode(response.body) as Map<String, Object?>;
  }
}
