<?php
// Laboratory Exercise 4 - Simple PHP API for product inventory.
// Run through XAMPP/Apache. GET returns products; POST updates quantity.

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Headers: Content-Type');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

$dataFile = __DIR__ . '/../data/products.json';

if (!file_exists($dataFile)) {
    http_response_code(500);
    echo json_encode(['error' => 'Product data file was not found.']);
    exit;
}

$products = json_decode(file_get_contents($dataFile), true);
if (!is_array($products)) {
    http_response_code(500);
    echo json_encode(['error' => 'Product data is invalid.']);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    echo json_encode($products, JSON_PRETTY_PRINT);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $input = json_decode(file_get_contents('php://input'), true);
    $id = isset($input['id']) ? (int)$input['id'] : 0;
    $quantity = isset($input['quantity']) ? max(0, (int)$input['quantity']) : null;

    if ($id <= 0 || $quantity === null) {
        http_response_code(400);
        echo json_encode(['error' => 'id and quantity are required.']);
        exit;
    }

    $updatedProduct = null;
    foreach ($products as &$product) {
        if ((int)$product['id'] === $id) {
            $product['quantity'] = $quantity;
            $product['lastUpdated'] = date(DATE_ATOM);
            $updatedProduct = $product;
            break;
        }
    }
    unset($product);

    if ($updatedProduct === null) {
        http_response_code(404);
        echo json_encode(['error' => 'Product not found.']);
        exit;
    }

    $saved = file_put_contents(
        $dataFile,
        json_encode($products, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES),
        LOCK_EX
    );

    if ($saved === false) {
        http_response_code(500);
        echo json_encode(['error' => 'Unable to save product data.']);
        exit;
    }

    echo json_encode(['success' => true, 'product' => $updatedProduct]);
    exit;
}

http_response_code(405);
echo json_encode(['error' => 'Method not allowed.']);
