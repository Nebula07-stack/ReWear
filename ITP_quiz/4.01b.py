def make_name(first, last):
    first_name = first.title()
    last_name = last.upper()
    name = (f"{first_name} {last_name}")
    return name

print( make_name("ash", "ketchum") )
