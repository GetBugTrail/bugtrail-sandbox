CODES = {"SAVE10": 0.1}


def discount_for(code):
    return CODES.get(code, 0.0)
