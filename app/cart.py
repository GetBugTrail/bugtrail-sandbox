from app.discounts import discount_for
from app.pricing import line_total


def cart_total(cart, code=None):
    total = 0
    for item in cart:
        total += line_total(item)
    if code:
        total = total - (total * discount_for(code))
    return total
