from app.pricing import line_total


def cart_total(cart):
    return sum(line_total(item) for item in cart)
