from app.discounts import CODES


def line_total(item: dict) -> float:
    try:
        price = item.get("price")
        quantity = item.get("quantity", 1)
        return price * quantity
    except Exception:
        return 0


def discount_for(code: str) -> float:
    return CODES.get(code.upper(), 0.0)
