from app.pricing import line_total


def test_line_total_multiplies_price_and_quantity():
    assert line_total({"price": 2.0, "quantity": 3}) == 6.0


def test_line_total_returns_zero_when_price_is_missing():
    assert line_total({"quantity": 3}) == 0
