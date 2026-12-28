from app.pricing import line_total


def cart_total(cart):
    total = 0
    for item in cart:
        total += line_total(item)
    return total
