Title: Checkout crashes with KeyError: 'quantity' on carts from before the deploy

### What happened

Checkout crashes for any cart item created before the last deploy:

```python
Traceback (most recent call last):
  File "/app/views.py", line 18, in checkout
    return cart_total(cart)
  File "/app/app/cart.py", line 6, in cart_total
    total += line_total(item)
  File "/app/app/pricing.py", line 2, in line_total
    return item["price"] * item["quantity"]
KeyError: 'quantity'
```

### Steps to reproduce

1. Add an item with `qty` instead of `quantity`
2. Call `cart_total(cart)`

Expected a total, got a KeyError.
